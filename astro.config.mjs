import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

// Absolute URLs (canonical, share image, sitemap) follow the live address.
// Netlify sets URL to the site's primary address: the netlify.app link now,
// the custom domain once one is added. SITE_URL overrides it.
const siteUrl = (process.env.SITE_URL || process.env.URL || 'https://harveyalternatives.com').replace(/\/$/, '');

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'always',
  integrations: [icon(), sitemap({ filter: (p) => !p.includes('/thanks/') })],
  build: { format: 'directory' },
});
