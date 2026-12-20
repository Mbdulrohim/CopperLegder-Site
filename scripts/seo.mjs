/**
 * sitemap.xml, robots.txt and llms.txt, generated from src/content/site.ts
 * through the SSR bundle so they cannot drift from what the page says.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = 'dist';
const today = new Date().toISOString().slice(0, 10);
const { site, pages, llms, notes } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);

const urls = Object.keys(pages).map((route) => `  <url>
    <loc>${site.url}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n');

fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);

fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${site.url}/sitemap.xml
`);

fs.writeFileSync(path.join(DIST, 'llms.txt'), llms() + '\n## More software notes\n' + notes.map(note => `- ${note.title}: ${site.url}/notes/${note.slug}/`).join('\n') + '\n');
const xml = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const feed = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Copper Ledger Notes</title><link>${site.url}/notes/</link><description>Useful notes on business software.</description>${notes.map(note=>`<item><title>${xml(note.title)}</title><link>${site.url}/notes/${note.slug}/</link><guid isPermaLink="true">${site.url}/notes/${note.slug}/</guid><pubDate>${new Date(note.published+'T12:00:00Z').toUTCString()}</pubDate><description>${xml(note.description)}</description></item>`).join('')}</channel></rss>`;
fs.writeFileSync(path.join(DIST, 'notes/rss.xml'), feed);

console.log('seo: wrote sitemap.xml, robots.txt, llms.txt');
