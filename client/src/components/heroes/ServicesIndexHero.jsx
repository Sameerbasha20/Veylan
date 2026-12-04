import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { services, serviceGroups, serviceBySlug, servicePhoto } from '../../content/site.js';
import { SplitHeading } from '../motion.jsx';
import Icon from '../Icon.jsx';

const ease = [0.22, 1, 0.36, 1];

/** Services hero: headline, then one photo tile per service group that jumps to that group. */
export default function ServicesIndexHero() {
  const jump = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <section className="sx-hero">
      <div className="container">
        <div className="sx-head">
          <div>
            <motion.p className="sx-kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
              Services <span>/ {String(services.length).padStart(2, '0')}</span>
            </motion.p>
            <SplitHeading as="h1" className="sx-title" text="Eleven services. One team that *knows* your setup." delay={0.1} />
          </div>
          <motion.div className="sx-head-side" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35, ease }}>
            <p>Most clients start with help desk and network support, then add security, cloud or software work as they grow. You can also bring us in for just one thing.</p>
            <div className="sx-actions">
              <Link to="/contact" className="btn btn-primary">Contact us <Icon name="arrow" size={16} /></Link>
              <Link to="/pricing" className="btn btn-ghost">See pricing</Link>
            </div>
          </motion.div>
        </div>

        <div className="sx-tiles">
          {serviceGroups.map((g, i) => {
            const lead = serviceBySlug[g.slugs[0]];
            return (
              <motion.a
                key={g.title}
                href={`#group-${i + 1}`}
                onClick={(e) => jump(e, `group-${i + 1}`)}
                className="sx-tile"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 + i * 0.1, ease }}
              >
                <span className="sx-tile-photo">
                  <img src={servicePhoto(lead.slug)} alt="" />
                  <span className="sx-tile-count">{g.slugs.length} services</span>
                </span>
                <span className="sx-tile-body">
                  <span className="sx-tile-num">0{i + 1}</span>
                  <strong>{g.title}</strong>
                  <small>{g.slugs.map((sl) => serviceBySlug[sl].title).join(' · ')}</small>
                </span>
                <span className="sx-tile-go" aria-hidden="true"><Icon name="arrow" size={16} /></span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
