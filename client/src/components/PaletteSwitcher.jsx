import { useEffect, useState } from 'react';

/**
 * Colour preview for the client. Hidden for normal visitors.
 * Open any page with ?palette=harbor (or any id in PALETTES below) to turn it on;
 * the choice sticks while browsing. ?palette=off, or the x button, ends the preview.
 */
export const PALETTES = [
  { id: 'original', name: 'Veylan navy', note: 'Navy + muted blue', swatch: ['#101a2e', '#2b5797', '#c4d5ec'] },
  { id: 'harbor', name: 'Harbor', note: 'Ink navy + brass', swatch: ['#0c1624', '#9a6820', '#dcc08f'] },
  { id: 'evergreen', name: 'Evergreen', note: 'Forest + sage', swatch: ['#081c16', '#1f7a5c', '#b8dccb'] },
  { id: 'graphite', name: 'Graphite', note: 'Charcoal + signal orange', swatch: ['#121417', '#c4461a', '#e8b590'] },
  { id: 'tidewater', name: 'Tidewater', note: 'Slate + teal', swatch: ['#0d1d24', '#0f7c80', '#a9d6d2'] },
  { id: 'oxford', name: 'Oxford', note: 'Navy + burgundy', swatch: ['#0f192d', '#9b2f3e', '#dfb9be'] },
  { id: 'copper', name: 'Copper', note: 'Navy + copper', swatch: ['#0f1a2a', '#a4512b', '#e3bfa8'] },
  { id: 'steel', name: 'Steel', note: 'Navy + steel blue', swatch: ['#111a26', '#3a6383', '#c3d2de'] },
  { id: 'sage', name: 'Sage', note: 'Navy + sage green', swatch: ['#0f1a27', '#3f6e55', '#c2d9cb'] },
  { id: 'plum', name: 'Plum', note: 'Plum + antique gold', swatch: ['#1d1020', '#8a5a12', '#e2c59a'] },
  { id: 'indigo', name: 'Indigo', note: 'Indigo + coral', swatch: ['#141235', '#c2413a', '#f0bdb5'] },
  { id: 'ocean', name: 'Ocean', note: 'Deep teal + amber', swatch: ['#062226', '#a85d00', '#ecc995'] },
  { id: 'espresso', name: 'Espresso', note: 'Brown + burnt orange', swatch: ['#1d1510', '#b4501d', '#e9c3a6'] },
  { id: 'royal', name: 'Royal', note: 'Royal blue + sky', swatch: ['#0a1a4d', '#1a5fd0', '#b3d1ff'] },
  { id: 'onyx', name: 'Onyx', note: 'Black + crimson', swatch: ['#0f0f12', '#c8102e', '#f0b3bc'] },
];
const KEY = 'veylan-palette';
const valid = (id) => PALETTES.some((p) => p.id === id);

/** Runs before first render so the page never flashes the wrong colours. */
export function applyStoredPalette() {
  try {
    const param = new URLSearchParams(window.location.search).get('palette');
    if (param === 'off') localStorage.removeItem(KEY);
    else if (valid(param)) localStorage.setItem(KEY, param);
    const id = localStorage.getItem(KEY);
    if (valid(id) && id !== 'original') document.documentElement.dataset.palette = id;
    return valid(id) ? id : null;
  } catch {
    return null;
  }
}

export default function PaletteSwitcher({ initial }) {
  const [active, setActive] = useState(initial);
  const [open, setOpen] = useState(() => new URLSearchParams(window.location.search).has('palette'));

  useEffect(() => {
    if (!active) return;
    if (active === 'original') delete document.documentElement.dataset.palette;
    else document.documentElement.dataset.palette = active;
    try { localStorage.setItem(KEY, active); } catch { /* private mode */ }
  }, [active]);

  if (!active) return null;

  const close = () => {
    try { localStorage.removeItem(KEY); } catch { /* ignore */ }
    delete document.documentElement.dataset.palette;
    setActive(null);
  };

  return (
    <div className={`pal ${open ? 'is-open' : ''}`} role="region" aria-label="Colour palette preview">
      <button type="button" className="pal-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="pal-dots">{PALETTES.find((p) => p.id === active).swatch.map((c) => <i key={c} style={{ background: c }} />)}</span>
        Palette preview
      </button>
      {open && (
        <ul className="pal-list">
          {PALETTES.map((p, i) => (
            <li key={p.id}>
              <button type="button" className={p.id === active ? 'on' : ''} onClick={() => setActive(p.id)}>
                <span className="pal-dots">{p.swatch.map((c) => <i key={c} style={{ background: c }} />)}</span>
                <span><strong>{i + 1}. {p.name}</strong><small>{p.note}</small></span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <button type="button" className="pal-close" onClick={close} aria-label="End palette preview">×</button>
    </div>
  );
}
