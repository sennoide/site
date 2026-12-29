// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages project site for https://github.com/sennoide/site.
  // The repository is published under /site on the sennoide.github.io host.
  // Keep `site` and `base` in sync for assets, sitemap, and canonical URLs.
  site: 'https://sennoide.github.io/site',
  base: '/site',

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap()],

  i18n: {
    // Portuguese is the primary language and lives at the site root ("/").
    // English lives under "/en/". This is Astro's built-in i18n routing —
    // it doesn't move files around, it just tells Astro (and things like
    // getRelativeLocaleUrl) how the two trees relate.
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
