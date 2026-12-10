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
          'ghcr.io/stupleb/coincounter:0.3.0@sha256:868d9fe9364a6b7b2fdd2d5db42943cb6a6386c1fac1b24fd297243e6c0fa062',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
