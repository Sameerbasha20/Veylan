import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Icon from '../../components/Icon.jsx';
import AdminInsights from './AdminInsights.jsx';
import AdminPartners from './AdminPartners.jsx';
import { api } from './adminApi.js';
import '../../styles/admin.css';

const STATUS_LABEL = {
  new: 'New',
  contacted: 'Contacted',
  call_booked: 'Call booked',
  won: 'Won',
  not_a_fit: 'Not a fit',
};
const ease = [0.22, 1, 0.36, 1];


export default function AdminApp() {
  const [me, setMe] = useState(undefined); // undefined = checking, null = signed out

  useEffect(() => {
    document.title = 'Veylan admin';
    api('/me').then((d) => setMe(d.email)).catch(() => setMe(null));
  }, []);

  if (me === undefined) return <div className="admin-loading"><span className="spinner dark" /></div>;
  if (!me) return <Login onDone={setMe} />;
  return <Dashboard email={me} onSignOut={() => setMe(null)} />;
}

function Login({ onDone }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const d = await api('/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      onDone(d.email);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="admin-login">
      <motion.form className="login-card" onSubmit={submit} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
        <img src="/brand/logo-navy.png" alt="Veylan Systems" width="140" height="69" />
        <h1>Veylan admin</h1>
        <label>
          Email
          <input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {error && <p className="admin-error" role="alert">{error}</p>}
        <button className="a-btn primary" disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</button>
        <a href="/" className="back-link">← Back to website</a>
      </motion.form>
    </div>
  );
}

function Dashboard({ email, onSignOut }) {
  const [tab, setTab] = useState('enquiries');
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState(null);
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');

  const handleAuth = useCallback((err) => {
    if (err.status === 401) onSignOut();
    else setError(err.message);
  }, [onSignOut]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (status) params.set('status', status);
      if (q.trim()) params.set('q', q.trim());
      const [list, st] = await Promise.all([api(`/enquiries?${params}`), api('/stats')]);
      setItems(list.items);
      setStats(st);
      setError('');
    } catch (err) {
      handleAuth(err);
    } finally {
      setLoading(false);
    }
  }, [status, q, handleAuth]);

  useEffect(() => {
    const t = setTimeout(load, q ? 250 : 0);
    return () => clearTimeout(t);
  }, [load, q]);

  const signOut = async () => {
    await api('/logout', { method: 'POST' }).catch(() => {});
    onSignOut();
  };

  const onUpdated = (e) => {
    setItems((list) => list.map((x) => (x.id === e.id ? e : x)));
    setSelected(e);
    api('/stats').then(setStats).catch(() => {});
  };
  const onDeleted = (id) => {
    setItems((list) => list.filter((x) => x.id !== id));
    setSelected(null);
    api('/stats').then(setStats).catch(() => {});
  };

  const statCards = useMemo(() => {
    if (!stats) return [];
    return [
      ['Total enquiries', stats.total],
      ['Last 7 days', stats.last7],
      ['New', stats.byStatus.new],
      ['Call booked', stats.byStatus.call_booked],
      ['Won', stats.byStatus.won],
    ];
  }, [stats]);

  return (
    <div className="admin">
      <header className="admin-top">
        <div className="admin-brand">
          <img src="/brand/mark-navy.png" alt="" width="40" height="19" />
          <span>Veylan admin</span>
        </div>
        <nav className="admin-tabs" aria-label="Admin sections">
          <button className={tab === 'enquiries' ? 'on' : ''} onClick={() => setTab('enquiries')}><Icon name="mail" size={16} /> Enquiries</button>
          <button className={tab === 'insights' ? 'on' : ''} onClick={() => setTab('insights')}><Icon name="spark" size={16} /> Insights</button>
          <button className={tab === 'partners' ? 'on' : ''} onClick={() => setTab('partners')}><Icon name="briefcase" size={16} /> Partners</button>
        </nav>
        <div className="admin-user">
          <span className="hide-sm">{email}</span>
          <a className="a-btn ghost" href="/" target="_blank" rel="noreferrer">View site</a>
          <button className="a-btn ghost" onClick={signOut}><Icon name="logout" size={16} /> Sign out</button>
        </div>
      </header>

      {tab === 'insights' ? <AdminInsights onAuth={handleAuth} /> : tab === 'partners' ? <AdminPartners onAuth={handleAuth} /> : (
      <>
      <main className="admin-main">
        <div className="admin-head">
          <div>
            <h1>Enquiries</h1>
            <p>Requests from the website's contact form.</p>
          </div>
          <a className="a-btn" href="/api/admin/enquiries.csv"><Icon name="download" size={16} /> Export CSV</a>
        </div>

        <div className="stat-row">
          {statCards.map(([label, n], i) => (
            <motion.div key={label} className="stat" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <span>{label}</span>
              <strong>{n}</strong>
            </motion.div>
          ))}
        </div>

        <div className="admin-toolbar">
          <div className="status-tabs" role="tablist">
            {[['', 'All'], ...Object.entries(STATUS_LABEL)].map(([key, label]) => (
              <button key={key || 'all'} role="tab" aria-selected={status === key} className={status === key ? 'on' : ''} onClick={() => setStatus(key)}>
                {label}
              </button>
            ))}
          </div>
          <label className="search">
            <Icon name="search" size={16} />
            <input placeholder="Search name, email, company..." value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search enquiries" />
          </label>
        </div>

        {error && <p className="admin-error">{error}</p>}

        <div className="table-wrap">
          <table className="enq-table">
            <thead>
              <tr>
                <th>Received</th>
                <th>Name</th>
                <th>Company</th>
                <th className="hide-md">Team size</th>
                <th className="hide-md">Interested in</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {!loading && items.length === 0 && (
                <tr><td colSpan={6} className="empty">No requests here yet. New form submissions will show up here.</td></tr>
              )}
              {items.map((e) => (
                <tr key={e.id} onClick={() => setSelected(e)} className={selected?.id === e.id ? 'sel' : ''} tabIndex={0} onKeyDown={(k) => k.key === 'Enter' && setSelected(e)}>
                  <td className="nowrap">{fmtDate(e.created_at)}</td>
                  <td><strong>{e.name}</strong><small>{e.email}</small></td>
                  <td>{e.company}</td>
                  <td className="hide-md">{e.team_size}</td>
                  <td className="hide-md">{e.interests.join(', ') || '-'}</td>
                  <td><span className={`badge s-${e.status}`}>{STATUS_LABEL[e.status]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {loading && <div className="table-loading"><span className="spinner dark" /></div>}
        </div>
      </main>

      <AnimatePresence>
        {selected && <Drawer key={selected.id} enquiry={selected} onClose={() => setSelected(null)} onUpdated={onUpdated} onDeleted={onDeleted} onAuth={handleAuth} />}
      </AnimatePresence>
      </>
      )}
    </div>
  );
}

function Drawer({ enquiry, onClose, onUpdated, onDeleted, onAuth }) {
  const [notes, setNotes] = useState(enquiry.notes || '');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const patch = async (body) => {
    setSaving(true);
    try {
      const e = await api(`/enquiries/${enquiry.id}`, { method: 'PATCH', body: JSON.stringify(body) });
      onUpdated(e);
      setSaved(true);
      setTimeout(() => setSaved(false), 1600);
    } catch (err) {
      onAuth(err);
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    try {
      await api(`/enquiries/${enquiry.id}`, { method: 'DELETE' });
      onDeleted(enquiry.id);
    } catch (err) {
      onAuth(err);
    }
  };

  return (
    <>
      <motion.div className="drawer-scrim" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.aside
        className="drawer"
        role="dialog"
        aria-label={`Enquiry from ${enquiry.name}`}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.35, ease }}
      >
        <div className="drawer-head">
          <div>
            <h2>{enquiry.name}</h2>
            <p>{enquiry.company} · {enquiry.team_size} people</p>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
        </div>

        <dl className="detail">
          <dt>Email</dt><dd><a href={`mailto:${enquiry.email}`}>{enquiry.email}</a></dd>
          <dt>Phone</dt><dd>{enquiry.phone ? <a href={`tel:${enquiry.phone}`}>{enquiry.phone}</a> : '-'}</dd>
          <dt>Interested in</dt><dd>{enquiry.interests.join(', ') || '-'}</dd>
          <dt>Received</dt><dd>{fmtDate(enquiry.created_at, true)}</dd>
          <dt>From page</dt><dd>{enquiry.source || '-'}</dd>
        </dl>

        <div className="message-box">
          <p className="mini">Message</p>
          <p>{enquiry.message || <em>No message.</em>}</p>
        </div>

        <label className="a-field">
          Status
          <select value={enquiry.status} onChange={(e) => patch({ status: e.target.value })} disabled={saving}>
            {Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>

        <label className="a-field">
          Internal notes
          <textarea rows={5} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Call notes, next steps..." />
        </label>

        <div className="drawer-actions">
          <button className="a-btn primary" onClick={() => patch({ notes })} disabled={saving || notes === (enquiry.notes || '')}>
            {saving ? 'Saving...' : saved ? 'Saved' : 'Save notes'}
          </button>
          <a className="a-btn" href={`mailto:${enquiry.email}?subject=${encodeURIComponent('Your enquiry with Veylan Systems')}`}>
            <Icon name="mail" size={16} /> Reply
          </a>
          {confirmDelete ? (
            <span className="confirm-del">
              Delete permanently?
              <button className="a-btn danger" onClick={remove}>Yes, delete</button>
              <button className="a-btn ghost" onClick={() => setConfirmDelete(false)}>Cancel</button>
            </span>
          ) : (
            <button className="a-btn ghost danger-text" onClick={() => setConfirmDelete(true)}><Icon name="trash" size={16} /> Delete</button>
          )}
        </div>
      </motion.aside>
    </>
  );
}

function fmtDate(iso, long = false) {
  const d = new Date(iso);
  return d.toLocaleString('en-US', long
    ? { dateStyle: 'medium', timeStyle: 'short' }
    : { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}
