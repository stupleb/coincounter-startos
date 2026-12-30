import { sdk } from '../sdk'
import { explorerTask } from '../utils'

// The update's task offers Mempool, which would be a missing dependency once Mempool is gone.
export const clearExplorerTask = sdk.setupOnInit(async (effects) => {
  if (
    !(await sdk
      .getServiceManifest(effects, 'mempool', (manifest) => !!manifest)
      .const())
  ) {
    await sdk.action.clearTask(effects, explorerTask)
  }
})
