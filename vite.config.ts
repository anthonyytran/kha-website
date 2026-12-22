import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { pages, SITE_URL } from './src/data/site';

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Replaces the text between `before` and the next `after`. Fails the build if index.html no longer has that tag. */
const fill = (html: string, before: string, after: string, value: string) => {
  const parts = html.split(before);
  if (parts.length !== 2) {
    throw new Error(`Expected ${before} once in index.html, found ${parts.length - 1}`);
  }
  const [head, rest] = parts;
  return head + before + escapeHtml(value) + rest.slice(rest.indexOf(after));
};

/**
 * Writes an HTML file for each page in site.ts, with its own search and share tags, plus a sitemap.
 * GitHub Pages serves `about.html` at `/about` with a 200. `about/index.html` would redirect to `/about/`.
 */
const pageHtml = (): Plugin => ({
  name: 'page-html',
  apply: 'build',
  enforce: 'post', // After Vite has added the built index.html to the bundle
  generateBundle(_, bundle) {
    const index = bundle['index.html'];
    if (index?.type !== 'asset' || typeof index.source !== 'string') {
      throw new Error('Built index.html not found');
    }
    const template = index.source;

    for (const { path, title, description } of pages) {
      const url = SITE_URL + path;
      let html = fill(template, '<title>', '</title>', title);
      html = fill(html, '<meta name="description" content="', '"', description);
      html = fill(html, '<link rel="canonical" href="', '"', url);
      html = fill(html, '<meta property="og:url" content="', '"', url);
      html = fill(html, '<meta property="og:title" content="', '"', title);
      html = fill(html, '<meta property="og:description" content="', '"', description);
      html = fill(html, '<meta name="twitter:url" content="', '"', url);
      html = fill(html, '<meta name="twitter:title" content="', '"', title);
      html = fill(html, '<meta name="twitter:description" content="', '"', description);

      if (path === '/') index.source = html;
      else this.emitFile({ type: 'asset', fileName: `${path.slice(1)}.html`, source: html });
    }

    const urls = pages.map(({ path }) => `  <url><loc>${SITE_URL}${path}</loc></url>\n`);
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('')}</urlset>\n`,
    });
  },
});

export default defineConfig({
  plugins: [react(), pageHtml()],
  base: '/',
});
