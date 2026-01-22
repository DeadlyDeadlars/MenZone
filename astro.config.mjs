import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://markmarushak.github.io',
  base: '/MenZone',
  integrations: [tailwind()],
  output: 'static',
  build: {
    exclude: ['src/pages/admin/**/*']
  }
});
