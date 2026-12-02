// Minimal, dependency-free admin session: an HMAC-signed token in an httpOnly cookie.
import crypto from 'node:crypto';

const COOKIE = 'veylan_admin';
const TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

let secret = process.env.SESSION_SECRET;
if (!secret) {
  secret = crypto.randomBytes(32).toString('hex');
  console.warn('[auth] SESSION_SECRET not set. Using a random secret; admin sessions reset on restart.');
}

const sign = (payload) => crypto.createHmac('sha256', secret).update(payload).digest('base64url');

function sha(s) {
  return crypto.createHash('sha256').update(String(s)).digest();
}

export function checkCredentials(email, password) {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) return false;
  const emailOk = crypto.timingSafeEqual(sha(String(email).trim().toLowerCase()), sha(adminEmail.trim().toLowerCase()));
  const passOk = crypto.timingSafeEqual(sha(password), sha(adminPassword));
  return emailOk && passOk;
}

export function issueSession(res, email) {
  const body = Buffer.from(JSON.stringify({ sub: email, exp: Date.now() + TTL_MS })).toString('base64url');
  const token = `${body}.${sign(body)}`;
  res.cookie(COOKIE, token, {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    maxAge: TTL_MS,
    path: '/api/admin',
  });
}

export function clearSession(res) {
  res.clearCookie(COOKIE, { path: '/api/admin' });
}

export function readSession(req) {
  const token = req.cookies?.[COOKIE];
  if (!token || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  const expected = sign(body);
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const data = JSON.parse(Buffer.from(body, 'base64url').toString());
    if (data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

export function requireAdmin(req, res, next) {
  const session = readSession(req);
  if (!session) return res.status(401).json({ error: 'Please sign in.' });
  req.admin = session;
  next();
}
