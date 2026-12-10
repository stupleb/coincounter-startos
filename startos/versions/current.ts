import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.4.0:0',
  releaseNotes: {
    en_US:
      'Adds Nostr notifications, links from transactions to your own Mempool, and a badge on very small deposits to watch-only wallets, which now sync with far less work for your Electrum server.',
    es_ES:
      'Añade notificaciones por Nostr, enlaces de las transacciones a tu propio Mempool y una insignia en los depósitos muy pequeños a monederos de solo lectura, que ahora se sincronizan con mucho menos trabajo para tu servidor Electrum.',
    de_DE:
      'Neu sind Benachrichtigungen über Nostr, Links von Transaktionen zu deinem eigenen Mempool und ein Hinweis auf sehr kleine Einzahlungen an Watch-only-Wallets, die sich jetzt mit viel weniger Aufwand für deinen Electrum-Server synchronisieren.',
    pl_PL:
      'Dodaje powiadomienia przez Nostr, odnośniki z transakcji do twojego własnego Mempoola oraz oznaczenie bardzo małych wpłat do portfeli tylko do odczytu, które synchronizują się teraz przy znacznie mniejszym obciążeniu twojego serwera Electrum.',
    fr_FR:
      'Ajoute les notifications par Nostr, des liens depuis les transactions vers votre propre Mempool et un badge sur les très petits dépôts aux portefeuilles en lecture seule, qui se synchronisent désormais en sollicitant bien moins votre serveur Electrum.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
