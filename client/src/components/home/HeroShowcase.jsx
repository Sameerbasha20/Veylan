import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { company, stock } from '../../content/site.js';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion.js';
import Icon from '../Icon.jsx';

const ease = [0.22, 1, 0.36, 1];
const fade = (d) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d, ease } });

const promises = [
  ['1 hour', 'response to critical issues'],
  ['30 days', 'notice, no long contracts'],
  ['Same day', 'access removed when someone leaves'],
];

/** Is the help desk open right now? Mon to Fri, 8 AM to 6 PM Central. */
function deskStatus() {
  try {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', hourCycle: 'h23' })
        .formatToParts(new Date())
        .map((p) => [p.type, p.value]),
    );
    const open = !['Sat', 'Sun'].includes(parts.weekday) && +parts.hour >= 8 && +parts.hour < 18;
    return open ? { open, text: 'Help desk open now' } : { open, text: 'Help desk opens 8 AM CT · critical line is 24/7' };
  } catch {
    return { open: true, text: company.hours };
  }
}

/** Light, left-aligned hero: plain promise on the left, the overview film framed on the right. */
export default function HeroShowcase({ onWatch }) {
  const reduced = usePrefersReducedMotion();
  const desk = deskStatus();
  return (
    <section className="hm">
      <div className="container hm-grid">
        <div className="hm-copy">
          <motion.p className="hm-status" {...fade(0)}>
            <span className={`hm-dot ${desk.open ? 'on' : ''}`} aria-hidden="true" /> {desk.text}
            <span className="hm-sep" aria-hidden="true">/</span> {company.location}
          </motion.p>
          <motion.h1 className="hm-title" {...fade(0.06)}>
            Your IT, looked after by people who <em className="hl">pick up the phone.</em>
          </motion.h1>
          <motion.p className="hm-sub" {...fade(0.12)}>
            We run the help desk, laptops, security and Microsoft 365 for companies of 10 to 200 people,
            so your team can stop being its own IT department.
          </motion.p>
          <motion.div className="hm-actions" {...fade(0.18)}>
            <Link to="/contact" className="btn btn-primary btn-lg">Book a 30-minute call <Icon name="arrow" size={18} /></Link>
            <a className="hm-call" href={`tel:${company.phone.replace(/[^+\d]/g, '')}`}>
              or call <strong>{company.phone}</strong>
            </a>
          </motion.div>
          <motion.ul className="hm-promises" {...fade(0.26)}>
            {promises.map(([n, t]) => (
              <li key={n}><strong>{n}</strong> {t}</li>
            ))}
          </motion.ul>
        </div>

        <motion.figure className="hm-media" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1, ease }}>
          <video src={stock.heroVideo} poster={stock.heroPoster} autoPlay={!reduced} muted loop playsInline preload="metadata" aria-hidden="true" />
          <button type="button" className="hm-play" onClick={onWatch}>
            <span className="hm-play-icon"><Icon name="play" size={14} /></span>
            <strong>Watch the overview</strong>
          </button>
        </motion.figure>
      </div>
    </section>
  );
}
