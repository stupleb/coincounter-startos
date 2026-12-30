import { T } from '@start9labs/start-sdk'
import { storeJson } from './fileModels/store.json'
import { torJson } from './fileModels/tor.json'
import {
  electrumDescription,
  lndDescription,
  explorerDescription,
  torDescription,
} from './manifest/i18n'
import { sdk } from './sdk'
import { ElectrumServer, Explorer, EXPLORERS } from './utils'

const chosen =
  (server: ElectrumServer) =>
  async ({ effects }: { effects: T.Effects }) =>
    (await storeJson.read((s) => s.electrum).const(effects)) === server

const explorer =
  (chosen: Explorer) =>
  async ({ effects }: { effects: T.Effects }) =>
    (await storeJson.read((s) => s.explorer).const(effects)) === chosen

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

const lnd = sdk.Dependency.optional('lnd', {
  description: lndDescription,
  metadata: {
    title: 'LND',
    icon: 'https://raw.githubusercontent.com/Start9Labs/lnd-startos/2b7ea4b472388db7452e61fbc1dfab4af17168b1/icon.svg',
  },
  // The first release with the read-only tier on its public volume.
  versionRange: '>=0.21.6-beta:2',
  kind: 'running',
  healthChecks: ['lnd', 'sync-progress'],
  enabled: async ({ effects }) =>
    (await storeJson.read((s) => s.lightning).const(effects)) === 'lnd',
})

const mempool = sdk.Dependency.optional('mempool', {
  description: explorerDescription,
  metadata: {
    title: 'Mempool',
    icon: 'https://raw.githubusercontent.com/Start9Labs/mempool-startos/aa0dae1c29af0cabce054236c337fc5eebd0c549/icon.svg',
  },
  versionRange: EXPLORERS.mempool.versionRange,
  kind: 'exists',
  enabled: explorer('mempool'),
})

const bitcoinUi = sdk.Dependency.optional('start9-bitcoin-ui', {
  description: explorerDescription,
  metadata: {
    title: 'Start9 Bitcoin UI',
    icon: 'https://raw.githubusercontent.com/Start9Labs/start9-bitcoin-ui-startos/ecd15fcbe522a2658c2f67e03cca29c44ffdd0e8/icon.svg',
  },
  versionRange: EXPLORERS['start9-bitcoin-ui'].versionRange,
  kind: 'exists',
  enabled: explorer('start9-bitcoin-ui'),
})

const tor = sdk.Dependency.optional('tor', {
  description: torDescription,
  metadata: {
    title: 'Tor',
    icon: 'https://raw.githubusercontent.com/Start9Labs/tor-startos/7480342fa8ecfb150e1d24547917047e85242c2a/icon.svg',
  },
  // The first release with the SOCKS proxy on the bridge.
  versionRange: '>=0.4.9.11:2',
  kind: 'running',
  healthChecks: ['tor'],
  enabled: async ({ effects }) =>
    !!(await torJson.read((t) => t.onionRelays).const(effects)),
})

export const dependencies = sdk.Dependencies.of()
  .addDependency(fulcrum)
  .addDependency(electrs)
  .addDependency(lnd)
  .addDependency(mempool)
  .addDependency(bitcoinUi)
  .addDependency(tor)
