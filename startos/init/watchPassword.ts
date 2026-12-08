import { setPassword } from '../actions/setPassword'
import { passwordFile } from '../fileModels/password'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

export const watchPassword = sdk.setupOnInit(async (effects) => {
  if (!(await passwordFile.read().const(effects))?.trim()) {
    await sdk.action.createOwnTask(effects, setPassword, 'critical', {
      reason: i18n('Set a password to sign in to CoinCounter'),
    })
  }
})
