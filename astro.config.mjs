import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// The live address. SITE_URL can override it for a test build on another address.
export default defineConfig({
  site: process.env.SITE_URL || 'https://bonwei.pk',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
