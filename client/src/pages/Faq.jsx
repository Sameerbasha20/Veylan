import { useState } from 'react';
import { motion } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import { seo, faqGroups } from '../content/site.js';
import PageHero from '../components/PageHero.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Accordion from '../components/Accordion.jsx';

export default function Faq() {
  useSeo(seo.faq);
  const [tab, setTab] = useState(0);
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions we *often* hear"
        sub="Can't find yours? Ask us on the call. There's no such thing as a silly IT question."
        compact
      />
      <section className="section">
        <div className="container faq-page">
          <div className="faq-tabs" role="tablist" aria-label="FAQ topics">
            {faqGroups.map((g, i) => (
              <button key={g.title} role="tab" aria-selected={tab === i} className={`faq-tab ${tab === i ? 'on' : ''}`} onClick={() => setTab(i)}>
                {tab === i && <motion.span layoutId="faq-tab-bg" className="faq-tab-bg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="faq-tab-label">{g.title}</span>
              </button>
            ))}
          </div>
          <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} role="tabpanel">
            <Accordion items={faqGroups[tab].items} />
          </motion.div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
