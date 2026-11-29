// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://dealerisuzutangerang.com',
  trailingSlash: 'ignore',
  adapter: cloudflare({
    imageService: {
      build: 'compile',
      runtime: 'passthrough',
    },
  }),
  image: {
    remotePatterns: [{ protocol: 'https' }],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
