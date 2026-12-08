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
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
