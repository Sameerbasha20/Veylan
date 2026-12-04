// Insights now live in the database and are managed from the admin dashboard (/admin → Insights).
// This file only holds the fetch helpers and the body-text renderer shared by the site and the admin preview.

export const categories = ['All', 'Managed IT', 'Security', 'Cloud', 'Software', 'Strategy', 'Case studies'];

/** Photos the admin can pick as an article cover. */
export const coverChoices = [
  'photo-1758873268745-dd2cf0d677b5', 'photo-1680992046626-418f7e910589', 'photo-1497366754035-f200968a6e72',
  'photo-1757466762489-52fea38071ad', 'photo-1614064641938-3bbee52942c7', 'photo-1784652852605-6945598f2af3',
  'photo-1695668548342-c0c1ad479aee', 'photo-1557804506-669a67965ba0', 'photo-1758518731706-be5d5230e5a5',
  'photo-1758691736407-02406d18df6c', 'photo-1573164574572-cb89e39749b4', 'photo-1758518731462-d091b0b4ed0d',
  'photo-1758691462863-9e1b8a863140', 'photo-1771033834141-023d630b3965', 'photo-1758873269811-4e62e346b4b7',
].map((id) => `/media/stock/${id}.webp`);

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
