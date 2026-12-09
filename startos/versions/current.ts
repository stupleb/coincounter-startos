import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.2:0',
  releaseNotes: {
    en_US:
      'Notifications from your LND node report payments and channel openings and closings. Adds the Set Log Level action, a prompt to reload after an update, and security fixes to sign-in and saved connections.',
    es_ES:
      'Las notificaciones de tu nodo LND informan de pagos y de aperturas y cierres de canales. Añade la acción Elegir nivel de registro, un aviso para recargar tras una actualización y correcciones de seguridad en el inicio de sesión y las conexiones guardadas.',
    de_DE:
      'Benachrichtigungen deines LND-Nodes melden Zahlungen sowie das Öffnen und Schließen von Kanälen. Neu sind die Aktion Log-Stufe festlegen, ein Hinweis zum Neuladen nach einem Update und Sicherheitskorrekturen bei der Anmeldung und gespeicherten Verbindungen.',
    pl_PL:
      'Powiadomienia z węzła LND informują o płatnościach oraz otwarciach i zamknięciach kanałów. Dodaje akcję Ustaw poziom logowania, prośbę o przeładowanie po aktualizacji oraz poprawki bezpieczeństwa logowania i zapisanych połączeń.',
    fr_FR:
      'Les notifications de votre nœud LND signalent les paiements ainsi que les ouvertures et fermetures de canaux. Ajoute l’action Définir le niveau de journalisation, une invitation à recharger après une mise à jour et des correctifs de sécurité pour la connexion et les connexions enregistrées.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
