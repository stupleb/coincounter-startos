import { smtpPrefill } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec } = sdk

export const manageSmtp = sdk.Action.withInput(
  'manage-smtp',

  async () => ({
    name: i18n('Configure SMTP'),
    description: i18n(
      "Choose the mail server CoinCounter sends email notifications through. While one is set here, CoinCounter's Settings show it and can't change it. With \"Disabled\", you enter a mail server in CoinCounter's Settings instead.",
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  InputSpec.of({ smtp: sdk.inputSpecConstants.smtpInputSpec }),

  async () => ({
    smtp: smtpPrefill(await storeJson.read((s) => s.smtp).once()),
  }),

  async ({ effects, input }) =>
    storeJson.update(effects, (current) => ({
      electrum: 'own',
      lightning: 'own',
      logLevel: 'info',
      explorer: 'none',
      ...current,
      smtp: input.smtp,
    })),
)
