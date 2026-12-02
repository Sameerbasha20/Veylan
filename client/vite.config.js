import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

// Public address of the site. Change SITE_URL (Vercel env var) when the custom domain goes live.
const SITE_URL = (process.env.SITE_URL || 'https://veylan-bice.vercel.app').replace(/\/$/, '');
const API_URL = process.env.SITE_API_URL || 'https://veylan-api.onrender.com';

/** Insight slugs: live list from the API when reachable, otherwise the seed articles. */
async function insightSlugs() {
  try {
    const res = await fetch(`${API_URL}/api/insights`, { signal: AbortSignal.timeout(20000) });
    if (res.ok) {
      const data = await res.json();
      const list = Array.isArray(data) ? data : data.items || data.articles || [];
      if (list.length) return list.map((a) => ({ slug: a.slug, date: a.date }));
    }
  } catch { /* fall back to the seed file */ }
  // The seed file is only present in the full repo (Vercel uploads the client folder alone).
  try {
    const seed = JSON.parse(readFileSync(new URL('../server/src/seed-insights.json', import.meta.url), 'utf8'));
    return seed.map((a) => ({ slug: a.slug, date: a.date }));
  } catch {
    console.warn('[sitemap] Article list unavailable; sitemap will list pages and services only.');
    return [];
  }
}

/** Adds absolute share-image URLs to index.html and writes sitemap.xml and robots.txt into the build. */
function seoFiles() {
  return {
    name: 'veylan-seo-files',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', SITE_URL),
    async generateBundle() {
      const { services } = await import(new URL('./src/content/site.js', import.meta.url).href);
      const today = new Date().toISOString().slice(0, 10);
      const pages = ['/', '/services', '/industries', '/pricing', '/about', '/insights', '/faq', '/contact', '/support', '/privacy', '/terms'];
      const urls = [
        ...pages.map((p) => ({ loc: p, lastmod: today, priority: p === '/' ? '1.0' : '0.8' })),
        ...services.map((s) => ({ loc: `/services/${s.slug}`, lastmod: today, priority: '0.7' })),
        ...(await insightSlugs()).map((a) => ({ loc: `/insights/${a.slug}`, lastmod: a.date || today, priority: '0.6' })),
      ];
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
        .map((u) => `  <url><loc>${SITE_URL}${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`)
        .join('\n')}\n</urlset>\n`;
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /thank-you\n\nSitemap: ${SITE_URL}/sitemap.xml\n` });
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFiles()],
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:4000' },
  },
});
