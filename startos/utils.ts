import { T } from '@start9labs/start-sdk'
import { sdk } from './sdk'

export const uiPort = 4311

// Literals, as none of these packages is an npm dependency: recheck them when one changes its interfaces.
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

// LND's REST port on the bridge, or null while it is not installed.
export const lndBridge = (effects: T.Effects) =>
  sdk.host
    .getBridgeAddress(effects, {
      packageId: 'lnd',
      hostId: 'control',
      internalPort: 8080,
    })
    .const()
