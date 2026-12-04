import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import Icon from '../components/Icon.jsx';

const ease = [0.22, 1, 0.36, 1];

const links = [
  ['server', 'Services', 'Networks, security, cloud, software and more', '/services'],
  ['briefcase', 'Industries', 'Who we work with', '/industries'],
  ['compass', 'Pricing', 'Simple monthly plans', '/pricing'],
  ['mail', 'Contact us', 'Talk to the team', '/contact'],
];

export default function NotFound() {
  useSeo({ title: 'Page not found, Veylan Systems' });
  return (
    <section className="nf-page">
      <div className="container nf-grid">
        <div>
          <motion.p className="nf-code" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} aria-hidden="true">
            4<span>0</span>4
          </motion.p>
          <motion.h1 className="nf-title" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ease }}>
            This page has gone missing.
          </motion.h1>
          <motion.p className="nf-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ease }}>
            Even our monitoring couldn't find it. It may have moved, or the link might be wrong.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
            <Link to="/" className="btn btn-primary">Back to home <Icon name="arrow" size={17} /></Link>
          </motion.div>
        </div>
        <motion.ul className="nf-links" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } } }}>
          {links.map(([icon, title, text, to]) => (
            <motion.li key={to} variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}>
              <Link to={to} className="nf-link">
                <span className="nf-link-icon"><Icon name={icon} size={20} /></span>
                <span><strong>{title}</strong><small>{text}</small></span>
                <Icon name="arrowUpRight" size={16} className="nf-arrow" />
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
