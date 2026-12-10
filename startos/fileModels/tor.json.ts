import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

// CoinCounter's own file: whether its Nostr channel has a .onion relay.
export const torJson = FileHelper.json(
  { base: sdk.volumes.main, subpath: '/tor.json' },
  z.looseObject({ onionRelays: z.boolean().catch(false) }),
)
