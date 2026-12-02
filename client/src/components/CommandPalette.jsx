import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { services, industries, company } from '../content/site.js';
import { fetchArticles } from '../content/insights.js';
import Icon from './Icon.jsx';

const ease = [0.22, 1, 0.36, 1];

const pages = [
  { label: 'Home', to: '/', icon: 'spark', group: 'Pages' },
  { label: 'All services', to: '/services', icon: 'server', group: 'Pages' },
  { label: 'Industries', to: '/industries', icon: 'briefcase', group: 'Pages' },
  { label: 'Pricing', to: '/pricing', icon: 'compass', group: 'Pages' },
  { label: 'Insights', to: '/insights', icon: 'spark', group: 'Pages' },
  { label: 'About Veylan Systems', to: '/about', icon: 'monitor', group: 'Pages' },
  { label: 'FAQ', to: '/faq', icon: 'search', group: 'Pages' },
  { label: 'Talk to an expert', to: '/contact', icon: 'arrow', group: 'Actions', hint: 'Contact form' },
  { label: 'Client support', to: '/support', icon: 'headset', group: 'Actions', hint: 'Existing clients' },
  { label: `Call ${company.supportPhone}`, href: `tel:${company.supportPhone.replace(/[^+\d]/g, '')}`, icon: 'phone', group: 'Actions', hint: '24/7 critical support' },
];

/** Search everything on the site: pages, services, industries and articles. Opens with Ctrl/Cmd + K. */
export default function CommandPalette({ open, onClose }) {
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const [articles, setArticles] = useState([]);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    setQ('');
    setActive(0);
    requestAnimationFrame(() => inputRef.current?.focus());
    if (!articles.length) fetchArticles().then(setArticles).catch(() => {});
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const items = useMemo(() => {
    const all = [
      ...pages,
      ...services.map((s) => ({ label: s.title, to: `/services/${s.slug}`, icon: s.icon, group: 'Services', hint: s.menu })),
      ...industries.map((i) => ({ label: i.title, to: '/industries', icon: i.icon, group: 'Industries', hint: i.short })),
      ...articles.map((a) => ({ label: a.title, to: `/insights/${a.slug}`, icon: 'spark', group: 'Insights', hint: a.category })),
    ];
    const term = q.trim().toLowerCase();
    if (!term) return all.filter((x) => x.group !== 'Insights' && x.group !== 'Industries').slice(0, 14);
    const words = term.split(/\s+/);
    return all
      .map((x) => {
        const hay = `${x.label} ${x.hint || ''} ${x.group}`.toLowerCase();
        if (!words.every((w) => hay.includes(w))) return null;
        const score = (x.label.toLowerCase().startsWith(term) ? 3 : 0) + (x.label.toLowerCase().includes(term) ? 2 : 0);
        return { ...x, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);
  }, [q, articles]);

  useEffect(() => setActive(0), [q]);

  const go = (item) => {
    onClose();
    if (item.href) window.location.href = item.href;
    else navigate(item.to);
  };

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(items.length - 1, a + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === 'Enter' && items[active]) { e.preventDefault(); go(items[active]); }
    else if (e.key === 'Escape') onClose();
  };

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  let lastGroup = '';

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="cmdk-scrim" onMouseDown={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
          <motion.div
            className="cmdk"
            role="dialog"
            aria-label="Search the site"
            onMouseDown={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98, transition: { duration: 0.15 } }}
            transition={{ duration: 0.28, ease }}
          >
            <div className="cmdk-input">
              <Icon name="search" size={20} />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onKey}
                placeholder="Search services, industries, articles..."
                aria-label="Search"
                role="combobox"
                aria-expanded="true"
                aria-controls="cmdk-list"
                aria-activedescendant={items[active] ? `cmdk-${active}` : undefined}
              />
              <kbd>Esc</kbd>
            </div>
            <ul className="cmdk-list" id="cmdk-list" role="listbox" ref={listRef}>
              {items.length === 0 && <li className="cmdk-empty">No results for "{q}". Try "security", "Microsoft 365" or "pricing".</li>}
              {items.map((item, i) => {
                const header = item.group !== lastGroup ? item.group : null;
                lastGroup = item.group;
                return (
                  <li key={`${item.group}-${item.label}`} role="presentation">
                    {header && <p className="cmdk-group">{header}</p>}
                    <button
                      type="button"
                      id={`cmdk-${i}`}
                      data-index={i}
                      role="option"
                      aria-selected={i === active}
                      className={`cmdk-item ${i === active ? 'on' : ''}`}
                      onMouseMove={() => setActive(i)}
                      onClick={() => go(item)}
                    >
                      <span className="cmdk-icon"><Icon name={item.icon} size={17} /></span>
                      <span className="cmdk-text">
                        <strong>{item.label}</strong>
                        {item.hint && <small>{item.hint}</small>}
                      </span>
                      <Icon name="arrow" size={15} className="cmdk-go" />
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="cmdk-foot">
              <span><kbd>↑</kbd><kbd>↓</kbd> to move</span>
              <span><kbd>Enter</kbd> to open</span>
              <span><kbd>Esc</kbd> to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
