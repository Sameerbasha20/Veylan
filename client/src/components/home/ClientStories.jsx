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
          <Reveal className="case-card case-photo" y={50}>
            <img className="case-bg" src={caseStudy.image} alt="" loading="lazy" />
            <div className="case-over">
              <div className="case-tags">
                <span className="case-label">{caseStudy.label}</span>
                <SampleTag />
              </div>
              <div className="case-main">
                <p className="case-client">{caseStudy.client}</p>
                <h3>{caseStudy.title}</h3>
                <ul className="case-outcomes">
                  {caseStudy.outcomes.map((o) => <li key={o}><Icon name="check" size={15} stroke={2.4} /> {o}</li>)}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal className="quote-deck-wrap" y={50} delay={0.1}>
            <div className="quote-plain" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
              <div className="qd-top"><SampleTag /></div>
              <AnimatePresence mode="wait">
                <motion.figure key={testimonials[index].name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <blockquote>&ldquo;{testimonials[index].quote}&rdquo;</blockquote>
                  <figcaption>
                    <img src={testimonials[index].avatar} alt="" width="44" height="44" loading="lazy" />
                    <span><strong>{testimonials[index].name}</strong><small>{testimonials[index].title}, {testimonials[index].company}</small></span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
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
