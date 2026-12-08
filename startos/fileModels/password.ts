import { FileHelper } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

// CoinCounter's own file: the scrypt hash its `password` command writes, empty or absent until then.
export const passwordFile = FileHelper.string({
  base: sdk.volumes.main,
  subpath: '/password',
})
