import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://harveyalternatives.com',
  trailingSlash: 'always',
  integrations: [icon(), sitemap({ filter: (p) => !p.includes('/thanks/') })],
  build: { format: 'directory' },
});
