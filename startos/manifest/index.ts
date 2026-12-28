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
          'ghcr.io/stupleb/coincounter:0.4.2@sha256:4506d14199bcc947cbe010d7cc278a052bb3782a6727ca342ac74662218673d0',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
