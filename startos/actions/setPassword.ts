import { utils } from '@start9labs/start-sdk'
import { passwordFile } from '../fileModels/password'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

export const setPassword = sdk.Action.withoutInput(
  'set-password',

  async ({ effects }) => ({
    name: i18n('Set Password'),
    description: i18n(
      'Generate a new random password for signing in to CoinCounter',
    ),
    warning: (await passwordFile.read().const(effects))?.trim()
      ? i18n('Replaces the current password and signs out every session.')
      : null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  async ({ effects }) => {
    const password = utils.getDefaultString({
      charset: 'a-z,A-Z,0-9',
      len: 32,
    })

    await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'main' },
      sdk.Mounts.of().mountVolume({
        volume: sdk.volumes.main,
        subpath: null,
        mountpoint: '/data',
        readonly: false,
      }),
      'set-password',
      async (sub) => {
        await sub.execFail(['chown', '-R', 'node:node', '/data'], {
          user: 'root',
        })
        await sub.execFail(['node', '/app/server/src/password.ts'], {
          input: password,
          user: 'node',
        })
      },
    )

    return {
      version: '1',
      title: i18n('CoinCounter Password'),
      message: i18n('Sign in to CoinCounter with this password.'),
      result: {
        type: 'single',
        value: password,
        masked: true,
        copyable: true,
        qr: false,
        launchable: false,
      },
    }
  },
)
