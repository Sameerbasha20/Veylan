import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { testimonials, caseStudy } from '../../content/site.js';
import { Reveal, SplitHeading } from '../motion.jsx';
import SampleTag from '../SampleTag.jsx';
import Icon from '../Icon.jsx';

const ease = [0.22, 1, 0.36, 1];

/** A stacked deck of testimonial cards that cycles automatically, plus a case study card. */
export default function ClientStories() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const next = () => setIndex((i) => (i + 1) % n);
  const prev = () => setIndex((i) => (i - 1 + n) % n);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(next, 6500);
    return () => clearInterval(id);
  }, [paused, n]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="section stories">
      <div className="container">
        <div className="section-head split">
          <div>
            <Reveal as="p" className="eyebrow">Client stories</Reveal>
            <SplitHeading as="h2" inView className="h2" text="Results our clients *can see*" />
          </div>
          <Reveal as="p" className="lead" delay={0.1}>
            What changes when one accountable partner runs the whole environment, in our clients' words.
          </Reveal>
        </div>

        <div className="stories-grid">
          <Reveal className="case-card" y={50}>
            <div className="case-img">
              <img src={caseStudy.image} alt="" loading="lazy" />
              <span className="case-label">{caseStudy.label}</span>
              <SampleTag className="on-img" />
            </div>
            <div className="case-body">
              <p className="case-client">{caseStudy.client}</p>
              <h3>{caseStudy.title}</h3>
              <div className="case-cols">
                <div><p className="mini-label">Challenge</p><p>{caseStudy.challenge}</p></div>
                <div><p className="mini-label">Approach</p><p>{caseStudy.approach}</p></div>
              </div>
              <ul className="case-outcomes">
                {caseStudy.outcomes.map((o) => <li key={o}><Icon name="check" size={15} stroke={2.4} /> {o}</li>)}
              </ul>
            </div>
          </Reveal>

          <Reveal className="quote-deck-wrap" y={50} delay={0.1}>
            <div className="quote-deck" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
              {testimonials.map((t, i) => {
                const pos = (i - index + n) % n; // 0 = front
                return (
                  <motion.figure
                    key={t.name}
                    className="quote-card-deck"
                    aria-hidden={pos !== 0}
                    animate={{ y: pos * 18, scale: 1 - pos * 0.05, rotate: pos === 0 ? 0 : pos % 2 ? 2.5 : -2.5, opacity: pos > 2 ? 0 : 1 - pos * 0.18, zIndex: n - pos }}
                    transition={{ duration: 0.6, ease }}
                    drag={pos === 0 ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.6}
                    onDragEnd={(_, info) => { if (info.offset.x < -70) next(); else if (info.offset.x > 70) prev(); }}
                  >
                    <div className="qd-top">
                      <Icon name="quote" size={34} className="qd-mark" />
                      <SampleTag />
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.blockquote key={t.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
                        {t.quote}
                      </motion.blockquote>
                    </AnimatePresence>
                    <figcaption>
                      <img src={t.avatar} alt="" width="48" height="48" loading="lazy" />
                      <span><strong>{t.name}</strong><small>{t.title}, {t.company}</small></span>
                    </figcaption>
                  </motion.figure>
                );
              })}
            </div>
            <div className="deck-controls">
              <button type="button" className="deck-btn" onClick={prev} aria-label="Previous testimonial"><Icon name="arrow" size={18} className="flip-x" /></button>
              <div className="deck-dots" role="tablist" aria-label="Choose testimonial">
                {testimonials.map((t, i) => (
                  <button key={t.name} type="button" role="tab" aria-selected={i === index} aria-label={`Testimonial ${i + 1}`} className={i === index ? 'on' : ''} onClick={() => setIndex(i)} />
                ))}
              </div>
              <button type="button" className="deck-btn" onClick={next} aria-label="Next testimonial"><Icon name="arrow" size={18} /></button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
