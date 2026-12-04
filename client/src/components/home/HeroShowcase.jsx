import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { stock } from '../../content/site.js';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion.js';
import Icon from '../Icon.jsx';

const ease = [0.22, 1, 0.36, 1];

const stats = [
  { n: '1 hr', label: 'Critical response', text: 'Day or night on Business plans' },
  { n: '24/7', label: 'Monitoring', text: 'Devices, servers and network' },
  { n: '~4 wks', label: 'Onboarding', text: 'From first call to fully managed' },
  { n: '30 days', label: 'Notice to leave', text: 'Month-to-month, no lock-in' },
];

/** Inset hero panel: one headline, one line of copy, and a row of commitment numbers. */
export default function HeroShowcase({ onWatch }) {
  const reduced = usePrefersReducedMotion();
  return (
    <section className="hv">
      <div className="hv-panel">
        <video className="hv-video" src={stock.heroVideo} poster={stock.heroPoster} autoPlay={!reduced} muted loop playsInline preload="metadata" aria-hidden="true" />
        <div className="hv-shade" aria-hidden="true" />
        <div className="container hv-copy">
          <motion.p className="hv-kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
            IT support, security, cloud and software for growing businesses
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

        <div className="container hv-stats">
          {stats.map((x, i) => (
            <motion.div
              key={x.label}
              className="hv-stat"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 + i * 0.07, ease }}
            >
              <strong>{x.n}</strong>
              <span>{x.label}</span>
              <small>{x.text}</small>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
