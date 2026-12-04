import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { useSeo } from '../hooks/useSeo.js';
import { seo, industries, industryImages, caseStudy } from '../content/site.js';
import SampleTag from '../components/SampleTag.jsx';
import { motion } from 'motion/react';
import CaseStudyModal from '../components/CaseStudyModal.jsx';
import { SplitHeading } from '../components/motion.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Icon from '../components/Icon.jsx';
import { Reveal, Stagger, StaggerItem } from '../components/motion.jsx';

const ease = [0.22, 1, 0.36, 1];

export default function Industries() {
  useSeo(seo.industries);
  const { hash } = useLocation();
  const lenis = useLenis();
  // The case study pop-up opens by itself when someone arrives from a "Read the full case study" link.
  const [caseOpen, setCaseOpen] = useState(false);
  const closeCase = useCallback(() => setCaseOpen(false), []);
  // Arriving from a menu link such as /industries#industry-2: scroll to that industry once the page has rendered.
  useEffect(() => {
    if (!hash) return undefined;
    const t = setTimeout(() => {
      const el = document.querySelector(hash === '#case-clinics' ? '#industry-1' : hash);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: -120 });
      else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 450);
    // Scroll to the clinics section first, then open the case study over it.
    const t2 = hash === '#case-clinics' ? setTimeout(() => setCaseOpen(true), 1300) : null;
    return () => { clearTimeout(t); if (t2) clearTimeout(t2); };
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

      {industries.map((ind, i) => (
        <section key={ind.title} id={`industry-${i + 1}`} className={`ixb ${i % 2 ? 'ixb-mist ixb-flip' : ''}`}>
          <div className="container ixb-grid">
            <motion.div
              className="ixb-photo"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.7, ease }}
            >
              <img src={industryImages[ind.title]} alt="" loading="lazy" />
            </motion.div>
            <div className="ixb-body">
              <Reveal as="p" className="ixb-kicker"><span><Icon name={ind.icon} size={16} /></span> {String(i + 1).padStart(2, '0')} / {String(industries.length).padStart(2, '0')}</Reveal>
              <Reveal as="h2" className="ixb-title" delay={0.04}>{ind.title}</Reveal>
              <Reveal as="p" className="ixb-short" delay={0.08}>{ind.short}</Reveal>
              <Reveal as="p" className="ixb-text" delay={0.1}>{ind.body}</Reveal>
              <p className="ixb-label">Typical work</p>
              <Stagger as="ul" className="ixb-work" gap={0.05}>
                {ind.work.map((w) => (
                  <StaggerItem as="li" key={w}><Icon name="check" size={14} stroke={2.6} /> {w}</StaggerItem>
                ))}
              </Stagger>
              <div className="ixb-actions">
                <Link to="/contact" className="btn btn-primary">Talk to us <Icon name="arrow" size={16} /></Link>
                {ind.title === caseStudy.industry && (
                  <button type="button" id="case-clinics" className="ixb-case" onClick={() => setCaseOpen(true)}>
                    <span className="ixb-case-img"><img src={caseStudy.image} alt="" loading="lazy" /></span>
                    <span className="ixb-case-text">
                      <small>{caseStudy.label} <SampleTag /></small>
                      <strong>Read the case study</strong>
                    </span>
                    <Icon name="arrow" size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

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
      <CaseStudyModal open={caseOpen} onClose={closeCase} />
    </>
  );
}
