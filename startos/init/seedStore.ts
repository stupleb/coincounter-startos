import { storeJson } from '../fileModels/store.json'
import { sdk } from '../sdk'

// Exists before main's .const() reads, so an action's first write restarts nothing.
export const seedStore = sdk.setupOnInit(async (effects) => {
  await storeJson.merge(effects, {})
})
