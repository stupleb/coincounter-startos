import { T } from '@start9labs/start-sdk'
import { sdk } from './sdk'

export const uiPort = 4311

// Literals, as neither package is an npm dependency: recheck them when either changes its interfaces.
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
