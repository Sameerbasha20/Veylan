import { motion } from 'motion/react';
import { Counter } from '../motion.jsx';
import Icon from '../Icon.jsx';

const items = [
  { icon: 'clock', n: 1, suffix: ' hr', label: 'Critical response', text: 'Priority incidents are picked up within the hour, 24/7 on Business and Enterprise plans.' },
  { icon: 'headset', n: 30, suffix: ' min', label: 'Initial consultation', text: 'A focused review of your environment, followed by written recommendations.' },
  { icon: 'spark', n: 4, prefix: '~', suffix: ' weeks', label: 'Typical onboarding', text: 'From first meeting to fully managed, with urgent risks addressed first.' },
  { icon: 'shield', n: 30, suffix: ' days', label: 'Notice period', text: 'Month-to-month agreements. We earn the relationship every month.' },
];

/** Commitment cards with a slowly rotating gradient border and count-up numbers. */
export default function Commitments() {
  return (
    <div className="commit-grid">
      {items.map((it, i) => (
        <motion.div
          key={it.label}
          className="commit-card"
          initial={{ opacity: 0, y: 50, rotateX: -25 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ '--delay': `${i * -1.5}s` }}
        >
          <div className="commit-inner">
            <span className="commit-icon"><Icon name={it.icon} size={20} /></span>
            <strong className="commit-num"><Counter to={it.n} prefix={it.prefix} suffix={it.suffix} duration={1.6} /></strong>
            <span className="commit-label">{it.label}</span>
            <p>{it.text}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
