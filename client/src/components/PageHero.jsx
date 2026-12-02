import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { SplitHeading } from './motion.jsx';
import HeroBackdrop from './HeroBackdrop.jsx';
import Icon from './Icon.jsx';

const ease = [0.22, 1, 0.36, 1];

/** Dark hero at the top of every inner page, matching the home page hero. */
export default function PageHero({ eyebrow, title, sub, primary, secondary, icon, compact = false, children }) {
  return (
    <section className={`page-hero ${compact ? 'compact' : ''}`}>
      <HeroBackdrop />
      <div className="container page-hero-inner">
        {eyebrow && (
          <motion.p className="hero-badge" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
            {icon ? <Icon name={icon} size={15} /> : <span className="pulse-dot" />}
            {eyebrow}
          </motion.p>
        )}
        <SplitHeading as="h1" text={title} className="page-title" delay={0.15} />
        {sub && (
          <motion.p className="page-sub" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease }}>
            {sub}
          </motion.p>
        )}
        {(primary || secondary) && (
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6, ease }}>
            {primary && (
              <Link to={primary.to} className="btn btn-primary btn-lg">
                {primary.label} <Icon name="arrow" size={18} />
              </Link>
            )}
            {secondary && (
              <Link to={secondary.to} className="btn btn-outline-light btn-lg">{secondary.label}</Link>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
