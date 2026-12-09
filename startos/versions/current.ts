import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.0:0',
  releaseNotes: {
    en_US:
      "A wallet can follow the on-chain and Lightning balances of an LND node, on this server or elsewhere. CoinCounter can notify you by email, ntfy or Telegram when a watch-only wallet receives or sends, the node's balance changes or a sync fails, and Configure SMTP chooses the mail server. Watch-only wallets update every minute, a wallet is archived before it can be deleted, and browsers can sign out after a time without activity.",
    es_ES:
      'Un monedero puede seguir los saldos en cadena y en Lightning de un nodo LND, en este servidor o en otro. CoinCounter puede avisarte por correo, ntfy o Telegram cuando un monedero de solo lectura recibe o envía, cambia el saldo del nodo o falla una sincronización, y Configurar SMTP elige el servidor de correo. Los monederos de solo lectura se actualizan cada minuto, un monedero se archiva antes de poder eliminarlo y los navegadores pueden cerrar sesión tras un tiempo sin actividad.',
    de_DE:
      'Eine Wallet kann den On-Chain- und Lightning-Salden eines LND-Nodes folgen, auf diesem Server oder anderswo. CoinCounter kann dich per E-Mail, ntfy oder Telegram benachrichtigen, wenn eine Watch-only-Wallet empfängt oder sendet, sich der Saldo des Nodes ändert oder ein Abgleich fehlschlägt, und SMTP konfigurieren wählt den Mailserver. Watch-only-Wallets werden jede Minute aktualisiert, eine Wallet wird archiviert, bevor sie gelöscht werden kann, und Browser können sich nach einer Zeit ohne Aktivität abmelden.',
    pl_PL:
      'Portfel może śledzić salda on-chain i Lightning węzła LND, na tym serwerze lub gdzie indziej. CoinCounter może powiadamiać cię e-mailem, przez ntfy lub Telegram, gdy portfel tylko do odczytu otrzymuje lub wysyła środki, zmienia się saldo węzła albo synchronizacja się nie powiedzie, a Konfiguruj SMTP wybiera serwer poczty. Portfele tylko do odczytu odświeżają się co minutę, portfel trzeba zarchiwizować, zanim będzie można go usunąć, a przeglądarki mogą się wylogowywać po okresie bezczynności.',
    fr_FR:
      'Un portefeuille peut suivre les soldes on-chain et Lightning d’un nœud LND, sur ce serveur ou ailleurs. CoinCounter peut vous avertir par e-mail, ntfy ou Telegram quand un portefeuille en lecture seule reçoit ou envoie, que le solde du nœud change ou qu’une synchronisation échoue, et Configurer SMTP choisit le serveur de messagerie. Les portefeuilles en lecture seule se mettent à jour chaque minute, un portefeuille est archivé avant de pouvoir être supprimé, et les navigateurs peuvent se déconnecter après un temps d’inactivité.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
