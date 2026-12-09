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
          'ghcr.io/stupleb/coincounter:0.2.0@sha256:8239b24c06fda2f2a3e46b1ac74aa6d05425383ef74e7c450c5d04730052bd88',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
