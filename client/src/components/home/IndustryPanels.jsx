import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { industries, industryImages } from '../../content/site.js';
import Icon from '../Icon.jsx';

const ease = [0.22, 1, 0.36, 1];

/** Panels that expand on hover or focus; the others shrink to slim columns. */
export default function IndustryPanels() {
  const [active, setActive] = useState(0);
  return (
    <div className="panels">
      {industries.map((ind, i) => {
        const on = active === i;
        return (
          <motion.article
            key={ind.title}
            className={`panel tone-p${i} ${on ? 'is-open' : ''}`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            tabIndex={0}
            role="button"
            aria-expanded={on}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.8, delay: i * 0.1, ease }}
          >
            <div className="panel-bg" aria-hidden="true">
              <img className="panel-img" src={industryImages[ind.title]} alt="" loading="lazy" />
              <span className="art art-tint" />
            </div>
            <div className="panel-head">
              <span className="panel-icon"><Icon name={ind.icon} size={22} /></span>
              <span className="panel-num">0{i + 1}</span>
            </div>
            <h3 className="panel-title">{ind.title}</h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  className="panel-body"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.45, ease } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                >
                  <p className="panel-short">{ind.short}</p>
                  <p>{ind.body}</p>
                  <ul>
                    {ind.work.slice(0, 4).map((w) => <li key={w}>{w}</li>)}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        );
      })}
    </div>
  );
}
