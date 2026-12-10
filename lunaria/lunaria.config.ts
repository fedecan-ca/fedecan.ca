import { defineConfig } from '@lunariajs/core/config'
import renderer from './renderer.config'

export default defineConfig({
  repository: {
    name: 'fedecan-ca/fedecan.ca',
    branch: 'main',
    hosting: 'github',
  },
  outDir: './lunaria/dist/',
  renderer,
  sourceLocale: {
    label: 'English',
    lang: 'en',
  },
  locales: [
    {
      label: 'Français',
      lang: 'fr',
    },
  ],
  files: [
    {
      include: ['docs/en/**/*.md'],
      pattern: 'docs/@lang/@path',
      type: 'universal',
    },
  ],
  tracking: {
    ignoredKeywords: [
      'lunaria-ignore',
      'fix typo',
      'en-only',
      'fr-only',
      'needs-translation',
    ],
  },
  dashboard: {
    title: 'Fedecan.ca i18n',
    description: 'Translation status / État des traductions',
    favicon: {
      external: [
        {
          link: 'https://fedecan.ca/favicon-i18n.svg',
          type: 'image/svg+xml',
        },
      ],
    },
    basesToHide: ['docs/'],
    customCss: ['./lunaria/custom.css'],
    ui: {
      'status.emojiDone': '✅',
      'status.emojiMissing': '❌',
      'status.emojiOutdated': '🔄',
      'status.done': 'Complete / Complet',
      'status.missing': 'Missing / Manquant',
      'status.outdated': 'Outdated / Dépassée',
      'statusByFile.heading': 'File List / Liste des fichiers',
      'statusByLocale.heading': 'Progress / Progrès',
    },
  },
})
