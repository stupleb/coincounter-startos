import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

export const selectElectrumServer = sdk.Action.withInput(
  'select-electrum-server',

  async () => ({
    name: i18n('Select Electrum Server'),
    description: i18n(
      'Choose the Electrum server that watch-only wallets read from',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  InputSpec.of({
    electrum: Value.select({
      name: i18n('Electrum Server'),
      description: i18n(
        "- Fulcrum or Electrs on this server: CoinCounter connects to it through StartOS. Install it first and let it finish syncing.\n- Set in CoinCounter's Settings: the server you enter there, such as one you run elsewhere.",
      ),
      values: {
        fulcrum: i18n('Fulcrum on this server'),
        electrs: i18n('Electrs on this server'),
        own: i18n("Set in CoinCounter's Settings"),
      },
      default: 'own',
    }),
  }),

  async () => ({
    electrum: (await storeJson.read((s) => s.electrum).once()) ?? undefined,
  }),

  async ({ effects, input }) => {
    await storeJson.merge(effects, { electrum: input.electrum })
  },
)
