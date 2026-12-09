import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

export const selectLightningNode = sdk.Action.withInput(
  'select-lightning-node',

  async () => ({
    name: i18n('Select Lightning Node'),
    description: i18n(
      'Choose the Lightning node that a wallet in CoinCounter can follow',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  InputSpec.of({
    lightning: Value.select({
      name: i18n('Lightning Node'),
      description: i18n(
        "- LND on this server: CoinCounter reads it through StartOS with LND's read-only macaroon. Install LND and set up its wallet first.\n- Set in CoinCounter's Settings: the node you enter there, such as one you run elsewhere, or none.",
      ),
      values: {
        lnd: i18n('LND on this server'),
        own: i18n("Set in CoinCounter's Settings"),
      },
      default: 'own',
    }),
  }),

  async () => ({
    lightning: (await storeJson.read((s) => s.lightning).once()) ?? undefined,
  }),

  async ({ effects, input }) => {
    await storeJson.merge(effects, { lightning: input.lightning })
  },
)
