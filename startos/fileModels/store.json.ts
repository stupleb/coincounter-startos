import { FileHelper, smtpShape, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

export const storeJson = FileHelper.json(
  { base: sdk.volumes.startos, subpath: '/store.json' },
  z.looseObject({
    // 'own' is the server entered in CoinCounter's own Settings.
    electrum: z.enum(['own', 'fulcrum', 'electrs']).catch('own'),
    // 'own' is the node entered in CoinCounter's own Settings, or none.
    lightning: z.enum(['own', 'lnd']).catch('own'),
    smtp: smtpShape,
    logLevel: z.enum(['info', 'debug']).catch('info'),
    explorer: z.enum(['mempool', 'start9-bitcoin-ui', 'none']).catch('none'),
  }),
)
