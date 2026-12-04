// Database layer using libSQL (SQLite-compatible).
// - Production: Turso, configured with TURSO_DATABASE_URL and TURSO_AUTH_TOKEN.
// - Local development: a SQLite file (server/data/veylan.db), no account needed.
import { createClient } from '@libsql/client';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

function connectionUrl() {
  if (process.env.TURSO_DATABASE_URL) return process.env.TURSO_DATABASE_URL;
  const dbPath = resolve(here, '..', process.env.DB_PATH || 'data/veylan.db');
  mkdirSync(dirname(dbPath), { recursive: true });
  // libSQL file URLs are relative to the working directory; forward slashes work on every OS.
  return `file:${relative(process.cwd(), dbPath).split('\\').join('/')}`;
}

export const db = createClient({ url: connectionUrl(), authToken: process.env.TURSO_AUTH_TOKEN || undefined });
export const usingTurso = Boolean(process.env.TURSO_DATABASE_URL);

const NOW = "strftime('%Y-%m-%dT%H:%M:%fZ','now')";

// ---------- small query helpers ----------

function toObjects(rs) {
  return rs.rows.map((row) => Object.fromEntries(rs.columns.map((c, i) => [c, row[i]])));
}
async function all(sql, args = []) {
  return toObjects(await db.execute({ sql, args }));
}
async function one(sql, args = []) {
  return (await all(sql, args))[0];
}
async function run(sql, args = []) {
  const rs = await db.execute({ sql, args });
  return { changes: rs.rowsAffected, lastId: rs.lastInsertRowid != null ? Number(rs.lastInsertRowid) : null };
}

// ---------- schema and first-run setup ----------

export const STATUSES = ['new', 'contacted', 'call_booked', 'won', 'not_a_fit'];
export const ARTICLE_CATEGORIES = ['Managed IT', 'Security', 'Cloud', 'Software', 'Strategy', 'Case studies'];
export const ARTICLE_STATUSES = ['draft', 'published'];

/** Estimated reading time: about 200 words a minute, at least 1. */
export function readingMinutes(text) {
  const words = String(text).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

const insertArticleSql =
  'INSERT INTO articles (slug, title, category, excerpt, body, date, minutes, featured, status, cover) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
const articleArgs = (a) => [a.slug, a.title, a.category, a.excerpt, a.body, a.date, readingMinutes(a.body), a.featured ? 1 : 0, a.status, a.cover || ''];

/**
 * Starter content. Each seed file is loaded once: its name is recorded in seed_log, so articles
 * deleted or edited in the admin are never brought back. Slugs that already exist are skipped.
 */
const SEED_FILES = ['seed-insights.json', 'seed-insights-services.json'];
async function seedArticles() {
  await run('CREATE TABLE IF NOT EXISTS seed_log (name TEXT PRIMARY KEY, applied_at TEXT NOT NULL DEFAULT (' + NOW + '))');
  const { n } = await one('SELECT COUNT(*) AS n FROM articles');
  const done = new Set((await all('SELECT name FROM seed_log')).map((r) => r.name));
  // A database that already had articles before seed_log existed has had the first file.
  if (Number(n) > 0 && !done.size) {
    await run('INSERT OR IGNORE INTO seed_log (name) VALUES (?)', [SEED_FILES[0]]);
    done.add(SEED_FILES[0]);
  }
  for (const name of SEED_FILES) {
    if (done.has(name)) continue;
    const seed = JSON.parse(readFileSync(resolve(here, name), 'utf8'));
    const existing = new Set((await all('SELECT slug FROM articles')).map((r) => r.slug));
    const fresh = seed.filter((a) => !existing.has(a.slug));
    const stmts = fresh.map((a) => ({ sql: insertArticleSql, args: articleArgs(a) }));
    stmts.push({ sql: 'INSERT INTO seed_log (name) VALUES (?)', args: [name] });
    await db.batch(stmts, 'write');
    console.log(`[db] Loaded ${fresh.length} articles from ${name}.`);
  }
  // One-time: give the first starter articles their own cover photos (only where none is set).
  if (!done.has('covers-v1')) {
    const covers = {
      'signs-you-have-outgrown-your-it': 'photo-1758873269811-4e62e346b4b7',
      'fake-invoice-emails': 'photo-1757466762489-52fea38071ad',
      'microsoft-365-backup': 'photo-1784652852605-6945598f2af3',
      'switching-it-providers': 'photo-1573164574572-cb89e39749b4',
      'one-page-it-budget': 'photo-1758691736407-02406d18df6c',
      'cyber-insurance-questionnaire': 'photo-1758518731462-d091b0b4ed0d',
    };
    const stmts = Object.entries(covers).map(([slug, id]) => ({
      sql: "UPDATE articles SET cover = ? WHERE slug = ? AND cover = ''",
      args: [`/media/stock/${id}.webp`, slug],
    }));
    stmts.push({ sql: 'INSERT INTO seed_log (name) VALUES (?)', args: ['covers-v1'] });
    await db.batch(stmts, 'write');
  }
}

/** Creates tables if needed and loads the starter articles on an empty database. Call once at startup. */
export async function initDb() {
  await db.executeMultiple(`
    CREATE TABLE IF NOT EXISTS enquiries (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at  TEXT    NOT NULL DEFAULT (${NOW}),
      updated_at  TEXT    NOT NULL DEFAULT (${NOW}),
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
      created_at  TEXT    NOT NULL DEFAULT (${NOW}),
      updated_at  TEXT    NOT NULL DEFAULT (${NOW})
    );
    CREATE INDEX IF NOT EXISTS idx_articles_status_date ON articles(status, date);
  `);

  // Older databases: add the optional cover image column.
  const cols = await all('PRAGMA table_info(articles)');
  if (!cols.some((c) => c.name === 'cover')) await run("ALTER TABLE articles ADD COLUMN cover TEXT NOT NULL DEFAULT ''");

  await seedArticles();
  await initPartners();
  console.log(`[db] Connected to ${usingTurso ? 'Turso' : 'local SQLite file'}.`);
}

// ---------- enquiries ----------

function safeJson(s) {
  try { return JSON.parse(s); } catch { return []; }
}
const enquiryRow = (r) => (r ? { ...r, interests: safeJson(r.interests) } : r);

export async function createEnquiry(e) {
  const { lastId } = await run(
    'INSERT INTO enquiries (name, email, phone, company, team_size, interests, message, source) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [e.name, e.email, e.phone || null, e.company, e.teamSize, JSON.stringify(e.interests), e.message || null, e.source || null],
  );
  return getEnquiry(lastId);
}

export async function getEnquiry(id) {
  return enquiryRow(await one('SELECT * FROM enquiries WHERE id = ?', [id]));
}

export async function listEnquiries({ status, q } = {}) {
  const where = [];
  const args = [];
  if (status && STATUSES.includes(status)) { where.push('status = ?'); args.push(status); }
  if (q) {
    where.push('(name LIKE ? OR email LIKE ? OR company LIKE ? OR message LIKE ?)');
    const like = `%${q}%`;
    args.push(like, like, like, like);
  }
  const sql = `SELECT * FROM enquiries ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY created_at DESC LIMIT 1000`;
  return (await all(sql, args)).map(enquiryRow);
}

export async function updateEnquiry(id, { status, notes }) {
  const current = await getEnquiry(id);
  if (!current) return null;
  const nextStatus = status && STATUSES.includes(status) ? status : current.status;
  const nextNotes = typeof notes === 'string' ? notes.slice(0, 5000) : current.notes;
  await run(`UPDATE enquiries SET status = ?, notes = ?, updated_at = ${NOW} WHERE id = ?`, [nextStatus, nextNotes, id]);
  return getEnquiry(id);
}

export async function deleteEnquiry(id) {
  return (await run('DELETE FROM enquiries WHERE id = ?', [id])).changes > 0;
}

export async function stats() {
  const rows = await all('SELECT status, COUNT(*) AS n FROM enquiries GROUP BY status');
  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  for (const r of rows) byStatus[r.status] = Number(r.n);
  const total = Object.values(byStatus).reduce((a, b) => a + b, 0);
  const { n } = await one(`SELECT COUNT(*) AS n FROM enquiries WHERE created_at >= strftime('%Y-%m-%dT%H:%M:%fZ','now','-7 days')`);
  return { total, last7: Number(n), byStatus };
}

// ---------- insights (articles) ----------

const articleRow = (r) => (r ? { ...r, featured: Boolean(r.featured) } : r);

export async function listArticles({ publishedOnly = false } = {}) {
  const sql = publishedOnly
    ? "SELECT id, slug, title, category, excerpt, date, minutes, featured, status, cover FROM articles WHERE status = 'published' ORDER BY date DESC, id DESC"
    : 'SELECT id, slug, title, category, excerpt, date, minutes, featured, status, cover, updated_at FROM articles ORDER BY date DESC, id DESC';
  return (await all(sql)).map(articleRow);
}

export async function getArticle(id) {
  return articleRow(await one('SELECT * FROM articles WHERE id = ?', [id]));
}

export async function getPublishedArticleBySlug(slug) {
  return articleRow(await one("SELECT * FROM articles WHERE slug = ? AND status = 'published'", [slug]));
}

export async function slugTaken(slug, exceptId = 0) {
  return Boolean(await one('SELECT 1 AS x FROM articles WHERE slug = ? AND id != ?', [slug, exceptId]));
}

// Only a published article can take over the featured spot; drafts never change the live site.
async function clearOtherFeatured(id) {
  await run("UPDATE articles SET featured = 0 WHERE id != ? AND status = 'published'", [id]);
}

export async function createArticle(a) {
  const { lastId } = await run(insertArticleSql, articleArgs(a));
  if (a.featured && a.status === 'published') await clearOtherFeatured(lastId);
  return getArticle(lastId);
}

export async function updateArticle(id, a) {
  if (!(await getArticle(id))) return null;
  await run(
    `UPDATE articles SET slug = ?, title = ?, category = ?, excerpt = ?, body = ?, date = ?, minutes = ?, featured = ?, status = ?,
     cover = ?, updated_at = ${NOW} WHERE id = ?`,
    [...articleArgs(a), id],
  );
  if (a.featured && a.status === 'published') await clearOtherFeatured(id);
  return getArticle(id);
}

export async function deleteArticle(id) {
  return (await run('DELETE FROM articles WHERE id = ?', [id])).changes > 0;
}

// ---------- partners and sponsors ----------

export const PARTNER_TYPES = ['Technology partner', 'Certification', 'Sponsor'];

// Fictional sample partners (Microsoft's demo brand names) so the strip isn't empty before real logos arrive.
const SAMPLE_PARTNERS = [
  ['Northwind Cloud', '/media/partners/northwind-cloud.svg', 'Technology partner'],
  ['Contoso Security', '/media/partners/contoso-security.svg', 'Technology partner'],
  ['Fabrikam Networks', '/media/partners/fabrikam-networks.svg', 'Technology partner'],
  ['Tailspin Backup', '/media/partners/tailspin-backup.svg', 'Technology partner'],
  ['Adatum Identity', '/media/partners/adatum-identity.svg', 'Certification'],
  ['Litware Labs', '/media/partners/litware-labs.svg', 'Sponsor'],
];

/** Creates the partners table and seeds sample partners on first run. Called from initDb(). */
export async function initPartners() {
  await db.executeMultiple(`
    CREATE TABLE IF NOT EXISTS partners (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT    NOT NULL,
      logo        TEXT    NOT NULL,
      website     TEXT    NOT NULL DEFAULT '',
      type        TEXT    NOT NULL DEFAULT 'Technology partner',
      description TEXT    NOT NULL DEFAULT '',
      sort_order  INTEGER NOT NULL DEFAULT 0,
      active      INTEGER NOT NULL DEFAULT 1,
      sample      INTEGER NOT NULL DEFAULT 0,
      created_at  TEXT    NOT NULL DEFAULT (${NOW}),
      updated_at  TEXT    NOT NULL DEFAULT (${NOW})
    );
    CREATE INDEX IF NOT EXISTS idx_partners_order ON partners(active, sort_order);
  `);
  const { n } = await one('SELECT COUNT(*) AS n FROM partners');
  if (Number(n) === 0) {
    await db.batch(
      SAMPLE_PARTNERS.map(([name, logo, type], i) => ({
        sql: 'INSERT INTO partners (name, logo, type, sort_order, active, sample) VALUES (?, ?, ?, ?, 1, 1)',
        args: [name, logo, type, i + 1],
      })),
      'write',
    );
    console.log(`[db] Seeded ${SAMPLE_PARTNERS.length} sample partners.`);
  }
}

const partnerRow = (r) => (r ? { ...r, active: Boolean(r.active), sample: Boolean(r.sample) } : r);

export async function listPartners({ activeOnly = false } = {}) {
  const sql = activeOnly
    ? 'SELECT id, name, logo, website, type, description, sample FROM partners WHERE active = 1 ORDER BY sort_order, id'
    : 'SELECT * FROM partners ORDER BY sort_order, id';
  return (await all(sql)).map(partnerRow);
}

export async function getPartner(id) {
  return partnerRow(await one('SELECT * FROM partners WHERE id = ?', [id]));
}

export async function createPartner(p) {
  const { m } = await one('SELECT COALESCE(MAX(sort_order), 0) AS m FROM partners');
  const { lastId } = await run(
    'INSERT INTO partners (name, logo, website, type, description, sort_order, active, sample) VALUES (?, ?, ?, ?, ?, ?, ?, 0)',
    [p.name, p.logo, p.website, p.type, p.description, Number(m) + 1, p.active ? 1 : 0],
  );
  return getPartner(lastId);
}

export async function updatePartner(id, p) {
  if (!(await getPartner(id))) return null;
  await run(
    `UPDATE partners SET name = ?, logo = ?, website = ?, type = ?, description = ?, active = ?, sample = 0, updated_at = ${NOW} WHERE id = ?`,
    [p.name, p.logo, p.website, p.type, p.description, p.active ? 1 : 0, id],
  );
  return getPartner(id);
}

/** Saves a new display order: ids in the order they should appear. */
export async function reorderPartners(ids) {
  await db.batch(ids.map((id, i) => ({ sql: 'UPDATE partners SET sort_order = ? WHERE id = ?', args: [i + 1, id] })), 'write');
  return listPartners();
}

export async function deletePartner(id) {
  return (await run('DELETE FROM partners WHERE id = ?', [id])).changes > 0;
}
