import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Icon from '../../components/Icon.jsx';
import ArticleBody from '../../components/ArticleBody.jsx';
import { api } from './adminApi.js';
import { coverChoices } from '../../content/insights.js';
import { articleCover } from '../../content/site.js';

const ease = [0.22, 1, 0.36, 1];
const today = () => new Date().toISOString().slice(0, 10);
const slugify = (t) => t.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
const readMinutes = (t) => Math.max(1, Math.ceil(String(t).trim().split(/\s+/).filter(Boolean).length / 200));
const fmt = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const blank = { title: '', slug: '', category: '', date: today(), status: 'draft', featured: false, excerpt: '', body: '', cover: '' };

export default function AdminInsights({ onAuth }) {
  const [items, setItems] = useState(null);
  const [categories, setCategories] = useState([]);
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState(null); // null = list view, {} = new, {id} = existing
  const [error, setError] = useState('');

  const load = () =>
    api('/insights')
      .then((d) => { setItems(d.items); setCategories(d.categories); setError(''); })
      .catch((e) => (e.status === 401 ? onAuth(e) : setError(e.message)));

  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const shown = useMemo(() => {
    if (!items) return [];
    const term = q.trim().toLowerCase();
    return items.filter((a) =>
      (filter === 'all' || a.status === filter) &&
      (!term || a.title.toLowerCase().includes(term) || a.category.toLowerCase().includes(term)));
  }, [items, filter, q]);

  const counts = useMemo(() => ({
    all: items?.length || 0,
    published: items?.filter((a) => a.status === 'published').length || 0,
    draft: items?.filter((a) => a.status === 'draft').length || 0,
  }), [items]);

  const openEditor = async (a) => {
    if (!a) return setEditing({ ...blank });
    try {
      setEditing(await api(`/insights/${a.id}`));
    } catch (e) {
      e.status === 401 ? onAuth(e) : setError(e.message);
    }
  };

  if (editing) {
    return (
      <Editor
        initial={editing}
        categories={categories}
        onAuth={onAuth}
        onClose={() => { setEditing(null); load(); }}
      />
    );
  }

  return (
    <main className="admin-main">
      <div className="admin-head">
        <div>
          <h1>Insights</h1>
          <p>Articles on the website's Insights page. Only published articles are visible to visitors.</p>
        </div>
        <button className="a-btn primary" onClick={() => openEditor(null)}><Icon name="plus" size={16} /> New article</button>
      </div>

      <div className="admin-toolbar">
        <div className="status-tabs" role="tablist">
          {[['all', 'All'], ['published', 'Published'], ['draft', 'Drafts']].map(([k, label]) => (
            <button key={k} role="tab" aria-selected={filter === k} className={filter === k ? 'on' : ''} onClick={() => setFilter(k)}>
              {label} <span className="tab-count">{counts[k]}</span>
            </button>
          ))}
        </div>
        <label className="search">
          <Icon name="search" size={16} />
          <input placeholder="Search titles or topics..." value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search articles" />
        </label>
      </div>

      {error && <p className="admin-error">{error}</p>}

      <div className="table-wrap">
        <table className="enq-table">
          <thead>
            <tr>
              <th>Article</th>
              <th className="hide-md">Topic</th>
              <th>Date</th>
              <th>Status</th>
              <th className="hide-md"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {items && shown.length === 0 && (
              <tr><td colSpan={5} className="empty">{items.length ? 'No articles match.' : 'No articles yet. Click "New article" to write the first one.'}</td></tr>
            )}
            {shown.map((a) => (
              <tr key={a.id} onClick={() => openEditor(a)} tabIndex={0} onKeyDown={(k) => k.key === 'Enter' && openEditor(a)}>
                <td>
                  <strong>{a.featured && <span className="featured-star" title="Featured">★</span>}{a.title}</strong>
                  <small>/insights/{a.slug} · {a.minutes} min read</small>
                </td>
                <td className="hide-md">{a.category}</td>
                <td className="nowrap">{fmt(a.date)}</td>
                <td><span className={`badge ${a.status === 'published' ? 's-won' : 's-not_a_fit'}`}>{a.status === 'published' ? 'Published' : 'Draft'}</span></td>
                <td className="hide-md nowrap" onClick={(e) => e.stopPropagation()}>
                  {a.status === 'published' && (
                    <a className="a-btn ghost" href={`/insights/${a.slug}`} target="_blank" rel="noreferrer">View</a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!items && !error && <div className="table-loading"><span className="spinner dark" /></div>}
      </div>
    </main>
  );
}

function Editor({ initial, categories, onAuth, onClose }) {
  const [form, setForm] = useState({ ...blank, ...initial });
  const [saved, setSaved] = useState({ ...blank, ...initial });
  const [slugEdited, setSlugEdited] = useState(Boolean(initial.id));
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(null); // 'delete' | 'discard'
  const [view, setView] = useState('write'); // small screens: write | preview
  const bodyRef = useRef(null);

  const fields = ['title', 'slug', 'category', 'date', 'status', 'featured', 'excerpt', 'body', 'cover'];
  const dirty = fields.some((k) => form[k] !== saved[k]);
  const isNew = !form.id;

  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => {
      const next = { ...f, [k]: v };
      if (k === 'title' && !slugEdited) next.slug = slugify(v);
      return next;
    });
    if (k === 'slug') setSlugEdited(true);
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  // Insert "## " or "- " at the start of the current line in the body.
  const insertPrefix = (prefix) => {
    const el = bodyRef.current;
    if (!el) return;
    const { selectionStart: pos, value } = el;
    const lineStart = value.lastIndexOf('\n', pos - 1) + 1;
    const next = value.slice(0, lineStart) + prefix + value.slice(lineStart);
    setForm((f) => ({ ...f, body: next }));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(pos + prefix.length, pos + prefix.length); });
  };

  const save = async (statusOverride) => {
    setBusy(true);
    setMessage('');
    const payload = { ...form, status: statusOverride || form.status };
    try {
      const out = isNew
        ? await api('/insights', { method: 'POST', body: JSON.stringify(payload) })
        : await api(`/insights/${form.id}`, { method: 'PUT', body: JSON.stringify(payload) });
      setForm(out);
      setSaved(out);
      setSlugEdited(true);
      setErrors({});
      setMessage(out.status === 'published' ? 'Saved and live on the website.' : 'Saved as a draft.');
    } catch (e) {
      if (e.status === 401) return onAuth(e);
      setMessage('');
      setErrors(e.fields || {});
      if (!e.fields) setMessage(e.message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    try {
      await api(`/insights/${form.id}`, { method: 'DELETE' });
      onClose();
    } catch (e) {
      e.status === 401 ? onAuth(e) : setMessage(e.message);
    }
  };

  const back = () => (dirty ? setConfirm('discard') : onClose());

  const err = (k) => errors[k] && <span className="a-field-error">{errors[k]}</span>;

  return (
    <main className="admin-main editor">
      <div className="editor-top">
        <button className="a-btn ghost" onClick={back}><Icon name="arrow" size={16} className="flip-x" /> All articles</button>
        <div className="editor-actions">
          {dirty ? <span className="unsaved">Unsaved changes</span> : message && <span className="saved-note">{message}</span>}
          {!isNew && form.status === 'published' && !dirty && (
            <a className="a-btn ghost" href={`/insights/${form.slug}`} target="_blank" rel="noreferrer">View on site</a>
          )}
          <button className="a-btn" onClick={() => save()} disabled={busy}>{busy ? 'Saving...' : 'Save'}</button>
          {form.status !== 'published' && (
            <button className="a-btn primary" onClick={() => save('published')} disabled={busy}>Publish</button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {confirm && (
          <motion.div className="confirm-bar" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease }}>
            {confirm === 'delete' ? (
              <>
                <span>Delete "{form.title || 'this article'}" permanently? This can't be undone.</span>
                <button className="a-btn danger" onClick={remove}>Yes, delete</button>
              </>
            ) : (
              <>
                <span>You have unsaved changes. Leave without saving?</span>
                <button className="a-btn danger" onClick={onClose}>Discard changes</button>
              </>
            )}
            <button className="a-btn ghost" onClick={() => setConfirm(null)}>Cancel</button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="editor-switch" role="tablist">
        <button className={view === 'write' ? 'on' : ''} onClick={() => setView('write')}>Write</button>
        <button className={view === 'preview' ? 'on' : ''} onClick={() => setView('preview')}>Preview</button>
      </div>

      <div className={`editor-grid show-${view}`}>
        <section className="editor-form">
          <h1>{isNew ? 'New article' : 'Edit article'}</h1>

          <label className="a-field">
            Title
            <input value={form.title} onChange={set('title')} placeholder="e.g. Five signs your business has outgrown its IT setup" />
            {err('title')}
          </label>

          <label className="a-field">
            Web address
            <span className="slug-input"><span>/insights/</span><input value={form.slug} onChange={set('slug')} placeholder="five-signs-outgrown-it" /></span>
            {err('slug')}
          </label>

          <div className="a-row3">
            <label className="a-field">
              Topic
              <select value={form.category} onChange={set('category')}>
                <option value="" disabled>Choose one</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              {err('category')}
            </label>
            <label className="a-field">
              Date
              <input type="date" value={form.date} onChange={set('date')} />
              {err('date')}
            </label>
            <label className="a-field">
              Status
              <select value={form.status} onChange={set('status')}>
                <option value="draft">Draft (hidden)</option>
                <option value="published">Published (live)</option>
              </select>
              {err('status')}
            </label>
          </div>

          <label className="a-check">
            <input type="checkbox" checked={form.featured} onChange={set('featured')} />
            <span>Feature this article at the top of the Insights page <small>(replaces the current featured article)</small></span>
          </label>

          <div className="a-field">
            <span className="body-label">Cover photo <small>Optional. Without one, the topic's photo is used.</small></span>
            <div className="cover-picks">
              <button type="button" className={`cover-pick none ${!form.cover ? 'on' : ''}`} onClick={() => setForm((f) => ({ ...f, cover: '' }))}>Topic photo</button>
              {coverChoices.map((src) => (
                <button type="button" key={src} className={`cover-pick ${form.cover === src ? 'on' : ''}`} onClick={() => setForm((f) => ({ ...f, cover: src }))} aria-label="Use this photo">
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
            <input value={form.cover || ''} onChange={set('cover')} placeholder="Or paste an image address, e.g. https://..." />
            {err('cover')}
          </div>

          <label className="a-field">
            Summary <small className="counter">{form.excerpt.length}/320</small>
            <textarea rows={3} maxLength={320} value={form.excerpt} onChange={set('excerpt')} placeholder="One or two sentences shown on the article card and at the top of the article." />
            {err('excerpt')}
          </label>

          <div className="a-field">
            <span className="body-label">
              Article text <small>{readMinutes(form.body)} min read</small>
            </span>
            <div className="format-bar">
              <button type="button" onClick={() => insertPrefix('## ')}>Subheading</button>
              <button type="button" onClick={() => insertPrefix('- ')}>Bullet point</button>
              <span className="format-help">Leave a blank line between paragraphs.</span>
            </div>
            <textarea
              ref={bodyRef}
              className="body-input"
              rows={18}
              value={form.body}
              onChange={set('body')}
              placeholder={'Start with a short opening paragraph.\n\n## A subheading\n\nAnother paragraph.\n\n- A bullet point\n- Another bullet point'}
            />
            {err('body')}
          </div>

          {!isNew && (
            <button className="a-btn ghost danger-text delete-article" onClick={() => setConfirm('delete')}>
              <Icon name="trash" size={16} /> Delete article
            </button>
          )}
        </section>

        <aside className="editor-preview" aria-label="Preview">
          <p className="preview-label">Preview</p>
          <div className="preview-card">
            <img className="preview-cover" src={articleCover(form)} alt="" />
            <div className="preview-hero">
              {form.category && <span className="preview-chip">{form.category}</span>}
              <h2>{form.title || 'Article title'}</h2>
              <p>Veylan Systems team · {form.date ? fmt(form.date) : ''} · {readMinutes(form.body)} min read</p>
            </div>
            <div className="article-body admin-article">
              {form.excerpt && <p className="article-lead">{form.excerpt}</p>}
              {form.body ? <ArticleBody text={form.body} animated={false} /> : <p className="preview-empty">Your article text will appear here.</p>}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
