import { T } from '@start9labs/start-sdk'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { electrumBridge, lndBridge, lndMount, uiPort } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  const electrum = await storeJson.read((s) => s.electrum).const(effects)
  const server =
    electrum && electrum !== 'own'
      ? await electrumBridge(effects, electrum)
      : null
  const lnd =
    (await storeJson.read((s) => s.lightning).const(effects)) === 'lnd'
      ? await lndBridge(effects)
      : null
  const choice = await storeJson.read((s) => s.smtp).const(effects)
  let smtp: T.SmtpValue | null = null

  if (choice?.selection === 'system') {
    const system = await sdk.getSystemSmtp(effects).const()

    smtp = system && { ...system, from: choice.value.customFrom || system.from }
  } else if (choice?.selection === 'custom') {
    const custom = choice.value.provider.value

    smtp = {
      host: custom.host,
      port: Number(custom.security.value.port),
      security: custom.security.selection,
      username: custom.username,
      password: custom.password,
      from: custom.from,
    }
  }

  const mounts = sdk.Mounts.of().mountVolume({
    volumeId: 'main',
    subpath: null,
    mountpoint: '/data',
    readonly: false,
  })
  const subcontainer = sdk.SubContainer.of(
    effects,
    { imageId: 'main' },
    lnd
      ? mounts.mountDependency({
          dependencyId: 'lnd',
          volumeId: 'public',
          subpath: 'readonly',
          mountpoint: lndMount,
          readonly: true,
        })
      : mounts,
    'coincounter',
  )

  return sdk.Daemons.of(effects)
    .addOneshot('chown', {
      subcontainer,
      exec: { command: ['chown', '-R', 'node:node', '/data'], user: 'root' },
      requires: [],
    })
    .addDaemon('primary', {
      subcontainer,
      exec: {
        command: sdk.useEntrypoint(),
        env: {
          PORT: String(uiPort),
          ...(server && { ELECTRUM_SERVER: server }),
          ...(lnd && {
            LND_REST_SERVER: lnd,
            LND_MACAROON_FILE: `${lndMount}/readonly.macaroon`,
            LND_TLS_CERT_FILE: `${lndMount}/tls.cert`,
          }),
          ...(smtp && {
            SMTP_HOST: smtp.host,
            SMTP_PORT: String(smtp.port),
            SMTP_SECURITY: smtp.security,
            SMTP_USER: smtp.username,
            SMTP_PASSWORD: smtp.password ?? '',
            SMTP_FROM: smtp.from,
          }),
        },
      },
      ready: {
        display: i18n('Web Interface'),
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, uiPort, {
            successMessage: i18n('The web interface is ready'),
            errorMessage: i18n('The web interface is not ready'),
          }),
      },
      requires: ['chown'],
    })
})
