import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import { company } from '../content/site.js';
import Icon from '../components/Icon.jsx';

const ease = [0.22, 1, 0.36, 1];

const next = [
  ['mail', 'Today', 'You get an email confirming we have your request.'],
  ['clock', 'Within 1 business day', 'A consultant replies to find a time that suits you.'],
  ['headset', 'Your call', '30 minutes by video or phone to understand your setup.'],
  ['clipboard', 'After the call', 'A written summary of risks and quick wins. No obligation.'],
];

export default function ThankYou() {
  useSeo({ title: 'Thank you, Veylan Systems' });
  const { state } = useLocation();
  const name = state?.firstName;
  return (
    <section className="tx-page">
      <div className="container tx-grid">
        <div className="tx-copy">
          <motion.div className="tx-badge" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 14 }}>
            <svg viewBox="0 0 52 52" aria-hidden="true">
              <motion.path d="M14 27l8 8 16-17" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.35, duration: 0.6 }} />
            </svg>
          </motion.div>
          <motion.h1 className="tx-title" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ease }}>
            Thanks{name ? `, ${name}` : ''}. Your request is in.
          </motion.h1>
          <motion.p className="tx-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ease }}>
            Keep an eye on your inbox, and check your spam folder just in case. If it's urgent, call us on{' '}
            <a href={`tel:${company.phone.replace(/[^+\d]/g, '')}`}>{company.phone}</a>.
          </motion.p>
          <motion.div className="tx-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            <Link to="/insights" className="btn btn-primary">Read our insights <Icon name="arrow" size={18} /></Link>
            <Link to="/" className="btn btn-ghost">Back to home</Link>
          </motion.div>
        </div>
        <motion.ol className="tx-steps" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.45 } } }}>
          <p className="tx-steps-title">What happens next</p>
          {next.map(([icon, when, text], i) => (
            <motion.li key={when} variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } } }} className={i === 0 ? 'done' : ''}>
              <span className="tx-step-icon"><Icon name={icon} size={18} /></span>
              <span><strong>{when}</strong><small>{text}</small></span>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
