import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.1:0',
  releaseNotes: {
    en_US:
      "A watch-only wallet can be added from its receiving and change descriptors pasted together, as some wallets show them, and a descriptor's checksum is checked.",
    es_ES:
      'Un monedero de solo lectura se puede añadir pegando juntos sus descriptores de recepción y de cambio, como los muestran algunos monederos, y se comprueba la suma de verificación de cada descriptor.',
    de_DE:
      'Eine Watch-only-Wallet lässt sich mit ihren Empfangs- und Wechselgeld-Deskriptoren zusammen hinzufügen, wie manche Wallets sie anzeigen, und die Prüfsumme eines Deskriptors wird geprüft.',
    pl_PL:
      'Portfel tylko do odczytu można dodać, wklejając razem jego deskryptory odbioru i reszty, tak jak pokazują je niektóre portfele, a suma kontrolna deskryptora jest sprawdzana.',
    fr_FR:
      'Un portefeuille en lecture seule peut être ajouté en collant ensemble ses descripteurs de réception et de monnaie, comme certains portefeuilles les affichent, et la somme de contrôle d’un descripteur est vérifiée.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
