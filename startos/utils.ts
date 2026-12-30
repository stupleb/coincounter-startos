import { ExtendedVersion, T, VersionRange } from '@start9labs/start-sdk'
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

export const EXPLORERS = {
  mempool: {
    packageId: 'mempool',
    hostId: 'main',
    interfaceId: 'webui',
    internalPort: 8080,
    versionRange: '>=3.2.1:9',
    env: 'MEMPOOL_URLS',
  },
  'start9-bitcoin-ui': {
    packageId: 'start9-bitcoin-ui',
    hostId: 'ui',
    interfaceId: 'ui',
    internalPort: 8080,
    // The first release that opens a transaction or address from a link.
    versionRange: '>=1.1.0:0',
    env: 'BITCOIN_UI_URLS',
  },
} as const

export type Explorer = keyof typeof EXPLORERS

export const explorerTask = 'choose-explorer'

// The addresses of the explorer's web interface a browser can reach, or null while it is not installed or older than the dependency asks.
export const explorerUrls = async (effects: T.Effects, explorer: Explorer) => {
  const { packageId, hostId, interfaceId, internalPort, versionRange } =
    EXPLORERS[explorer]
  const opensLinks = await sdk
    .getServiceManifest(
      effects,
      packageId,
      (manifest) =>
        !!manifest &&
        VersionRange.parse(versionRange).satisfiedByRelease(
          [manifest.version, ...manifest.satisfies].map((version) =>
            ExtendedVersion.parse(version),
          ),
        ),
    )
    .const()

  if (!opensLinks) return null

  return sdk.host
    .get(
      effects,
      { packageId, hostId },
      (host) =>
        host?.bindings[internalPort]?.interfaces[
          interfaceId
        ]?.addressInfo.nonLocal.format() ?? null,
    )
    .const()
}

// Tor's SOCKS proxy on the bridge, or null while Tor is not installed.
export const torBridge = (effects: T.Effects) =>
  sdk.host
    .getBridgeAddress(effects, {
      packageId: 'tor',
      hostId: 'socks',
      internalPort: 9050,
    })
    .const()
