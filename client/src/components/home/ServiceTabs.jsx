import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { featuredServices, serviceHighlights, serviceHome, stock } from '../../content/site.js';
import Icon from '../Icon.jsx';

const ease = [0.22, 1, 0.36, 1];

/** Tabbed showcase: pick a service, see what it is, a photo, and what you get. */
export default function ServiceTabs() {
  const [active, setActive] = useState(0);
  const s = featuredServices[active];
  const home = serviceHome[s.slug] || {};
  return (
    <div className="tabs-show">
      <div className="tabs-bar" role="tablist" aria-label="Services">
        {featuredServices.map((x, i) => (
          <button
            key={x.slug}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={i === active ? 'on' : ''}
            onClick={() => setActive(i)}
          >
            {i === active && <motion.span layoutId="tab-pill" className="tabs-pill" transition={{ duration: 0.35, ease }} />}
            <span className="tabs-label">{x.title}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={s.slug}
          className="tabs-panel"
          role="tabpanel"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease }}
        >
          <div className="tabs-copy">
            <span className="tabs-icon"><Icon name={s.icon} size={22} /></span>
            <h3>{home.headline || s.hero.headline}</h3>
            <p>{home.text || s.card}</p>
            <Link to={`/services/${s.slug}`} className="btn btn-primary">Explore {s.title} <Icon name="arrow" size={16} /></Link>
          </div>
          <div className="tabs-photo">
            {stock.serviceArt[s.slug] && <img src={stock.serviceArt[s.slug]} alt="" />}
          </div>
          <div className="tabs-get">
            <p className="tabs-get-title">What you get</p>
            <ul>
              {(serviceHighlights[s.slug] || []).map((h) => (
                <li key={h}><Icon name="check" size={16} stroke={2.4} /> {h}</li>
              ))}
            </ul>
            <Link to="/pricing" className="tabs-get-link">See plans and pricing <Icon name="arrow" size={15} /></Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
