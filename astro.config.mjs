import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://devbots2.github.io/learnwithsim/
// With a custom domain (or on the VPS) set SITE_URL and BASE_PATH=/ in the workflow.
export default defineConfig({
  site: process.env.SITE_URL || 'https://devbots2.github.io',
  base: process.env.BASE_PATH || '/learnwithsim',
});
