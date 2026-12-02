import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { services, stock, categoryCovers } from '../../content/site.js';
import { SplitHeading } from '../motion.jsx';
import Icon from '../Icon.jsx';

const ease = [0.22, 1, 0.36, 1];

// Services without their own photo borrow the closest match.
const photoFor = (slug) =>
  stock.serviceArt[slug] ||
  {
    'managed-detection-response': stock.serviceArt.cybersecurity,
    'email-security': categoryCovers.Security,
    'backup-recovery': stock.serviceArt['managed-it'],
    compliance: stock.serviceArt['it-strategy'],
  }[slug] ||
  stock.office;

/** Light "service index": every service as a numbered row, with a photo preview that follows the hovered row. */
export default function ServicesIndexHero() {
  const [active, setActive] = useState(0);
  const s = services[active];
  return (
    <section className="sx-hero">
      <div className="container">
        <div className="sx-head">
          <div>
            <motion.p className="sx-kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
              Services <span>/ {String(services.length).padStart(2, '0')}</span>
            </motion.p>
            <SplitHeading as="h1" className="sx-title" text="Ten services. One team that *knows* your setup." delay={0.1} />
          </div>
          <motion.div className="sx-head-side" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35, ease }}>
            <p>Most clients start with managed IT and help desk, then add security, cloud or project work as they grow. You can also bring us in for just one thing.</p>
            <div className="sx-actions">
              <Link to="/contact" className="btn btn-primary">Contact us <Icon name="arrow" size={16} /></Link>
              <Link to="/pricing" className="btn btn-ghost">See pricing</Link>
            </div>
          </motion.div>
        </div>

        <div className="sx-body">
          <ol className="sx-list">
            {services.map((x, i) => (
              <motion.li
                key={x.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.04, ease }}
              >
                <Link
                  to={`/services/${x.slug}`}
                  className={`sx-row ${i === active ? 'on' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="sx-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="sx-name">{x.title}</span>
                  <span className="sx-menu">{x.menu}</span>
                  <Icon name="arrowUpRight" size={18} className="sx-arrow" />
                </Link>
              </motion.li>
            ))}
          </ol>

          <div className="sx-preview" aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={s.slug}
                src={photoFor(s.slug)}
                alt=""
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease }}
              />
            </AnimatePresence>
            <div className="sx-preview-card">
              <span className="sx-preview-icon"><Icon name={s.icon} size={20} /></span>
              <div>
                <strong>{s.title}</strong>
                <small>{s.card}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
