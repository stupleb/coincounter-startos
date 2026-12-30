export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts, interfaces.ts
  'Web Interface': 0,
  'The web interface is ready': 1,
  'The web interface is not ready': 2,
  'Sign in to CoinCounter and keep your wallets': 3,

  // actions/setPassword.ts, init/watchPassword.ts
  'Set Password': 4,
  'Generate a new random password for signing in to CoinCounter': 5,
  'Replaces the current password and signs out every session.': 6,
  'CoinCounter Password': 7,
  'Sign in to CoinCounter with this password.': 8,
  'Set a password to sign in to CoinCounter': 9,

  // actions/selectElectrumServer.ts
  'Select Electrum Server': 10,
  'Choose the Electrum server that watch-only wallets read from': 11,
  'Electrum Server': 12,
  "- Fulcrum or Electrs on this server: CoinCounter connects to it through StartOS. Install it first and let it finish syncing.\n- Set in CoinCounter's Settings: the server you enter there, such as one you run elsewhere.": 13,
  'Fulcrum on this server': 14,
  'Electrs on this server': 15,
  "Set in CoinCounter's Settings": 16,

  // actions/selectLightningNode.ts
  'Select Lightning Node': 17,
  'Choose the Lightning node that a wallet in CoinCounter can follow': 18,
  'Lightning Node': 19,
  "- LND on this server: CoinCounter reads it through StartOS with LND's read-only macaroon. Install LND and set up its wallet first.\n- Set in CoinCounter's Settings: the node you enter there, such as one you run elsewhere, or none.": 20,
  'LND on this server': 21,

  // actions/manageSmtp.ts
  'Configure SMTP': 22,
  "Choose the mail server CoinCounter sends email notifications through. While one is set here, CoinCounter's Settings show it and can't change it. With \"Disabled\", you enter a mail server in CoinCounter's Settings instead.": 23,

  // actions/setLogLevel.ts
  'Set Log Level': 24,
  'Choose how much CoinCounter writes to its logs': 25,
  'Log Level': 26,
  '- Normal: each sync with the Electrum server and the LND node, each notification, and every problem.\n- Debug: also every request to them and to CoinCounter itself. Use it while troubleshooting, then switch back.': 27,
  Normal: 28,
  Debug: 29,

  // actions/selectBlockExplorer.ts
  'Select Block Explorer': 30,
  'Choose where the transaction ids and addresses of watch-only wallets open': 31,
  'Block Explorer': 32,
  "- Mempool on this server: a transaction opens in Mempool, and an address once an indexer is chosen in Mempool's Select Indexer action.\n- Start9 Bitcoin UI 1.1.0 or newer on this server: a transaction opens there when Bitcoin keeps its transaction index, which Fulcrum turns on, and an address once Bitcoin UI's Enable Address Lookup action has been run.\n- None: nothing links.\nInstall the one you choose first.": 33,
  'Mempool on this server': 34,
  'Start9 Bitcoin UI on this server': 35,
  None: 36,

  // versions/current.ts
  'Choose Mempool here to keep your transaction links': 37,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
