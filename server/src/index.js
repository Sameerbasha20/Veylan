import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  initDb, createEnquiry, listEnquiries, getEnquiry, updateEnquiry, deleteEnquiry, stats, STATUSES,
  ARTICLE_CATEGORIES, ARTICLE_STATUSES, listArticles, getArticle, getPublishedArticleBySlug,
  slugTaken, createArticle, updateArticle, deleteArticle,
  PARTNER_TYPES, listPartners, getPartner, createPartner, updatePartner, reorderPartners, deletePartner,
} from './db.js';
import { checkCredentials, issueSession, clearSession, readSession, requireAdmin } from './auth.js';
import { sendEnquiryEmails } from './mail.js';

const app = express();
const PORT = Number(process.env.PORT || 4000);
const here = dirname(fileURLToPath(import.meta.url));
const clientDist = resolve(here, '../../client/dist');

// Number of proxies in front of the app: 1 locally or on Render alone, 2 behind Vercel + Render.
app.set('trust proxy', Number(process.env.TRUST_PROXY || 1));
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'https:'],
        scriptSrc: ["'self'"],
        connectSrc: ["'self'"],
      },
    },
  }),
);
// Partner logos can be uploaded as images, so that route accepts larger bodies.
app.use('/api/admin/partners', express.json({ limit: '600kb' }));
app.use(express.json({ limit: '50kb' }));
app.use(cookieParser());

// ---------- Public API ----------

const SERVICES = ['Network configuration and monitoring', 'Cybersecurity', 'Cloud migration', 'AWS, Azure or GCP', 'Software services', 'IT strategy and planning', 'Technology consulting', 'IT project management', 'IT compliance', 'Microsoft 365 support', 'Help desk support', 'Not sure yet'];
const TEAM_SIZES = ['1 to 9', '10 to 50', '51 to 200', '201 to 500', '500+'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{7,20}$/;

function validateEnquiry(body = {}) {
  const errors = {};
  const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const data = {
    name: str(body.name, 120),
    email: str(body.email, 200).toLowerCase(),
    phone: str(body.phone, 30),
    company: str(body.company, 160),
    teamSize: str(body.teamSize, 20),
    interests: Array.isArray(body.interests) ? body.interests.filter((i) => SERVICES.includes(i)) : [],
    message: str(body.message, 4000),
    source: str(body.source, 200),
  };
  if (!data.name) errors.name = 'Please tell us your name.';
  if (!EMAIL_RE.test(data.email)) errors.email = 'Please enter a valid email address.';
  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = "That doesn't look like a valid phone number.";
  if (!data.company) errors.company = 'Please add your company name.';
  if (!TEAM_SIZES.includes(data.teamSize)) errors.teamSize = 'Please choose a team size.';
  if (body.consent !== true) errors.consent = 'Please tick the box so we can reply.';
  return { data, errors };
}

const enquiryLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: true, legacyHeaders: false,
  message: { error: 'Too many requests. Please try again in a few minutes, or email hello@veylan.com.' } });

app.post('/api/enquiries', enquiryLimiter, async (req, res) => {
  // Honeypot: real people never fill the hidden "website" field.
  if (req.body?.website) return res.status(201).json({ ok: true });
  const { data, errors } = validateEnquiry(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Please check the highlighted fields.', fields: errors });
  try {
    const enquiry = await createEnquiry(data);
    sendEnquiryEmails(enquiry).catch(() => {});
    res.status(201).json({ ok: true, id: enquiry.id });
  } catch (err) {
    console.error('[enquiries] save failed', err);
    res.status(500).json({ error: 'Something went wrong on our side. Please try again, or email us at hello@veylan.com.' });
  }
});

app.get('/api/health', (_req, res) => res.json({ ok: true }));

// ---------- Admin API ----------

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false,
  message: { error: 'Too many sign-in attempts. Please wait 15 minutes.' } });

app.post('/api/admin/login', loginLimiter, (req, res) => {
  const { email = '', password = '' } = req.body || {};
  if (!checkCredentials(email, password)) return res.status(401).json({ error: 'That email and password combination is not right.' });
  issueSession(res, String(email).trim().toLowerCase());
  res.json({ ok: true, email: String(email).trim().toLowerCase() });
});

app.post('/api/admin/logout', (_req, res) => {
  clearSession(res);
  res.json({ ok: true });
});

app.get('/api/admin/me', (req, res) => {
  const s = readSession(req);
  if (!s) return res.status(401).json({ error: 'Not signed in.' });
  res.json({ email: s.sub });
});

app.get('/api/admin/stats', requireAdmin, async (_req, res) => res.json(await stats()));

app.get('/api/admin/enquiries', requireAdmin, async (req, res) => {
  res.json({ items: await listEnquiries({ status: req.query.status, q: String(req.query.q || '').slice(0, 100) }), statuses: STATUSES });
});

const csvCell = (v) => {
  let s = Array.isArray(v) ? v.join('; ') : String(v ?? '');
  if (/^[=+\-@]/.test(s)) s = "'" + s; // avoid spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
};

app.get('/api/admin/enquiries.csv', requireAdmin, async (_req, res) => {
  const cols = ['id', 'created_at', 'status', 'name', 'email', 'phone', 'company', 'team_size', 'interests', 'message', 'notes', 'source'];
  const rows = (await listEnquiries()).map((e) => cols.map((c) => csvCell(e[c])).join(','));
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="veylan-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`);
  res.send([cols.join(','), ...rows].join('\n'));
});

app.get('/api/admin/enquiries/:id', requireAdmin, async (req, res) => {
  const e = await getEnquiry(Number(req.params.id));
  if (!e) return res.status(404).json({ error: 'Not found.' });
  res.json(e);
});

app.patch('/api/admin/enquiries/:id', requireAdmin, async (req, res) => {
  const { status, notes } = req.body || {};
  if (status && !STATUSES.includes(status)) return res.status(400).json({ error: 'Unknown status.' });
  const e = await updateEnquiry(Number(req.params.id), { status, notes });
  if (!e) return res.status(404).json({ error: 'Not found.' });
  res.json(e);
});

app.delete('/api/admin/enquiries/:id', requireAdmin, async (req, res) => {
  if (!(await deleteEnquiry(Number(req.params.id)))) return res.status(404).json({ error: 'Not found.' });
  res.json({ ok: true });
});

// ---------- Insights ----------

app.get('/api/insights', async (_req, res) => {
  res.json({ items: await listArticles({ publishedOnly: true }), categories: ARTICLE_CATEGORIES });
});

app.get('/api/insights/:slug', async (req, res) => {
  const a = await getPublishedArticleBySlug(String(req.params.slug));
  if (!a) return res.status(404).json({ error: 'Article not found.' });
  res.json(a);
});

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

async function validateArticle(body = {}, id = 0) {
  const errors = {};
  const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const a = {
    title: str(body.title, 160),
    slug: str(body.slug, 120).toLowerCase(),
    category: str(body.category, 40),
    excerpt: str(body.excerpt, 320),
    body: typeof body.body === 'string' ? body.body.replace(/\r\n/g, '\n').trim().slice(0, 60000) : '',
    date: str(body.date, 10),
    featured: body.featured === true,
    status: str(body.status, 20) || 'draft',
    cover: str(body.cover, 500),
  };
  if (!a.title) errors.title = 'Add a title.';
  if (!SLUG_RE.test(a.slug)) errors.slug = 'Use lowercase letters, numbers and hyphens only.';
  else if (await slugTaken(a.slug, id)) errors.slug = 'Another article already uses this web address.';
  if (!ARTICLE_CATEGORIES.includes(a.category)) errors.category = 'Choose a category.';
  if (!a.excerpt) errors.excerpt = 'Add a short summary.';
  if (!a.body) errors.body = 'The article needs some text.';
  if (!DATE_RE.test(a.date) || Number.isNaN(Date.parse(a.date))) errors.date = 'Choose a valid date.';
  if (!ARTICLE_STATUSES.includes(a.status)) errors.status = 'Choose draft or published.';
  if (a.cover && !/^(https:\/\/|\/)[^\s"'<>]+$/.test(a.cover)) errors.cover = 'Use an image address starting with https:// or /, or leave it empty.';
  return { a, errors };
}

app.get('/api/admin/insights', requireAdmin, async (_req, res) => {
  res.json({ items: await listArticles(), categories: ARTICLE_CATEGORIES, statuses: ARTICLE_STATUSES });
});

app.get('/api/admin/insights/:id', requireAdmin, async (req, res) => {
  const a = await getArticle(Number(req.params.id));
  if (!a) return res.status(404).json({ error: 'Not found.' });
  res.json(a);
});

app.post('/api/admin/insights', requireAdmin, async (req, res) => {
  const { a, errors } = await validateArticle(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Please check the highlighted fields.', fields: errors });
  res.status(201).json(await createArticle(a));
});

app.put('/api/admin/insights/:id', requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  if (!(await getArticle(id))) return res.status(404).json({ error: 'Not found.' });
  const { a, errors } = await validateArticle(req.body, id);
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Please check the highlighted fields.', fields: errors });
  res.json(await updateArticle(id, a));
});

app.delete('/api/admin/insights/:id', requireAdmin, async (req, res) => {
  if (!(await deleteArticle(Number(req.params.id)))) return res.status(404).json({ error: 'Not found.' });
  res.json({ ok: true });
});

// ---------- Partners and sponsors ----------

app.get('/api/partners', async (_req, res) => {
  res.json({ items: await listPartners({ activeOnly: true }) });
});

const LOGO_RE = /^(\/media\/[\w./-]+\.(svg|png|jpe?g|webp)|https:\/\/\S+|data:image\/(png|jpeg|webp|svg\+xml);base64,[A-Za-z0-9+/=]+)$/;
const URL_RE = /^https?:\/\/\S+$/;

function validatePartner(body = {}) {
  const errors = {};
  const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const p = {
    name: str(body.name, 80),
    logo: typeof body.logo === 'string' ? body.logo.trim() : '',
    website: str(body.website, 300),
    type: str(body.type, 40),
    description: str(body.description, 200),
    active: body.active !== false,
  };
  if (!p.name) errors.name = 'Add the partner name.';
  if (!p.logo) errors.logo = 'Upload a logo or paste an image link.';
  else if (p.logo.length > 550000) errors.logo = 'That image is too large. Use a logo under 400 KB.';
  else if (!LOGO_RE.test(p.logo)) errors.logo = 'Use a PNG, JPG, WebP or SVG image, or an https:// image link.';
  if (p.website && !URL_RE.test(p.website)) errors.website = 'Use a full link starting with https://';
  if (!PARTNER_TYPES.includes(p.type)) errors.type = 'Choose a type.';
  return { p, errors };
}

app.get('/api/admin/partners', requireAdmin, async (_req, res) => {
  res.json({ items: await listPartners(), types: PARTNER_TYPES });
});

app.post('/api/admin/partners', requireAdmin, async (req, res) => {
  const { p, errors } = validatePartner(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Please check the highlighted fields.', fields: errors });
  res.status(201).json(await createPartner(p));
});

app.put('/api/admin/partners/order', requireAdmin, async (req, res) => {
  const ids = Array.isArray(req.body?.ids) ? req.body.ids.map(Number).filter(Number.isInteger) : [];
  if (!ids.length) return res.status(400).json({ error: 'No order given.' });
  res.json({ items: await reorderPartners(ids) });
});

app.put('/api/admin/partners/:id', requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  if (!(await getPartner(id))) return res.status(404).json({ error: 'Not found.' });
  const { p, errors } = validatePartner(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Please check the highlighted fields.', fields: errors });
  res.json(await updatePartner(id, p));
});

app.delete('/api/admin/partners/:id', requireAdmin, async (req, res) => {
  if (!(await deletePartner(Number(req.params.id)))) return res.status(404).json({ error: 'Not found.' });
  res.json({ ok: true });
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found.' }));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error('[api] error', err);
  res.status(500).json({ error: 'Something went wrong on our side. Please try again.' });
});

// ---------- Static client (production) ----------

if (existsSync(clientDist)) {
  app.use(express.static(clientDist, { maxAge: '1h', index: false }));
  app.get(/.*/, (_req, res) => res.sendFile(resolve(clientDist, 'index.html')));
}

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`[api] Veylan server on http://localhost:${PORT}`);
      if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) console.warn('[api] ADMIN_EMAIL / ADMIN_PASSWORD not set: admin sign-in is disabled.');
    });
  })
  .catch((err) => {
    console.error('[db] Could not connect to the database:', err.message);
    process.exit(1);
  });
