import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.0:0',
  releaseNotes: {
    en_US:
      'Adds multisig watch-only wallets, transaction labels imported and exported as BIP 329, weekly and monthly summaries, a Fiat tab with the cost basis and gains, a chart of how the total splits between wallets, and German, Polish and French. Fixes missing early prices in currencies other than the US dollar.',
    es_ES:
      'Añade monederos de solo lectura multifirma, etiquetas de transacciones que se importan y exportan como BIP 329, resúmenes semanales y mensuales, una pestaña Fiat con la base de coste y las ganancias, un gráfico del reparto del total entre monederos, y alemán, polaco y francés. Corrige la falta de precios antiguos en monedas distintas del dólar estadounidense.',
    de_DE:
      'Neu sind Multisig-Watch-only-Wallets, Transaktionslabels mit Import und Export als BIP 329, wöchentliche und monatliche Zusammenfassungen, ein Fiat-Tab mit Einstandswert und Gewinnen, ein Diagramm der Aufteilung der Summe auf die Wallets sowie Deutsch, Polnisch und Französisch. Behebt fehlende frühe Preise in anderen Währungen als dem US-Dollar.',
    pl_PL:
      'Dodaje portfele multisig tylko do odczytu, etykiety transakcji importowane i eksportowane jako BIP 329, cotygodniowe i comiesięczne podsumowania, kartę Fiat z kosztem nabycia i zyskami, wykres podziału sumy między portfele oraz język niemiecki, polski i francuski. Naprawia brak wczesnych cen w walutach innych niż dolar amerykański.',
    fr_FR:
      'Ajoute les portefeuilles multisig en lecture seule, les étiquettes de transactions importées et exportées au format BIP 329, des résumés hebdomadaires et mensuels, un onglet Fiat avec le prix de revient et les plus-values, un graphique de la répartition du total entre portefeuilles, ainsi que l’allemand, le polonais et le français. Corrige l’absence des premiers prix dans les devises autres que le dollar américain.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
