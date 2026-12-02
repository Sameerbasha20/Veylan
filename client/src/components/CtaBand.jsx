import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import Icon from './Icon.jsx';
import { Reveal } from './motion.jsx';

export default function CtaBand({
  title = 'Not sure where to start?',
  text = "Tell us what's slowing your team down. In 30 minutes we'll tell you what we'd fix first, and you can decide from there.",
  label = 'Book a free IT review',
  to = '/contact',
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-25, 35]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.94, 1]);

  return (
    <section className="section cta-section" ref={ref}>
      <div className="container">
        <motion.div className="cta-band" style={{ scale }}>
          <motion.div className="cta-ring" style={{ rotate }} aria-hidden="true" />
          <img src="/brand/mark-white.png" alt="" className="cta-mark" aria-hidden="true" />
          <Reveal className="cta-copy">
            <h2>{title}</h2>
            <p>{text}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <Link to={to} className="btn btn-white btn-lg">
              {label} <Icon name="arrow" size={18} />
            </Link>
          </Reveal>
        </motion.div>
      </div>
    </section>
  );
}
