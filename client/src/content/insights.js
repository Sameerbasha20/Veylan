// Insights now live in the database and are managed from the admin dashboard (/admin → Insights).
// This file only holds the fetch helpers and the body-text renderer shared by the site and the admin preview.

export const categories = ['All', 'Security', 'Cloud', 'Managed IT', 'Strategy'];

export async function fetchArticles() {
  const res = await fetch('/api/insights');
  if (!res.ok) throw new Error('Could not load articles.');
  return (await res.json()).items;
}

export async function fetchArticle(slug) {
  const res = await fetch(`/api/insights/${encodeURIComponent(slug)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Could not load this article.');
  return res.json();
}

/**
 * Turns the simple editor format into blocks:
 *   "## Heading"  -> subheading
 *   "- item"      -> bullet (consecutive lines form one list)
 *   blank line    -> new paragraph
 */
export function parseBody(text = '') {
  const blocks = [];
  const chunks = String(text).replace(/\r\n/g, '\n').split(/\n\s*\n/);
  for (const chunk of chunks) {
    const lines = chunk.split('\n').map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    let para = [];
    let list = null;
    const flushPara = () => { if (para.length) { blocks.push(['p', para.join(' ')]); para = []; } };
    const flushList = () => { if (list) { blocks.push(['ul', list]); list = null; } };
    for (const line of lines) {
      if (line.startsWith('## ')) {
        flushPara(); flushList();
        blocks.push(['h', line.slice(3).trim()]);
      } else if (/^[-*] /.test(line)) {
        flushPara();
        (list ||= []).push(line.slice(2).trim());
      } else {
        flushList();
        para.push(line);
      }
    }
    flushPara(); flushList();
  }
  return blocks;
}
