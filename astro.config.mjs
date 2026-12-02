import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://priceleap.ai',
  prefetch: { prefetchAll: true },
  redirects: {
    // Old dynamic pricing page consolidated into the Price Decision Engine page.
    '/dynamic-pricing-software': '/product/pricing-decision-engine',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
