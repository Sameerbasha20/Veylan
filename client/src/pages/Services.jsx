import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo.js';
import { seo, serviceGroups, serviceBySlug, challenges, serviceHighlights, servicePhoto } from '../content/site.js';
import { motion } from 'motion/react';
import ServicesIndexHero from '../components/heroes/ServicesIndexHero.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Icon from '../components/Icon.jsx';
import { Reveal } from '../components/motion.jsx';

const ease = [0.22, 1, 0.36, 1];

// One plain-spoken line per group about who usually asks for it.
const groupNotes = [
  'Usually where people start: the everyday stuff that keeps a team working.',
  'For when the old server is on its last legs, or the cloud bill keeps creeping up.',
  'Bigger pieces of work, each with a written scope and a fixed price before we begin.',
];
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
          <div className="container sg-grid">
            <div className="sg-side">
              <p className="sg-num">Part {gi + 1} of {serviceGroups.length}</p>
              <Reveal as="h2" className="sg-title">{g.title}</Reveal>
              <Reveal as="p" className="sg-blurb" delay={0.08}>{g.blurb}</Reveal>
              <p className="sg-note">{groupNotes[gi]}</p>
              <Link to="/contact" className="sg-ask">Ask us about these <Icon name="arrow" size={15} /></Link>
            </div>

            <div className="sg-list">
              {g.slugs.map((slug, i) => {
                const s = serviceBySlug[slug];
                if (i === 0) {
                  return (
                    <motion.figure key={slug} className="sg-lead" {...rise(0)}>
                      <Link to={`/services/${slug}`} className="sg-lead-photo">
                        <img src={servicePhoto(slug)} alt="" loading="lazy" />
                      </Link>
                      <figcaption>
                        <h3><Link to={`/services/${slug}`}>{s.title}</Link></h3>
                        <p>{s.card}</p>
                        <p className="sg-points">{serviceHighlights[slug].join(' / ')}</p>
                        <Link to={`/services/${slug}`} className="sg-link">Read about {s.title.toLowerCase()} <Icon name="arrow" size={14} /></Link>
                      </figcaption>
                    </motion.figure>
                  );
                }
                return (
                  <motion.div key={slug} {...rise(i)}>
                    <Link to={`/services/${slug}`} className="sg-row">
                      <span className="sg-row-photo"><img src={servicePhoto(slug)} alt="" loading="lazy" /></span>
                      <span className="sg-row-text">
                        <strong>{s.title}</strong>
                        <small>{s.menu}</small>
                      </span>
                      <Icon name="arrow" size={18} className="sg-row-arrow" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="sp">
        <div className="container sp-grid">
          <div>
            <p className="sg-num">Not sure where to start?</p>
            <Reveal as="h2" className="sg-title">Start with what's going wrong.</Reveal>
            <p className="sg-blurb">Most people don't call us asking for "IT compliance consulting". They call because something is annoying them. Find yours below.</p>
          </div>
          <ul className="sp-list">
            {challenges.map((c) => (
              <li key={c.label}>
                <Link to={`/services/${c.slug}`}>
                  <span>{c.label}</span>
                  <small>{serviceBySlug[c.slug].title} <Icon name="arrow" size={13} /></small>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        variant="steps"
        title="Not sure which one you need?"
        text="That's normal. Talk to one of our consultants and we'll recommend where to start, based on your environment and priorities."
      />
    </>
  );
}
