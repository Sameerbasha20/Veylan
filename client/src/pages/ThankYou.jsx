import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import Icon from '../components/Icon.jsx';
import HeroBackdrop from '../components/HeroBackdrop.jsx';

export default function ThankYou() {
  useSeo({ title: 'Thank you, Veylan Systems' });
  const { state } = useLocation();
  const name = state?.firstName;
  return (
    <section className="status-page">
      <HeroBackdrop />
      <div className="container narrow center">
        <motion.div className="success-badge" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 14 }}>
          <svg viewBox="0 0 52 52" aria-hidden="true">
            <motion.path d="M14 27l8 8 16-17" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.35, duration: 0.6 }} />
          </svg>
        </motion.div>
        <motion.h1 className="page-title" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          Thanks{name ? `, ${name}` : ''}. Your request is in.
        </motion.h1>
        <motion.p className="page-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
          One of our consultants will reply within one business day to arrange a time to talk. Keep an eye on your inbox, and check your spam folder just in case.
        </motion.p>
        <motion.div className="hero-actions center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          <Link to="/insights" className="btn btn-primary">Read our insights <Icon name="arrow" size={18} /></Link>
          <Link to="/faq" className="btn btn-outline-light">Read our FAQ</Link>
        </motion.div>
      </div>
    </section>
  );
}
