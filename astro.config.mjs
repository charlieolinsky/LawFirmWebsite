// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://olinskylawfirm.com',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Utility pages that should not show up in search results.
      filter: (page) => !/\/(card|review|thanks)\/?$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
