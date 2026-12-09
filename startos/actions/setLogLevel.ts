import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

export const setLogLevel = sdk.Action.withInput(
  'set-log-level',

  async () => ({
    name: i18n('Set Log Level'),
    description: i18n('Choose how much CoinCounter writes to its logs'),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  InputSpec.of({
    logLevel: Value.select({
      name: i18n('Log Level'),
      description: i18n(
        '- Normal: each sync with the Electrum server and the LND node, each notification, and every problem.\n- Debug: also every request to them and to CoinCounter itself. Use it while troubleshooting, then switch back.',
      ),
      values: { info: i18n('Normal'), debug: i18n('Debug') },
      default: 'info',
    }),
  }),

  async () => ({
    logLevel: (await storeJson.read((s) => s.logLevel).once()) ?? undefined,
  }),

  async ({ effects, input }) => {
    await storeJson.merge(effects, { logLevel: input.logLevel })
  },
)
