// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { unified } from '@astrojs/markdown-remark';

// PREVIEW_BUILD=1 builds one .html file per page so the site can be
// clicked through as a private Claude artifact (see scripts/relativize.mjs).
const preview = process.env.PREVIEW_BUILD === '1';

// The public address of the site. On GitHub Pages the workflow in
// .github/workflows/deploy.yml sets SITE_URL to https://<username>.github.io by itself.
// With your own domain later, set it here (or as SITE_URL in the workflow).
const site = process.env.SITE_URL || 'http://localhost:4321';

export default defineConfig({
  site,
  trailingSlash: preview ? 'ignore' : 'always',
  build: { format: preview ? 'file' : 'directory', assets: preview ? 'assets' : '_astro', inlineStylesheets: 'never' },
  i18n: {
    locales: ['en', 'tr'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    mdx(),
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', tr: 'tr' } },
    }),
  ],
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-dimmed' }, wrap: false },
  },
});
