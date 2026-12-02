import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { featuredServices as services, serviceHighlights, serviceHome, stock } from '../../content/site.js';
import { serviceVisual } from '../Visuals.jsx';
import Icon from '../Icon.jsx';

function StackCard({ s, i, n, progress }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ['start end', 'start start'] });
  const targetScale = 1 - (n - 1 - i) * 0.045;
  // Shrink and dim only once the next card starts sliding over this one.
  // Card i pins at i / (n - 1) of the section's scroll; the next card arrives one step later.
  const stepLen = 1 / (n - 1);
  const start = i * stepLen;
  const end = Math.min(1, (i + 1) * stepLen);
  const last = i === n - 1;
  const scale = useTransform(progress, [start, 1], [1, last ? 1 : targetScale], { clamp: true });
  const dim = useTransform(progress, [start, end], [0, last ? 0 : 0.18], { clamp: true });
  const artScale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const Visual = serviceVisual[s.slug];

  return (
    <div className="stack-slot" ref={cardRef}>
      <motion.article className={`stack-card tone-${i}`} style={{ scale, top: `calc(${i} * 18px)` }}>
        <div className="stack-copy">
          <div className="stack-top">
            <span className="stack-num">0{i + 1}</span>
            <span className="stack-label"><Icon name={s.icon} size={16} /> {s.title}</span>
          </div>
          <h3>{serviceHome[s.slug]?.headline || s.hero.headline}</h3>
          <p>{serviceHome[s.slug]?.text || s.card}</p>
          <ul>
            {serviceHighlights[s.slug].map((h) => (
              <li key={h}><Icon name="check" size={15} stroke={2.4} /> {h}</li>
            ))}
          </ul>
          <Link to={`/services/${s.slug}`} className="stack-link">
            Explore {s.title.toLowerCase()} <Icon name="arrow" size={17} />
          </Link>
        </div>
        <div className="stack-art">
          <motion.div className="stack-art-bg" style={{ scale: artScale }} aria-hidden="true">
            {stock.serviceArt[s.slug] && <img className="stack-photo" src={stock.serviceArt[s.slug]} alt="" loading="lazy" />}
            <span className="art art-tint" />
          </motion.div>
          <div className="stack-visual">{Visual && <Visual />}</div>
        </div>
        <motion.span className="stack-dim" style={{ opacity: dim }} aria-hidden="true" />
      </motion.article>
    </div>
  );
}

/** Service cards that pin and stack on top of each other as you scroll. */
export default function StackedServices() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <div className="stack" ref={ref}>
      {services.map((s, i) => (
        <StackCard key={s.slug} s={s} i={i} n={services.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}
