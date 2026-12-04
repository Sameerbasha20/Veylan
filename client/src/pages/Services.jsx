import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo.js';
import { seo, serviceGroups, serviceBySlug, challenges, serviceHighlights, servicePhoto } from '../content/site.js';
import { motion } from 'motion/react';
import ServicesIndexHero from '../components/heroes/ServicesIndexHero.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Icon from '../components/Icon.jsx';
import { Reveal, Stagger, StaggerItem } from '../components/motion.jsx';

const ease = [0.22, 1, 0.36, 1];
const rise = (i) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -8% 0px' },
  transition: { duration: 0.55, delay: i * 0.07, ease },
});

export default function Services() {
  useSeo(seo.services);
  return (
    <>
      <ServicesIndexHero />

      {serviceGroups.map((g, gi) => (
        <section key={g.title} id={`group-${gi + 1}`} className={`sg ${gi % 2 ? 'sg-mist' : ''}`}>
          <div className="container">
            <div className="sg-head">
              <div>
                <p className="sg-num">0{gi + 1} <span>/ {g.slugs.length} services</span></p>
                <Reveal as="h2" className="h2">{g.title}</Reveal>
              </div>
              <Reveal as="p" className="sg-blurb" delay={0.08}>{g.blurb}</Reveal>
            </div>
            <div className={`sg-bento ${gi % 2 ? 'sg-flip' : ''}`}>
              {g.slugs.map((slug, i) => {
                const s = serviceBySlug[slug];
                const kind = i === 0 ? 'big' : i < 3 ? 'small' : 'wide';
                return (
                  <motion.div key={slug} className={`sg-cell sg-${kind}`} {...rise(i)}>
                    <Link to={`/services/${slug}`} className="sg-card">
                      <span className="sg-photo"><img src={servicePhoto(slug)} alt="" loading="lazy" /></span>
                      <span className="sg-body">
                        <span className="sg-icon"><Icon name={s.icon} size={18} /></span>
                        <strong>{s.title}</strong>
                        <small>{kind === 'big' ? s.card : s.menu}</small>
                        {kind === 'big' && (
                          <span className="sg-checks">
                            {serviceHighlights[slug].map((h) => (
                              <span key={h}><Icon name="check" size={13} stroke={2.6} /> {h}</span>
                            ))}
                          </span>
                        )}
                        <span className="sg-more">Explore <Icon name="arrow" size={14} /></span>
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="section section-dark needs-section">
        <div className="container">
          <div className="section-head">
            <Reveal as="p" className="eyebrow light">By challenge</Reveal>
            <Reveal as="h2" className="h2">Start with the problem, not the service name</Reveal>
          </div>
          <Stagger className="needs-grid" gap={0.05}>
            {challenges.map((c) => (
              <StaggerItem key={c.label}>
                <Link to={`/services/${c.slug}`} className="need-link">
                  <span>{c.label}</span>
                  <small>{serviceBySlug[c.slug].title}</small>
                  <Icon name="arrowUpRight" size={18} className="need-arrow" />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        title="Not sure which one you need?"
        text="That's normal. Talk to one of our consultants and we'll recommend where to start, based on your environment and priorities."
      />
    </>
  );
}
