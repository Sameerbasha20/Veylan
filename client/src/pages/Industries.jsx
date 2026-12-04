import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { useSeo } from '../hooks/useSeo.js';
import { seo, industries, industryImages, caseStudy } from '../content/site.js';
import SampleTag from '../components/SampleTag.jsx';
import { AnimatePresence, motion } from 'motion/react';
import { SplitHeading } from '../components/motion.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Icon from '../components/Icon.jsx';
import { Reveal, Stagger, StaggerItem } from '../components/motion.jsx';

const ease = [0.22, 1, 0.36, 1];

export default function Industries() {
  useSeo(seo.industries);
  const { hash } = useLocation();
  const lenis = useLenis();
  // The case study opens by itself when someone arrives from a "Read the full case study" link.
  const [caseOpen, setCaseOpen] = useState(hash === '#case-clinics');
  useEffect(() => { if (hash === '#case-clinics') setCaseOpen(true); }, [hash]);
  // Arriving from a menu link such as /industries#industry-2: scroll to that industry once the page has rendered.
  useEffect(() => {
    if (!hash) return undefined;
    const t = setTimeout(() => {
      const el = document.querySelector(hash);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: -120 });
      else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 450);
    return () => clearTimeout(t);
  }, [hash, lenis]);
  return (
    <>
      <section className="ix-hero">
        <div className="ix-mosaic" aria-hidden="true">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.title}
              className="ix-tile"
              initial={{ opacity: 0, scale: 1.12 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: i * 0.12, ease }}
            >
              <img src={industryImages[ind.title]} alt="" />
            </motion.div>
          ))}
        </div>
        <div className="ix-shade" aria-hidden="true" />
        <div className="container ix-content">
          <motion.p className="ix-kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3, ease }}>
            Industries we serve
          </motion.p>
          <SplitHeading as="h1" className="ix-title" text="Built for businesses where *downtime* costs money." delay={0.4} />
          <motion.p className="ix-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.7, ease }}>
            Every industry breaks in its own way. Here is what we focus on for the teams we support most.
          </motion.p>
          <motion.div className="ix-chips" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.85 } } }}>
            {industries.map((ind, i) => (
              <motion.a key={ind.title} href={`#industry-${i + 1}`} className="ix-chip" variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                onClick={(e) => { e.preventDefault(); document.getElementById(`industry-${i + 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }}>
                <Icon name={ind.icon} size={16} /> {ind.title}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container industry-detail-list">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} id={`industry-${i + 1}`} className={`industry-detail tone-p${i}`} y={50}>
              <div className="industry-detail-art">
                <img className="industry-detail-img" src={industryImages[ind.title]} alt="" loading="lazy" />
              </div>
              <div className="industry-detail-body">
                <p className="industry-detail-kicker"><Icon name={ind.icon} size={16} /> Industry 0{i + 1}</p>
                <h2 className="industry-detail-title">{ind.title}</h2>
                <p className="industry-short">{ind.short}</p>
                <p className="lead">{ind.body}</p>
                <p className="mini-label">Typical work</p>
                <Stagger as="ul" className="tag-list" gap={0.05}>
                  {ind.work.map((w) => (
                    <StaggerItem as="li" key={w}>{w}</StaggerItem>
                  ))}
                </Stagger>
                {ind.title === caseStudy.industry && (
                  <article id="case-clinics" className={`ind-case ${caseOpen ? 'open' : ''}`}>
                    <p className="ind-case-label">{caseStudy.label} <SampleTag /></p>
                    <h3>{caseStudy.title}</h3>
                    <p className="ind-case-client">{caseStudy.client}</p>
                    <AnimatePresence initial={false}>
                      {caseOpen && (
                        <motion.div
                          id="case-clinics-more"
                          className="ind-case-more"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease }}
                        >
                          <dl>
                            <div><dt>Challenge</dt><dd>{caseStudy.challenge}</dd></div>
                            <div><dt>Approach</dt><dd>{caseStudy.approach}</dd></div>
                          </dl>
                          <ul>
                            {caseStudy.outcomes.map((o) => <li key={o}><Icon name="check" size={15} stroke={2.6} /> {o}</li>)}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <button type="button" className="ind-case-toggle" aria-expanded={caseOpen} aria-controls="case-clinics-more" onClick={() => setCaseOpen((o) => !o)}>
                      {caseOpen ? 'Show less' : 'Read more'} <Icon name="chevron" size={15} />
                    </button>
                  </article>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section-dark">
        <div className="container narrow center">
          <Reveal as="h2" className="h2">Don't see your industry?</Reveal>
          <Reveal as="p" className="lead dark-lead" delay={0.08}>
            We work with all kinds of businesses with 10 to 500 people. If downtime hurts, we can probably help. Book a call and we'll tell you straight whether we're a good fit.
          </Reveal>
          <Reveal delay={0.15}>
            <Link to="/contact" className="btn btn-primary btn-lg">Book a call <Icon name="arrow" size={18} /></Link>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
