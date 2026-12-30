import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

export const selectBlockExplorer = sdk.Action.withInput(
  'select-block-explorer',

  async () => ({
    name: i18n('Select Block Explorer'),
    description: i18n(
      'Choose where the transaction ids and addresses of watch-only wallets open',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  InputSpec.of({
    explorer: Value.select({
      name: i18n('Block Explorer'),
      description: i18n(
        "- Mempool on this server: a transaction opens in Mempool, and an address once an indexer is chosen in Mempool's Select Indexer action.\n- Start9 Bitcoin UI 1.1.0 or newer on this server: a transaction opens there when Bitcoin keeps its transaction index, which Fulcrum turns on, and an address once Bitcoin UI's Enable Address Lookup action has been run.\n- None: nothing links.\nInstall the one you choose first.",
      ),
      values: {
        mempool: i18n('Mempool on this server'),
        'start9-bitcoin-ui': i18n('Start9 Bitcoin UI on this server'),
        none: i18n('None'),
      },
      default: 'none',
    }),
  }),

  async () => ({
    explorer: (await storeJson.read((s) => s.explorer).once()) ?? undefined,
  }),

  async ({ effects, input }) => {
    await storeJson.merge(effects, { explorer: input.explorer })
  },
)
