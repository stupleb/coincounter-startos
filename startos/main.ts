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
