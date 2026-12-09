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
          'ghcr.io/stupleb/coincounter:0.2.1@sha256:132696d19665c217ce684c82c33c4677f4b5813ab1a3f80af654ef14c07d6f4c',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
