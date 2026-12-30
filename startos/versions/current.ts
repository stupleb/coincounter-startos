import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { selectBlockExplorer } from '../actions/selectBlockExplorer'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { explorerTask } from '../utils'

export const current = VersionInfo.of({
  version: '0.4.3:0',
  releaseNotes: {
    en_US:
      "Transaction ids and addresses on a wallet's page open in Mempool or Start9 Bitcoin UI, chosen in the new Select Block Explorer action. Run it to keep your links: until then, nothing links.",
    es_ES:
      'Los identificadores de transacción y las direcciones de la página de un monedero se abren en Mempool o en Start9 Bitcoin UI, según lo elegido en la nueva acción Elegir explorador de bloques. Ejecútala para conservar tus enlaces: hasta entonces, no hay enlaces.',
    de_DE:
      'Transaktions-IDs und Adressen auf der Seite einer Wallet öffnen sich in Mempool oder Start9 Bitcoin UI, gewählt in der neuen Aktion Block-Explorer auswählen. Führe sie aus, um deine Links zu behalten: Bis dahin gibt es keine Links.',
    pl_PL:
      'Identyfikatory transakcji i adresy na stronie portfela otwierają się w Mempool lub Start9 Bitcoin UI, wybranym w nowej akcji Wybierz eksplorator bloków. Uruchom ją, aby zachować linki: do tego czasu nie ma linków.',
    fr_FR:
      'Les identifiants de transaction et les adresses de la page d’un portefeuille s’ouvrent dans Mempool ou Start9 Bitcoin UI, choisi dans la nouvelle action Choisir l’explorateur de blocs. Exécutez-la pour garder vos liens : d’ici là, il n’y a pas de liens.',
  },
  migrations: {
    up: async ({ effects }) => {
      if (
        await sdk
          .getServiceManifest(effects, 'mempool', (manifest) => !!manifest)
          .once()
      ) {
        await sdk.action.createOwnTask(
          effects,
          selectBlockExplorer,
          'optional',
          {
            reason: i18n('Choose Mempool here to keep your transaction links'),
            replayId: explorerTask,
            input: {
              kind: 'partial',
              accept: [{ explorer: 'mempool' }],
              set: { explorer: 'mempool' },
            },
          },
        )
      }
    },
    down: IMPOSSIBLE,
  },
})
