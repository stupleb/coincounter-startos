import { sdk } from '../sdk'
import { dependencies } from '../dependencies'
import { setInterfaces } from '../interfaces'
import { versionGraph } from '../versions'
import { actions } from '../actions'
import { restoreInit } from '../backups'
import { clearExplorerTask } from './clearExplorerTask'
import { seedStore } from './seedStore'
import { watchPassword } from './watchPassword'

export const init = sdk.setupInit(
  restoreInit,
  versionGraph,
  setInterfaces,
  actions,
  seedStore,
  dependencies,
  watchPassword,
  clearExplorerTask,
)

export const uninit = sdk.setupUninit(versionGraph)
