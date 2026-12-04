import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import { seo, faqGroups, company } from '../content/site.js';
import CtaBand from '../components/CtaBand.jsx';
import Accordion from '../components/Accordion.jsx';
import Icon from '../components/Icon.jsx';
import { SplitHeading } from '../components/motion.jsx';

const ease = [0.22, 1, 0.36, 1];

export default function Faq() {
  useSeo(seo.faq);
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const results = useMemo(
    () => (q ? faqGroups.flatMap((g) => g.items).filter(([qq, a]) => `${qq} ${a}`.toLowerCase().includes(q)) : null),
    [q],
  );
  const total = faqGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <section className="fx-hero">
        <div className="container narrow center">
          <motion.p className="fx-kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            Help center · {total} answers
          </motion.p>
          <SplitHeading as="h1" className="fx-title" text="How can we *help?*" delay={0.1} />
          <motion.label className="fx-search" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3, ease }}>
            <Icon name="search" size={20} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions, e.g. contract, response time, security"
              aria-label="Search frequently asked questions"
            />
            {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><Icon name="close" size={16} /></button>}
          </motion.label>
          <motion.div className="fx-topics" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            {faqGroups.map((g, i) => (
              <button key={g.title} type="button" className={!q && tab === i ? 'on' : ''} onClick={() => { setQuery(''); setTab(i); }}>{g.title}</button>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section fx-body">
        <div className="container narrow">
          {results ? (
            <>
              <p className="fx-count">{results.length} {results.length === 1 ? 'answer' : 'answers'} for “{query.trim()}”</p>
              {results.length ? (
                <Accordion key={q} items={results} />
              ) : (
                <div className="fx-empty">
                  <p>No answers match that yet. Ask us directly and we'll reply within one business day.</p>
                  <Link to="/contact" className="btn btn-primary">Contact us <Icon name="arrow" size={16} /></Link>
                  <a href={`mailto:${company.email}`} className="text-link">{company.email}</a>
                </div>
              )}
            </>
          ) : (
            <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
              <h2 className="fx-group-title">{faqGroups[tab].title}</h2>
              <Accordion items={faqGroups[tab].items} />
            </motion.div>
          )}
        </div>
      </section>
      <CtaBand variant="ask" title="Still have a question?" text="There's no such thing as a silly IT question. Ask us and we'll give you a straight answer." />
    </>
  );
}
