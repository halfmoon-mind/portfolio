// @ts-check
import { defineConfig, envField } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';

import netlify from '@astrojs/netlify';

// https://astro.build/config
export default defineConfig({
  site: 'https://halfmoon.day/',
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'ko',
        locales: { ko: 'ko-KR', en: 'en-US' },
      },
    }),
  ],
  adapter: netlify(),
  // Inline the (small) global CSS into each page's HTML so the first paint
  // doesn't wait on a separate render-blocking stylesheet request.
  build: { inlineStylesheets: 'always' },
  // Astro 7 defaults to 'jsx' whitespace stripping, which glues inline
  // elements together; keep the pre-v7 HTML whitespace behavior.
  compressHTML: true,
  // Astro 7 defaults to the Sätteri Markdown processor, which renders smart
  // quotes next to Korean text differently; keep the remark pipeline.
  markdown: { processor: unified() },
  security: {
    checkOrigin: false,
  },
  // Server secrets are read from the runtime environment, not inlined at build.
  env: {
    schema: {
      SLACK_CLIENT_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
      SLACK_CLIENT_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      NETLIFY_WEBHOOK_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  vite: {
    server: {
      allowedHosts: ['.ngrok-free.app', '.ngrok.app'],
    },
  },
});
