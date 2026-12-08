import { defineConfig } from 'astro/config';

// SITE and BASE are set by the Pages workflow.
export default defineConfig({
  site: process.env.SITE || undefined,
  base: process.env.BASE || '/',
  server: { port: 4321 },
});
