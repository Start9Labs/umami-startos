import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'umami',
  title: 'Umami',
  license: 'MIT',
  packageRepo: 'https://github.com/Start9Labs/umami-startos',
  upstreamRepo: 'https://github.com/umami-software/umami',
  marketingUrl: 'https://umami.is',
  donationUrl: null,
  description: { short, long },
  volumes: ['startos', 'db'],
  images: {
    umami: {
      source: {
        dockerTag:
          'ghcr.io/umami-software/umami:3.5.1@sha256:3a7d6bc4a873db874c0674fd38cddb2507d416dc7beccacd19e2d196d02222a0',
      },
      arch: ['x86_64', 'aarch64'],
    },
    postgres: {
      source: {
        dockerTag:
          'postgres:18.7-alpine@sha256:0115267ab5a509022df9319c77be365cef335adb71556c75f60f5360ee247e71',
      },
      arch: ['x86_64', 'aarch64'],
    },
    nginx: {
      source: {
        dockerTag:
          'nginx:1.30.9-alpine@sha256:f4d899d80aace5e118306956588eb256be0a1bcac97058d98e4788cd1c9082d5',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
