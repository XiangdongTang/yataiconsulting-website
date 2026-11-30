// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Production domain — used for canonical URLs, hreflang links, Open Graph and the sitemap.
  site: 'https://yataiconsulting.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
