import { sdk } from '../sdk'
import { selectElectrumServer } from './selectElectrumServer'
import { setPassword } from './setPassword'

export const actions = sdk.Actions.of()
  .addAction(setPassword)
  .addAction(selectElectrumServer)
