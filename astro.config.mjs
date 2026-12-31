import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://fivebirds.org',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // The stylesheet is small, so it ships inside each page: no extra request.
  build: { inlineStylesheets: 'always' },
  // Code is set in one ink. A highlighter would add colours the design rules out.
  markdown: { syntaxHighlight: false },
  // HTML-aware: the default JSX mode drops the space between a line of text and a link.
  compressHTML: true,
  devToolbar: { enabled: false },
});
