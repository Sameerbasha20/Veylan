import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <span className="scrub-word">
      <motion.span style={{ opacity }}>{children}</motion.span>{' '}
    </span>
  );
}

/** Paragraph whose words light up one by one as it scrolls through the viewport. */
export default function ScrubText({ text, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={`scrub-text ${className}`} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const start = i / words.length;
          return (
            <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>
              {w}
            </Word>
          );
        })}
      </span>
    </p>
  );
}
