import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Icon from '../../components/Icon.jsx';
import { api } from './adminApi.js';

const ease = [0.22, 1, 0.36, 1];
const MAX_BYTES = 400 * 1024;
const blank = { name: '', type: 'Technology partner', website: '', description: '', logo: '', active: true };

export default function AdminPartners({ onAuth }) {
  const [items, setItems] = useState(null);
  const [types, setTypes] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [savingOrder, setSavingOrder] = useState(false);

  const fail = (e) => (e.status === 401 ? onAuth(e) : setError(e.message));
  const load = () => api('/partners').then((d) => { setItems(d.items); setTypes(d.types); setError(''); }).catch(fail);
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const move = async (index, dir) => {
    const next = [...items];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
    setSavingOrder(true);
    try {
      const d = await api('/partners/order', { method: 'PUT', body: JSON.stringify({ ids: next.map((p) => p.id) }) });
      setItems(d.items);
    } catch (e) { fail(e); } finally { setSavingOrder(false); }
  };

  const toggle = async (p) => {
    try {
      const out = await api(`/partners/${p.id}`, { method: 'PUT', body: JSON.stringify({ ...p, active: !p.active }) });
      setItems((list) => list.map((x) => (x.id === out.id ? out : x)));
    } catch (e) { fail(e); }
  };

  const activeCount = items?.filter((p) => p.active).length || 0;

  return (
    <main className="admin-main">
      <div className="admin-head">
        <div>
          <h1>Partners and sponsors</h1>
          <p>Logos shown on the home and About pages. Use the arrows to set the order; hidden partners are kept but not shown.</p>
        </div>
        <button className="a-btn primary" onClick={() => setEditing({ ...blank })}><Icon name="plus" size={16} /> Add partner</button>
      </div>

      <div className="partner-summary">
        <span><strong>{items?.length ?? '-'}</strong> partners</span>
        <span><strong>{activeCount}</strong> shown on the website</span>
        {savingOrder && <span className="saving">Saving order...</span>}
      </div>

      {error && <p className="admin-error">{error}</p>}
      {!items && !error && <div className="admin-loading-inline"><span className="spinner dark" /></div>}
      {items && items.length === 0 && <p className="empty-card">No partners yet. Click "Add partner" to add the first logo.</p>}

      <div className="partner-grid">
        <AnimatePresence initial={false}>
          {items?.map((p, i) => (
            <motion.article key={p.id} layout className={`partner-card ${p.active ? '' : 'is-hidden'}`}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3, ease }}>
              <div className="partner-logo"><img src={p.logo} alt={`${p.name} logo`} /></div>
              <div className="partner-info">
                <strong>{p.name}</strong>
                <span>{p.type}{p.sample ? ' · sample' : ''}</span>
              </div>
              <div className="partner-actions">
                <button className="icon-btn sm" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${p.name} earlier`}><Icon name="chevron" size={16} className="rot-180" /></button>
                <button className="icon-btn sm" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label={`Move ${p.name} later`}><Icon name="chevron" size={16} /></button>
                <label className="switch" title={p.active ? 'Shown on website' : 'Hidden'}>
                  <input type="checkbox" checked={p.active} onChange={() => toggle(p)} />
                  <span />
                </label>
                <button className="a-btn ghost sm" onClick={() => setEditing(p)}>Edit</button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {editing && (
          <PartnerEditor
            key={editing.id || 'new'}
            initial={editing}
            types={types}
            onClose={() => setEditing(null)}
            onSaved={() => { setEditing(null); load(); }}
            onAuth={onAuth}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

function PartnerEditor({ initial, types, onClose, onSaved, onAuth }) {
  const [form, setForm] = useState({ ...blank, ...initial });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const fileRef = useRef(null);
  const isNew = !form.id;

  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type)) return setErrors((er) => ({ ...er, logo: 'Use a PNG, JPG, WebP or SVG file.' }));
    if (file.size > MAX_BYTES) return setErrors((er) => ({ ...er, logo: 'That file is over 400 KB. Use a smaller logo.' }));
    const reader = new FileReader();
    reader.onload = () => { setForm((f) => ({ ...f, logo: String(reader.result) })); setErrors((er) => ({ ...er, logo: undefined })); };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const save = async () => {
    setBusy(true);
    setMessage('');
    try {
      if (isNew) await api('/partners', { method: 'POST', body: JSON.stringify(form) });
      else await api(`/partners/${form.id}`, { method: 'PUT', body: JSON.stringify(form) });
      onSaved();
    } catch (e) {
      if (e.status === 401) return onAuth(e);
      setErrors(e.fields || {});
      if (!e.fields) setMessage(e.message);
    } finally { setBusy(false); }
  };

  const remove = async () => {
    try { await api(`/partners/${form.id}`, { method: 'DELETE' }); onSaved(); } catch (e) { e.status === 401 ? onAuth(e) : setMessage(e.message); }
  };

  const err = (k) => errors[k] && <span className="a-field-error">{errors[k]}</span>;
  const isUpload = form.logo.startsWith('data:');

  return (
    <>
      <motion.div className="drawer-scrim" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.aside className="drawer partner-drawer" role="dialog" aria-label={isNew ? 'Add partner' : `Edit ${form.name}`}
        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.35, ease }}>
        <div className="drawer-head">
          <div><h2>{isNew ? 'Add partner' : 'Edit partner'}</h2><p>Only add partners the company has a confirmed relationship with.</p></div>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
        </div>

        <div className="logo-preview-row">
          <div className="logo-preview light">{form.logo ? <img src={form.logo} alt="Logo preview on light background" /> : <span>Logo preview</span>}</div>
          <div className="logo-preview dark">{form.logo ? <img src={form.logo} alt="Logo preview on dark background" /> : <span>On dark</span>}</div>
        </div>

        <div className="a-field">
          Logo
          <div className="logo-inputs">
            <button type="button" className="a-btn" onClick={() => fileRef.current?.click()}><Icon name="download" size={16} className="rot-180" /> Upload image</button>
            <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden onChange={onFile} />
            <span className="or">or</span>
            <input value={isUpload ? '(uploaded image)' : form.logo} onChange={set('logo')} onFocus={(e) => isUpload && e.target.select()} placeholder="https://... or /media/partners/logo.svg" />
          </div>
          <small>PNG, JPG, WebP or SVG, up to 400 KB. A wide logo on a transparent background works best.</small>
          {err('logo')}
        </div>

        <label className="a-field">Name<input value={form.name} onChange={set('name')} placeholder="e.g. Northwind Cloud" />{err('name')}</label>

        <div className="a-row2">
          <label className="a-field">
            Type
            <select value={form.type} onChange={set('type')}>{types.map((t) => <option key={t} value={t}>{t}</option>)}</select>
            {err('type')}
          </label>
          <label className="a-field">Website (optional)<input value={form.website} onChange={set('website')} placeholder="https://" />{err('website')}</label>
        </div>

        <label className="a-field">Short description (optional)<textarea rows={2} maxLength={200} value={form.description} onChange={set('description')} placeholder="e.g. Microsoft Solutions Partner for Modern Work" /></label>

        <label className="a-check"><input type="checkbox" checked={form.active} onChange={set('active')} /><span>Show on the website</span></label>

        {message && <p className="admin-error">{message}</p>}

        <div className="drawer-actions">
          <button className="a-btn primary" onClick={save} disabled={busy}>{busy ? 'Saving...' : isNew ? 'Add partner' : 'Save changes'}</button>
          <button className="a-btn ghost" onClick={onClose}>Cancel</button>
          {!isNew && (confirmDelete ? (
            <span className="confirm-del">Delete permanently? <button className="a-btn danger" onClick={remove}>Yes, delete</button></span>
          ) : (
            <button className="a-btn ghost danger-text" onClick={() => setConfirmDelete(true)}><Icon name="trash" size={16} /> Delete</button>
          ))}
        </div>
      </motion.aside>
    </>
  );
}
