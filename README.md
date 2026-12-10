# Fedecan.ca

This is the repository for the [fedecan.ca](https://fedecan.ca) website.

## Development

### **Setup & Start a local development server:**

If you use VS Code, or a compatible editor, the recommended extension for working on VitePress is [Vue Volar](https://open-vsx.org/extension/Vue/volar).

To get started:

```bash
pnpm install    # install dependencies
pnpm docs:dev   # start a local development server
```

### **Deployment:**

Before making a PR, check for build issues locally. Some issues will not appear in the local development server, but will make the live build fail.

```bash
pnpm docs:build     # build the site
pnpm docs:preview   # preview the built site
```

If you don't see any errors, you can make a PR to the main branch.

## Contributing Content

**Documentation:**

- VitePress: [vitepress.dev](https://vitepress.dev/)
- VitePress Valence (component library): [cynber.dev/projects/vitepress-valence](https://cynber.dev/projects/vitepress-valence/)
- Prettier (code formatting): [prettier.io](https://prettier.io/)
- Lunaria (i18n): [lunaria.dev](https://lunaria.dev/)

**Image Sizing:**

- **OG:image:** 1200x630px (1.91:1 aspect ratio)
- **Banner:** 1200x300px (4:1 aspect ratio)

**Other Tips:**

- When linking to other pages, [don't use any file extensions](https://vitepress.dev/guide/routing#linking-between-pages).

## Translate Content

We use [Lunaria](https://lunaria.dev/) to track translation status. The dashboard at [translations.fedecan.ca](https://translations.fedecan.ca/) shows every English page and whether its French version is complete, outdated, or missing.

### How to contribute a translation

1. **Check the dashboard** for pages marked **Missing (❌)** or **Outdated (🔄)**.

2. **Find the English source.** All source content lives in `docs/en/`. For example, the source for the dashboard entry `en/guide/get-started.md` is `docs/en/guide/get-started.md`.

3. **Create the French file at the mirrored path.** Create the matching directory and file under `docs/fr/`. You must use the same filename and path. If you are translating a new page, we recommend copying the English file to the new location and translating it in place.

4. **Translate the content in the markdown only.** Use your best judgement when making changes. You can update links to the `/fr/` equivalent paths, as well as modifying headers and parts of the frontmatter.

5. **Open a pull request** against `main`. A maintainer will review it, and the dashboard will pick up the new translation automatically once it is merged.
