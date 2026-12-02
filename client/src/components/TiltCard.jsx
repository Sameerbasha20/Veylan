import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react';

/** Card that tilts toward the cursor with a moving glare highlight. */
export default function TiltCard({ className = '', children, max = 10, ...rest }) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 160, damping: 16 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 160, damping: 16 });
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgba(255,255,255,0.55), transparent 45%)`;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => { px.set(0.5); py.set(0.5); };

  return (
    <div className="tilt-persp">
      <motion.div className={`tilt ${className}`} style={{ rotateX, rotateY }} onMouseMove={onMove} onMouseLeave={reset} {...rest}>
        {children}
        <motion.span className="tilt-glare" style={{ background: glare }} aria-hidden="true" />
      </motion.div>
    </div>
  );
}
