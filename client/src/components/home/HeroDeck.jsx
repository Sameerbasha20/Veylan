import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { featuredServices as services, stock } from '../../content/site.js';
import Icon from '../Icon.jsx';

/**
 * A hand of service cards that deals itself out on load, fans apart on hover
 * and follows the cursor in 3D. On small screens it becomes a swipeable row.
 */
export default function HeroDeck({ scrollSpread }) {
  const wrapRef = useRef(null);
  const [width, setWidth] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1200));
  const [hovered, setHovered] = useState(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -5]), { stiffness: 90, damping: 18 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 90, damping: 18 });

  useEffect(() => {
    const el = wrapRef.current;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const compact = width < 720;
  const n = services.length;
  const cardW = Math.min(200, Math.max(150, width / 6.7));
  const step = cardW * 0.86;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); setHovered(null); };

  return (
    <div ref={wrapRef} className={`deck ${compact ? 'compact' : ''}`} style={{ '--cw': `${cardW}px` }} onMouseMove={compact ? undefined : onMove} onMouseLeave={onLeave}>
      <motion.div className="deck-plane" style={compact ? undefined : { rotateX: rotX, rotateY: rotY, scale: scrollSpread }}>
        {services.map((s, i) => {
          const o = i - (n - 1) / 2;
          let x = o * step;
          let y = o * o * 9;
          let rotate = o * 5.5;
          if (hovered !== null && hovered !== i) x += Math.sign(i - hovered) * 26;
          if (hovered === i) { y -= 46; rotate = 0; }
          return (
            <motion.div
              key={s.slug}
              className={`deck-card tone-${i}`}
              style={{ zIndex: hovered === i ? 20 : i + 1 }}
              initial={compact ? { opacity: 0, y: 40 } : { opacity: 0, x: 0, y: 220, rotate: 0, scale: 0.9 }}
              animate={compact ? { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 } : { opacity: 1, x, y, rotate, scale: hovered === i ? 1.07 : 1 }}
              transition={{
                type: 'spring', stiffness: 140, damping: 18, mass: 0.9,
                delay: hovered === null ? (compact ? 0.5 : 0.75) + i * 0.07 : 0,
              }}
              onHoverStart={() => !compact && setHovered(i)}
            >
              <Link to={`/services/${s.slug}`} className="deck-link" onFocus={() => !compact && setHovered(i)} onBlur={() => setHovered(null)}>
                <div className="deck-art" aria-hidden="true">
                  {stock.serviceArt[s.slug] && <img className="deck-photo" src={stock.serviceArt[s.slug]} alt="" loading="eager" />}
                  <span className="art art-tint" />
                  <span className="deck-icon"><Icon name={s.icon} size={30} stroke={1.6} /></span>
                </div>
                <div className="deck-body">
                  <span className="deck-num">0{i + 1}</span>
                  <strong>{s.title}</strong>
                  <small>{s.menu}</small>
                  <span className="deck-go" aria-hidden="true"><Icon name="arrowUpRight" size={16} /></span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
