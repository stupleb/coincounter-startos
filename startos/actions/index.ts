import { sdk } from '../sdk'
import { selectBlockExplorer } from './selectBlockExplorer'
import { selectElectrumServer } from './selectElectrumServer'
import { manageSmtp } from './manageSmtp'
import { selectLightningNode } from './selectLightningNode'
import { setLogLevel } from './setLogLevel'
import { setPassword } from './setPassword'

export const actions = sdk.Actions.of()
  .addAction(setPassword)
  .addAction(selectElectrumServer)
  .addAction(selectLightningNode)
  .addAction(selectBlockExplorer)
  .addAction(manageSmtp)
  .addAction(setLogLevel)
