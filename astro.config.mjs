import { defineConfig } from 'astro/config';

// Set SITE_URL in the deploy workflow once your domain is ready.
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.com',
});
