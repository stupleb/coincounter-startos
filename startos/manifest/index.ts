import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'coincounter',
  title: 'CoinCounter',
  license: 'MIT',
  packageRepo: 'https://github.com/stupleb/coincounter-startos',
  upstreamRepo: 'https://github.com/stupleb/coincounter',
  marketingUrl: 'https://github.com/stupleb/coincounter',
  donationUrl: null,
  description: { short, long },
  volumes: ['main', 'startos'],
  images: {
    main: {
      source: {
        dockerTag:
          'ghcr.io/stupleb/coincounter:0.2.2@sha256:ba80eee4072c20af07a4d04727fd6f5897edc692bf476d2283b95a773b5bcbbc',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
