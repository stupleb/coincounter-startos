import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.4.2:0',
  releaseNotes: {
    en_US: 'Watch-only wallets can follow a single address.',
    es_ES: 'Los monederos de solo lectura pueden seguir una sola dirección.',
    de_DE: 'Watch-only-Wallets können eine einzelne Adresse beobachten.',
    pl_PL: 'Portfele tylko do odczytu mogą obserwować pojedynczy adres.',
    fr_FR:
      'Les portefeuilles en lecture seule peuvent suivre une seule adresse.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
