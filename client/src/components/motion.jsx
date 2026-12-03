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
 * Headline that fades in as one piece (no word-by-word effects).
 * Wrap words in *asterisks* to set them in the accent style.
 */
export function SplitHeading({ as = 'h1', text, className, delay = 0, inView = false }) {
  const Tag = motion[as] || motion.h2;
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  const show = inView
    ? { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '0px 0px -10% 0px' } }
    : { animate: { opacity: 1, y: 0 } };
  return (
    <Tag className={className} initial={{ opacity: 0, y: 12 }} transition={{ duration: 0.6, delay, ease }} {...show}>
      {parts.map((p, i) => (p.startsWith('*') ? <em key={i} className="hl">{p.slice(1, -1)}</em> : p))}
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

/** Static row of items (was a scrolling ticker; kept the name so callers don't change). */
export function Marquee({ items, renderItem, className = '' }) {
  return (
    <ul className={`static-row ${className}`}>
      {items.map((item, i) => <li key={i}>{renderItem ? renderItem(item) : item}</li>)}
    </ul>
  );
}

/** Plain card wrapper (the cursor spotlight effect was removed). */
export function SpotlightCard({ as = 'div', className = '', children, ...rest }) {
  const Comp = as;
  return <Comp className={className} {...rest}>{children}</Comp>;
}
