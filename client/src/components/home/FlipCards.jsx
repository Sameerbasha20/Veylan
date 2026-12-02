import { useState } from 'react';
import { motion } from 'motion/react';
import { problems } from '../../content/site.js';
import Icon from '../Icon.jsx';

const deal = [
  { rotate: -14, x: 120, y: 160 },
  { rotate: 8, x: 40, y: 200 },
  { rotate: -6, x: -40, y: 200 },
  { rotate: 12, x: -120, y: 160 },
];

/** Cards are dealt onto the table, then flip to show how we fix each problem. */
export default function FlipCards() {
  const [flipped, setFlipped] = useState({});
  return (
    <div className="flip-grid">
      {problems.map((p, i) => {
        const on = !!flipped[i];
        return (
          <motion.div
            key={p.title}
            className="flip-wrap"
            initial={{ opacity: 0, ...deal[i] }}
            whileInView={{ opacity: 1, rotate: 0, x: 0, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 16, delay: i * 0.12 }}
          >
            <button
              type="button"
              className={`flip ${on ? 'is-flipped' : ''}`}
              aria-pressed={on}
              aria-label={`${p.title}: ${p.problem} Show our approach`}
              onClick={() => setFlipped((f) => ({ ...f, [i]: !f[i] }))}
            >
              <span className="flip-inner">
                <span className="flip-face flip-front">
                  <span className="flip-label">Challenge 0{i + 1}</span>
                  <span className="flip-title">{p.title}</span>
                  <span className="flip-text">{p.problem}</span>
                  <span className="flip-hint">Our approach <Icon name="arrow" size={15} /></span>
                </span>
                <span className="flip-face flip-back">
                  <span className="flip-badge"><Icon name="check" size={16} stroke={2.4} /> Our approach</span>
                  <span className="flip-title light">{p.title}</span>
                  <span className="flip-text">{p.fix}</span>
                  <span className="flip-hint">Back <Icon name="arrow" size={15} /></span>
                </span>
              </span>
            </button>
          </motion.div>
        );
      })}
    </div>
  );
}
