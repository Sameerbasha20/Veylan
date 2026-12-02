// Shared motion building blocks used across the site.
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, useReducedMotion } from 'motion/react';

const ease = [0.22, 1, 0.36, 1];

/** Fade + rise into view once. */
export function Reveal({ as = 'div', delay = 0, y = 24, duration = 0.7, className, children, ...rest }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration, delay, ease }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Parent that staggers its <StaggerItem> children into view. */
export function Stagger({ as = 'div', className, children, gap = 0.08, delay = 0, ...rest }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

export function StaggerItem({ as = 'div', className, children, ...rest }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp className={className} variants={itemVariants} {...rest}>
      {children}
    </Comp>
  );
}

/**
 * Headline that reveals word by word from behind a mask.
 * Wrap words in *asterisks* to give them the accent colour.
 */
export function SplitHeading({ as = 'h1', text, className, delay = 0.1, stagger = 0.06, inView = false }) {
  const Tag = as;
  const words = text.split(' ');
  let accentOpen = false;
  const animateProps = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
    : { initial: 'hidden', animate: 'show' };
  return (
    <Tag className={className} aria-label={text.replace(/\*/g, '')}>
      <motion.span
        aria-hidden="true"
        style={{ display: 'inline' }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
        {...animateProps}
      >
        {words.map((w, i) => {
          // *phrase in asterisks* (one or more words) gets the accent colour.
          if (w.startsWith('*')) accentOpen = true;
          const accent = accentOpen;
          if (/\*[.,!?:]?$/.test(w)) accentOpen = false;
          const clean = w.replace(/\*/g, '');
          return (
            <span key={i}>
              <span className="word-mask">
                <motion.span
                  className={accent ? 'word accent' : 'word'}
                  variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 0.8, ease } } }}
                >
                  {clean}
                </motion.span>
              </span>
              {i < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
}

/** Number that counts up when scrolled into view. */
export function Counter({ to, from = 0, duration = 1.6, prefix = '', suffix = '', decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(reduced ? to : from);
  useEffect(() => {
    if (!inView) return;
    if (reduced) return setValue(to);
    const controls = animate(from, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: setValue });
    return () => controls.stop();
  }, [inView, reduced, from, to, duration]);
  return (
    <span ref={ref} className="counter">
      {prefix}
      {value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/** Infinite horizontal ticker. Content is duplicated for a seamless loop. */
export function Marquee({ items, reverse = false, speed = 40, renderItem, className = '' }) {
  const list = [...items, ...items];
  return (
    <div className={`marquee ${className}`} style={{ '--marquee-duration': `${speed}s` }}>
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
        {list.map((item, i) => (
          <div className="marquee-item" key={i} aria-hidden={i >= items.length ? 'true' : undefined}>
            {renderItem ? renderItem(item) : item}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Card with a soft light that follows the cursor. */
export function SpotlightCard({ as = 'div', className = '', children, ...rest }) {
  const Comp = as;
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <Comp className={`spotlight ${className}`} onMouseMove={onMove} {...rest}>
      {children}
    </Comp>
  );
}
