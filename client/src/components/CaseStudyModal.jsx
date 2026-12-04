import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useLenis } from 'lenis/react';
import { caseStudy } from '../content/site.js';
import SampleTag from './SampleTag.jsx';
import Icon from './Icon.jsx';

const ease = [0.22, 1, 0.36, 1];

/** Full case study in a pop-up. Closes with the X button, the Escape key or a click outside. */
export default function CaseStudyModal({ open, onClose }) {
  const lenis = useLenis();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.activeElement;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    lenis?.stop();
    const t = setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      lenis?.start();
      prev?.focus?.();
    };
  }, [open, onClose, lenis]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="csm-backdrop"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            className="csm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="csm-title"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease }}
          >
            <button ref={closeRef} type="button" className="csm-close" onClick={onClose} aria-label="Close case study">
              <Icon name="close" size={20} />
            </button>
            <div className="csm-photo"><img src={caseStudy.image} alt="" /></div>
            <div className="csm-body">
              <p className="csm-label">{caseStudy.label} · {caseStudy.industry} <SampleTag /></p>
              <h2 id="csm-title">{caseStudy.title}</h2>
              <p className="csm-client">{caseStudy.client}</p>
              <div className="csm-facts">
                <div><h3>The challenge</h3><p>{caseStudy.challenge}</p></div>
                <div><h3>What we did</h3><p>{caseStudy.approach}</p></div>
              </div>
              <h3 className="csm-out-title">The result</h3>
              <ul className="csm-outcomes">
                {caseStudy.outcomes.map((o) => (
                  <li key={o}><span><Icon name="check" size={14} stroke={2.6} /></span> {o}</li>
                ))}
              </ul>
              <div className="csm-actions">
                <Link to="/contact" className="btn btn-primary" onClick={onClose}>Talk about a similar project <Icon name="arrow" size={16} /></Link>
                <Link to="/insights?topic=Case%20studies" className="btn btn-ghost" onClick={onClose}>More case studies</Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
