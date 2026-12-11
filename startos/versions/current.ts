import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.4.1:0',
  releaseNotes: {
    en_US:
      'Hide private details hides addresses, transaction IDs, labels and notes as well as amounts.',
    es_ES:
      'Ocultar datos privados oculta las direcciones, los identificadores de transacción, las etiquetas y las notas además de las cantidades.',
    de_DE:
      'Private Angaben ausblenden verbirgt neben den Beträgen auch Adressen, Transaktions-IDs, Labels und Notizen.',
    pl_PL:
      'Ukryj dane prywatne ukrywa oprócz kwot także adresy, identyfikatory transakcji, etykiety i notatki.',
    fr_FR:
      'Masquer les informations privées masque, en plus des montants, les adresses, les identifiants de transaction, les étiquettes et les notes.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
