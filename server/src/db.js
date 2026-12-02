// SQLite storage using Node's built-in driver (no native build step, easy to move between accounts).
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dbPath = resolve(here, '..', process.env.DB_PATH || 'data/veylan.db');
mkdirSync(dirname(dbPath), { recursive: true });

export const db = new DatabaseSync(dbPath);
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS enquiries (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    updated_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    name        TEXT    NOT NULL,
    email       TEXT    NOT NULL,
    phone       TEXT,
    company     TEXT    NOT NULL,
    team_size   TEXT    NOT NULL,
    interests   TEXT    NOT NULL DEFAULT '[]',
    message     TEXT,
    source      TEXT,
    status      TEXT    NOT NULL DEFAULT 'new',
    notes       TEXT    NOT NULL DEFAULT ''
  );
  CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);
  CREATE INDEX IF NOT EXISTS idx_enquiries_created ON enquiries(created_at);
`);

export const STATUSES = ['new', 'contacted', 'call_booked', 'won', 'not_a_fit'];

function hydrate(row) {
  if (!row) return row;
  return { ...row, interests: safeJson(row.interests) };
}
function safeJson(s) {
  try { return JSON.parse(s); } catch { return []; }
}

export function createEnquiry(e) {
  const info = db.prepare(`
    INSERT INTO enquiries (name, email, phone, company, team_size, interests, message, source)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(e.name, e.email, e.phone || null, e.company, e.teamSize, JSON.stringify(e.interests), e.message || null, e.source || null);
  return getEnquiry(Number(info.lastInsertRowid));
}

export function getEnquiry(id) {
  return hydrate(db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id));
}

export function listEnquiries({ status, q } = {}) {
  const where = [];
  const params = [];
  if (status && STATUSES.includes(status)) { where.push('status = ?'); params.push(status); }
  if (q) {
    where.push('(name LIKE ? OR email LIKE ? OR company LIKE ? OR message LIKE ?)');
    const like = `%${q}%`;
    params.push(like, like, like, like);
  }
  const sql = `SELECT * FROM enquiries ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY created_at DESC LIMIT 1000`;
  return db.prepare(sql).all(...params).map(hydrate);
}

export function updateEnquiry(id, { status, notes }) {
  const current = getEnquiry(id);
  if (!current) return null;
  const nextStatus = status && STATUSES.includes(status) ? status : current.status;
  const nextNotes = typeof notes === 'string' ? notes.slice(0, 5000) : current.notes;
  db.prepare(`UPDATE enquiries SET status = ?, notes = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?`)
    .run(nextStatus, nextNotes, id);
  return getEnquiry(id);
}

export function deleteEnquiry(id) {
  return db.prepare('DELETE FROM enquiries WHERE id = ?').run(id).changes > 0;
}

export function stats() {
  const rows = db.prepare('SELECT status, COUNT(*) AS n FROM enquiries GROUP BY status').all();
  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  for (const r of rows) byStatus[r.status] = Number(r.n);
  const total = Object.values(byStatus).reduce((a, b) => a + b, 0);
  const last7 = Number(db.prepare(`SELECT COUNT(*) AS n FROM enquiries WHERE created_at >= strftime('%Y-%m-%dT%H:%M:%fZ','now','-7 days')`).get().n);
  return { total, last7, byStatus };
}

// ---------- Insights (articles) ----------
import { readFileSync } from 'node:fs';

export const ARTICLE_CATEGORIES = ['Security', 'Cloud', 'Managed IT', 'Strategy'];
export const ARTICLE_STATUSES = ['draft', 'published'];

db.exec(`
  CREATE TABLE IF NOT EXISTS articles (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    slug        TEXT    NOT NULL UNIQUE,
    title       TEXT    NOT NULL,
    category    TEXT    NOT NULL,
    excerpt     TEXT    NOT NULL,
    body        TEXT    NOT NULL,
    date        TEXT    NOT NULL,
    minutes     INTEGER NOT NULL DEFAULT 3,
    featured    INTEGER NOT NULL DEFAULT 0,
    status      TEXT    NOT NULL DEFAULT 'draft',
    created_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    updated_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
  CREATE INDEX IF NOT EXISTS idx_articles_status_date ON articles(status, date);
`);

/** Estimated reading time: about 200 words a minute, at least 1. */
export function readingMinutes(text) {
  const words = String(text).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

const articleRow = (r) => (r ? { ...r, featured: Boolean(r.featured) } : r);

// First run: load the starter articles so the site isn't empty.
if (Number(db.prepare('SELECT COUNT(*) AS n FROM articles').get().n) === 0) {
  const here = dirname(fileURLToPath(import.meta.url));
  const seed = JSON.parse(readFileSync(resolve(here, 'seed-insights.json'), 'utf8'));
  const ins = db.prepare('INSERT INTO articles (slug, title, category, excerpt, body, date, minutes, featured, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
  for (const a of seed) ins.run(a.slug, a.title, a.category, a.excerpt, a.body, a.date, readingMinutes(a.body), a.featured ? 1 : 0, a.status);
  console.log(`[db] Seeded ${seed.length} starter articles.`);
}

// Keep stored reading times in step with the formula above.
for (const r of db.prepare('SELECT id, body FROM articles').all()) {
  db.prepare('UPDATE articles SET minutes = ? WHERE id = ?').run(readingMinutes(r.body), r.id);
}

export function listArticles({ publishedOnly = false } = {}) {
  const sql = publishedOnly
    ? "SELECT id, slug, title, category, excerpt, date, minutes, featured, status FROM articles WHERE status = 'published' ORDER BY date DESC, id DESC"
    : 'SELECT id, slug, title, category, excerpt, date, minutes, featured, status, updated_at FROM articles ORDER BY date DESC, id DESC';
  return db.prepare(sql).all().map(articleRow);
}

export function getArticle(id) {
  return articleRow(db.prepare('SELECT * FROM articles WHERE id = ?').get(id));
}

export function getPublishedArticleBySlug(slug) {
  return articleRow(db.prepare("SELECT * FROM articles WHERE slug = ? AND status = 'published'").get(slug));
}

export function slugTaken(slug, exceptId = 0) {
  return Boolean(db.prepare('SELECT 1 FROM articles WHERE slug = ? AND id != ?').get(slug, exceptId));
}

function clearOtherFeatured(id) {
  db.prepare("UPDATE articles SET featured = 0 WHERE id != ? AND status = 'published'").run(id);
}

export function createArticle(a) {
  const info = db.prepare(
    'INSERT INTO articles (slug, title, category, excerpt, body, date, minutes, featured, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
  ).run(a.slug, a.title, a.category, a.excerpt, a.body, a.date, readingMinutes(a.body), a.featured ? 1 : 0, a.status);
  const id = Number(info.lastInsertRowid);
  // Only a published article can take over the featured spot; drafts never change the live site.
  if (a.featured && a.status === 'published') clearOtherFeatured(id);
  return getArticle(id);
}

export function updateArticle(id, a) {
  if (!getArticle(id)) return null;
  db.prepare(
    `UPDATE articles SET slug = ?, title = ?, category = ?, excerpt = ?, body = ?, date = ?, minutes = ?, featured = ?, status = ?,
     updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?`,
  ).run(a.slug, a.title, a.category, a.excerpt, a.body, a.date, readingMinutes(a.body), a.featured ? 1 : 0, a.status, id);
  // Only a published article can take over the featured spot; drafts never change the live site.
  if (a.featured && a.status === 'published') clearOtherFeatured(id);
  return getArticle(id);
}

export function deleteArticle(id) {
  return db.prepare('DELETE FROM articles WHERE id = ?').run(id).changes > 0;
}
