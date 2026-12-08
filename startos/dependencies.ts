import { T } from '@start9labs/start-sdk'
import { storeJson } from './fileModels/store.json'
import { electrumDescription } from './manifest/i18n'
import { sdk } from './sdk'
import { ElectrumServer } from './utils'

const chosen =
  (server: ElectrumServer) =>
  async ({ effects }: { effects: T.Effects }) =>
    (await storeJson.read((s) => s.electrum).const(effects)) === server

const fulcrum = sdk.Dependency.optional('fulcrum', {
  description: electrumDescription,
  metadata: {
    title: 'Fulcrum',
    icon: 'https://raw.githubusercontent.com/Start9Labs/fulcrum-startos/bfae6129543c3c1b2941c5b4078ffc9f31a08d6c/icon.png',
  },
  versionRange: '>=2.1.1:8',
  kind: 'running',
  healthChecks: ['primary', 'sync-progress'],
  enabled: chosen('fulcrum'),
})

const electrs = sdk.Dependency.optional('electrs', {
  description: electrumDescription,
  metadata: {
    title: 'Electrs',
    icon: 'https://raw.githubusercontent.com/Start9Labs/electrs-startos/9987e96edd9b2a849ac7dc34bc8ed97facdf7273/icon.svg',
  },
  versionRange: '>=0.11.1:11',
  kind: 'running',
  healthChecks: ['electrs', 'sync'],
  enabled: chosen('electrs'),
})

export const dependencies = sdk.Dependencies.of()
  .addDependency(fulcrum)
  .addDependency(electrs)
