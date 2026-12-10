import { T } from '@start9labs/start-sdk'
import { sdk } from './sdk'

export const uiPort = 4311

// Literals, as these packages' `#next` branches need a newer SDK than this package's: recheck them when one changes its interfaces.
const ELECTRUM_SERVERS = {
  fulcrum: { packageId: 'fulcrum', hostId: 'main' },
  electrs: { packageId: 'electrs', hostId: 'electrum' },
} as const

export type ElectrumServer = keyof typeof ELECTRUM_SERVERS

// The server's plaintext Electrum port on the bridge, or null while it is not installed.
export const electrumBridge = (effects: T.Effects, server: ElectrumServer) =>
  sdk.host
    .getBridgeAddress(effects, {
      ...ELECTRUM_SERVERS[server],
      internalPort: 50001,
      ssl: false,
    })
    .const()

export const lndMount = '/mnt/lnd'

// LND's read-only macaroon and TLS certificate.
const lndReadonly = {
  dependencyId: 'lnd',
  volumeId: 'public',
  subpath: 'readonly',
  mountpoint: lndMount,
  readonly: true,
} as const

export const mountLnd = <M extends ReturnType<typeof sdk.Mounts.of>>(
  mounts: M,
) => mounts.mountDependency(lndReadonly)

// LND publishes its read-only tier once its wallet is set up; a read-only mount of a missing folder fails.
export const lndPublished = (effects: T.Effects) =>
  sdk.SubContainer.withTemp(
    effects,
    { imageId: 'main' },
    mountLnd(sdk.Mounts.of()),
    'check-lnd',
    async () => true,
  ).catch(() => false)

// LND's REST port on the bridge, or null while it is not installed.
export const lndBridge = (effects: T.Effects) =>
  sdk.host
    .getBridgeAddress(effects, {
      packageId: 'lnd',
      hostId: 'control',
      internalPort: 8080,
    })
    .const()

// The addresses of Mempool's web interface a browser can reach, or null while Mempool is not installed.
export const mempoolUrls = (effects: T.Effects) =>
  sdk.host
    .get(
      effects,
      { packageId: 'mempool', hostId: 'main' },
      (host) =>
        host?.bindings[8080]?.interfaces[
          'webui'
        ]?.addressInfo.nonLocal.format() ?? null,
    )
    .const()

// Tor's SOCKS proxy on the bridge, or null while Tor is not installed.
export const torBridge = (effects: T.Effects) =>
  sdk.host
    .getBridgeAddress(effects, {
      packageId: 'tor',
      hostId: 'socks',
      internalPort: 9050,
    })
    .const()
