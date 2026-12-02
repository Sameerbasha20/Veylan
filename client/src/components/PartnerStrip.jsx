import { useEffect, useState } from 'react';
import { SHOW_SAMPLE_BADGE } from '../content/site.js';
import { Marquee } from './motion.jsx';

let cache = null;
export async function fetchPartners() {
  if (cache) return cache;
  const res = await fetch('/api/partners');
  if (!res.ok) throw new Error('Could not load partners.');
  cache = (await res.json()).items;
  return cache;
}

export function usePartners() {
  const [items, setItems] = useState(cache || []);
  useEffect(() => { fetchPartners().then(setItems).catch(() => {}); }, []);
  return items;
}

function Logo({ p }) {
  const img = <img src={p.logo} alt={p.name} loading="lazy" />;
  return p.website ? <a href={p.website} target="_blank" rel="noreferrer" className="partner-logo-item" title={p.name}>{img}</a> : <span className="partner-logo-item" title={p.name}>{img}</span>;
}

/** Scrolling strip of partner and sponsor logos, managed in Admin -> Partners. */
export default function PartnerStrip({ label = 'Technology partners and sponsors' }) {
  const items = usePartners();
  if (!items.length) return null;
  const hasSample = items.some((p) => p.sample);
  // Repeat short lists so the marquee always fills the width.
  const list = items.length < 6 ? [...items, ...items, ...items] : items;
  return (
    <section className="partner-strip" aria-label={label}>
      <div className="container partner-strip-head">
        <p>{label}</p>
        {hasSample && SHOW_SAMPLE_BADGE && <span className="sample-tag">Sample logos</span>}
      </div>
      <Marquee items={list} speed={Math.max(30, list.length * 6)} renderItem={(p) => <Logo p={p} />} />
    </section>
  );
}
