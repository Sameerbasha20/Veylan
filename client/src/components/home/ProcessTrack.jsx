import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { steps } from '../../content/site.js';
import Icon from '../Icon.jsx';

const stepIcons = ['phone', 'search', 'spark', 'shield'];

function useIsDesktop() {
  const q = '(min-width: 901px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)';
  const [ok, setOk] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setOk(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return ok;
}

/** Vertical scroll drives a horizontal track of step cards (pinned on desktop). */
export default function ProcessTrack({ heading }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);
  const desktop = useIsDesktop();

  useLayoutEffect(() => {
    if (!desktop) { setDistance(0); return; }
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth + 56));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [desktop]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section
      ref={sectionRef}
      className={`track-section ${desktop ? 'is-pinned' : ''}`}
      style={desktop ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className="track-sticky">
        <div className="container track-head">
          {heading}
          {desktop && (
            <div className="track-progress" aria-hidden="true"><motion.i style={{ scaleX: bar }} /></div>
          )}
        </div>
        <motion.div className="track" ref={trackRef} style={desktop ? { x } : undefined}>
          {steps.map((s, i) => (
            <motion.article
              key={s.title}
              className="track-card"
              initial={{ opacity: 0, y: 60, rotate: 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', stiffness: 100, damping: 18, delay: desktop ? i * 0.08 : 0 }}
            >
              <div className="track-card-top">
                <span className="track-big" aria-hidden="true">0{i + 1}</span>
                <span className="track-when">{s.when}</span>
              </div>
              <span className="track-icon"><Icon name={stepIcons[i]} size={24} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="track-line" aria-hidden="true" />
            </motion.article>
          ))}
          <motion.article
            className="track-card track-cta"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 100, damping: 18 }}
          >
            <img src="/brand/mark-white.png" alt="" width="64" height="31" />
            <h3>Most clients are fully set up within a month.</h3>
            <Link to="/contact" className="btn btn-white">Book a consultation <Icon name="arrow" size={17} /></Link>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
