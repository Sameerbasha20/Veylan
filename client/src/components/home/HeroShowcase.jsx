import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { featuredServices, stock } from '../../content/site.js';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion.js';
import Icon from '../Icon.jsx';

const ease = [0.22, 1, 0.36, 1];

/** Inset hero panel: one headline, one line of copy, and a row of service cards showing what Veylan does. */
export default function HeroShowcase({ onWatch }) {
  const reduced = usePrefersReducedMotion();
  return (
    <section className="hv">
      <div className="hv-panel">
        <video className="hv-video" src={stock.heroVideo} poster={stock.heroPoster} autoPlay={!reduced} muted loop playsInline preload="metadata" aria-hidden="true" />
        <div className="hv-shade" aria-hidden="true" />
        <div className="container hv-copy">
          <motion.p className="hv-kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
            Managed IT, security and cloud for growing businesses
          </motion.p>
          <motion.h1 className="hv-title" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08, ease }}>
            IT that just works.
          </motion.h1>
          <motion.p className="hv-sub" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.16, ease }}>
            One team runs your help desk, devices, security and cloud, so your people can get on with their work.
          </motion.p>
          <motion.div className="hv-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.24, ease }}>
            <Link to="/contact" className="btn btn-primary btn-lg">Talk to an expert <Icon name="arrow" size={18} /></Link>
            <button type="button" className="btn btn-outline-light btn-lg" onClick={onWatch}>
              <Icon name="play" size={14} /> Watch the overview
            </button>
          </motion.div>
        </div>

        <div className="container hv-cards">
          {featuredServices.slice(0, 5).map((s, i) => (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 + i * 0.07, ease }}
              className={i === 2 ? 'hv-card-wrap is-center' : 'hv-card-wrap'}
            >
              <Link to={`/services/${s.slug}`} className="hv-card">
                <span className="hv-card-photo">
                  {stock.serviceArt[s.slug] && <img src={stock.serviceArt[s.slug]} alt="" loading="eager" />}
                </span>
                <span className="hv-card-body">
                  <span className="hv-card-icon"><Icon name={s.icon} size={18} /></span>
                  <strong>{s.title}</strong>
                  <small>{s.menu}</small>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
