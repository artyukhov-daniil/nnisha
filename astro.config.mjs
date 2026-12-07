import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: process.env.PAGES_SITE || 'https://artyukhov-daniil.github.io',
  base: (process.env.PAGES_BASE ?? '/nnisha/') || '/',
  devToolbar: { enabled: false },
});
