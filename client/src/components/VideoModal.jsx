import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import Icon from './Icon.jsx';

const ease = [0.22, 1, 0.36, 1];

/** Full-screen video player. The source is a placeholder clip until the client supplies a real overview video. */
export default function VideoModal({ open, onClose, src = '/media/hero-loop.mp4', poster = '/media/hero-poster.jpg', title = 'Veylan Systems overview' }) {
  const videoRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.documentElement.classList.add('no-scroll');
    requestAnimationFrame(() => closeRef.current?.focus());
    return () => { window.removeEventListener('keydown', onKey); document.documentElement.classList.remove('no-scroll'); };
  }, [open, onClose]);

  // Rendered at the end of <body> so it always sits above the header and page sections.
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="vmodal-scrim" onMouseDown={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <motion.div
            className="vmodal"
            role="dialog"
            aria-label={title}
            onMouseDown={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.18 } }}
            transition={{ duration: 0.4, ease }}
          >
            <button ref={closeRef} type="button" className="vmodal-close" onClick={onClose} aria-label="Close video"><Icon name="close" size={20} /></button>
            <video ref={videoRef} src={src} poster={poster} controls autoPlay playsInline />
            <p className="vmodal-note">Placeholder video. The client's overview video goes here.</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
