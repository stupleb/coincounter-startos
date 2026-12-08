import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

export const storeJson = FileHelper.json(
  { base: sdk.volumes.startos, subpath: '/store.json' },
  z.looseObject({
    // 'own' is the server entered in CoinCounter's own Settings.
    electrum: z.enum(['own', 'fulcrum', 'electrs']).catch('own'),
  }),
)
