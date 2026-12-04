import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import {
  seo, stock, testimonials, services, featuredServices, servicePhoto, industries, industryImages,
  steps, problems, caseStudy, faqGroups,
} from '../content/site.js';
import { SplitHeading } from '../components/motion.jsx';
import HeroShowcase from '../components/home/HeroShowcase.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Icon from '../components/Icon.jsx';
import VideoModal from '../components/VideoModal.jsx';
import PartnerStrip from '../components/PartnerStrip.jsx';
import SampleTag from '../components/SampleTag.jsx';
import Accordion from '../components/Accordion.jsx';

const ease = [0.22, 1, 0.36, 1];
const view = { once: true, margin: '0px 0px -8% 0px' };
const rise = (i, step = 0.06) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: view,
  transition: { duration: 0.5, delay: (i % 5) * step, ease },
});

// The six featured services; the rest are one click away under All services.
const coreServices = featuredServices;

const homeFaq = [faqGroups[0].items[1], faqGroups[1].items[0], faqGroups[2].items[0], faqGroups[0].items[0], faqGroups[3].items[0]];

function Head({ eyebrow, title, to, label, light }) {
  return (
    <div className={`hsec-head ${light ? 'is-light' : ''}`}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <SplitHeading as="h2" inView className="h2" text={title} />
      </div>
      {to && <Link to={to} className={`btn ${light ? 'btn-outline-light' : 'btn-ghost'}`}>{label} <Icon name="arrow" size={16} /></Link>}
    </div>
  );
}

/** Phone-only swipe rows: which card is showing, for the dots under the row. */
function useSwipe(count) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const onScroll = () => {
    const el = ref.current;
    if (!el?.firstElementChild) return;
    const step = el.firstElementChild.getBoundingClientRect().width + 12;
    setIndex(Math.min(count - 1, Math.round(el.scrollLeft / step)));
  };
  const go = (i) => {
    const el = ref.current;
    const card = el?.children[i];
    if (card) el.scrollTo({ left: card.offsetLeft - el.firstElementChild.offsetLeft, behavior: 'smooth' });
  };
  return { ref, index, onScroll, go, count };
}

function SwipeDots({ swipe, label, dark }) {
  return (
    <div className={`swipe-dots ${dark ? 'is-dark' : ''}`} role="tablist" aria-label={label}>
      {Array.from({ length: swipe.count }, (_, i) => (
        <button key={i} type="button" role="tab" aria-selected={i === swipe.index} aria-label={`${i + 1} of ${swipe.count}`} className={i === swipe.index ? 'on' : ''} onClick={() => swipe.go(i)} />
      ))}
    </div>
  );
}

export default function Home() {
  useSeo(seo.home);
  const [videoOpen, setVideoOpen] = useState(false);
  const fix = useSwipe(problems.length);
  const tst = useSwipe(testimonials.length);
  // Which industry row is open (-1 = none) and which photo is showing (stays on the last one opened).
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const toggleIndustry = (i) => { setActive((a) => (a === i ? -1 : i)); setShown(i); };
  return (
    <div className="home">
      <HeroShowcase onWatch={() => setVideoOpen(true)} />
      <PartnerStrip />

      {/* Services */}
      <section className="hsec">
        <div className="container">
          <Head eyebrow="Services" title="Everything your IT needs, from one team." to="/services" label={`All ${services.length} services`} />
          <div className="svc-grid">
            {coreServices.map((s, i) => (
              <motion.div key={s.slug} {...rise(i)}>
                <Link to={`/services/${s.slug}`} className="svc-card">
                  <span className="svc-photo"><img src={servicePhoto(s.slug)} alt="" loading="lazy" /></span>
                  <span className="svc-body">
                    <span className="svc-icon"><Icon name={s.icon} size={18} /></span>
                    <strong>{s.title}</strong>
                    <small>{s.menu}</small>
                    <span className="svc-more">Learn more <Icon name="arrow" size={14} /></span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="hsec">
        <div className="container">
          <Head eyebrow="How we work" title="From first call to fully managed in about a month." to="/about" label="About us" />
          <ol className="steps-row">
            <motion.span
              className="steps-line"
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={view}
              transition={{ duration: 1.2, ease }}
            />
            {steps.map((s, i) => (
              <motion.li key={s.title} className="step-card" {...rise(i, 0.15)}>
                <span className="step-dot">{String(i + 1).padStart(2, '0')}</span>
                <small>{s.when}</small>
                <strong>{s.title}</strong>
                <p>{s.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Industries */}
      <section className="hsec hsec-mist">
        <div className="container">
          <Head eyebrow="Industries" title="Built for the way your sector works." to="/industries" label="All industries" />
          <div className="hind">
            <ul className="hind-list">
              {industries.map((ind, i) => (
                <li key={ind.title} className={i === active ? 'on' : ''}>
                  <button type="button" className="hind-tab" aria-expanded={i === active} onClick={() => toggleIndustry(i)}>
                    <span className="hind-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="hind-name"><Icon name={ind.icon} size={18} /> {ind.title}</span>
                    <Icon name="chevron" size={16} className="hind-chev" />
                  </button>
                  <AnimatePresence initial={false}>
                    {i === active && (
                      <motion.div
                        className="hind-detail"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease }}
                      >
                        <p>{ind.short}</p>
                        <ul className="hind-work">
                          {ind.work.slice(0, 3).map((w) => <li key={w}><Icon name="check" size={13} stroke={2.6} /> {w}</li>)}
                        </ul>
                        <Link to={`/industries#industry-${i + 1}`} className="hind-more">How we help {ind.title.split(/[ ,]/)[0].toLowerCase()} teams <Icon name="arrow" size={15} /></Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
            <Link to={`/industries#industry-${shown + 1}`} className="hind-photo" aria-label={`Read about ${industries[shown].title}`}>
              <AnimatePresence initial={false}>
                <motion.img
                  key={shown}
                  src={industryImages[industries[shown].title]}
                  alt=""
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease }}
                />
              </AnimatePresence>
            </Link>
          </div>
        </div>
      </section>

      {/* Problems we fix */}
      <section className="hsec hsec-dark">
        <div className="container">
          <Head light eyebrow="What we fix" title="The problems we hear about most." to="/contact" label="Talk it through" />
          <div className="fix-grid swipe" ref={fix.ref} onScroll={fix.onScroll}>
            {problems.map((p, i) => (
              <motion.article key={p.title} className="fix-card" {...rise(i, 0.08)}>
                <span className="fix-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                <p className="fix-problem">{p.problem}</p>
                <div className="fix-answer">
                  <span><Icon name="check" size={14} stroke={2.6} /> How we fix it</span>
                  <p>{p.fix}</p>
                </div>
              </motion.article>
            ))}
          </div>
          <SwipeDots swipe={fix} label="Problems we fix" dark />
        </div>
      </section>

      {/* Case study */}
      <section className="hsec">
        <div className="container hcase">
          <motion.div className="hcase-photo" initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={view} transition={{ duration: 0.7, ease }}>
            <Link to={caseStudy.to} aria-label={`Read the case study: ${caseStudy.title}`}>
              <img src={caseStudy.image} alt="" loading="lazy" />
              <span className="hcase-client">{caseStudy.client}</span>
            </Link>
          </motion.div>
          <div className="hcase-body">
            <div className="quote-meta"><span>{caseStudy.label}</span><SampleTag /></div>
            <SplitHeading as="h2" inView className="h3" text={caseStudy.title} />
            <dl className="hcase-facts">
              <div><dt>Challenge</dt><dd>{caseStudy.challenge}</dd></div>
              <div><dt>Approach</dt><dd>{caseStudy.approach}</dd></div>
            </dl>
            <ul className="hcase-outcomes">
              {caseStudy.outcomes.map((o, i) => (
                <motion.li key={o} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ duration: 0.4, delay: 0.2 + i * 0.1, ease }}>
                  <Icon name="check" size={15} stroke={2.6} /> {o}
                </motion.li>
              ))}
            </ul>
            <Link to={caseStudy.to} className="hcase-more">Read the full case study <Icon name="arrow" size={16} /></Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="hsec hsec-mist">
        <div className="container">
          <Head eyebrow="Client stories" title="What clients say after the first month." />
          <div className="tst-grid swipe" ref={tst.ref} onScroll={tst.onScroll}>
            {testimonials.map((t, i) => (
              <motion.figure key={t.name} className="tst-card" {...rise(i, 0.1)}>
                <div className="tst-top"><Icon name="quote" size={22} /><SampleTag /></div>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <img src={t.avatar} alt="" loading="lazy" />
                  <span><strong>{t.name}</strong>{t.title}, {t.company}</span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
          <SwipeDots swipe={tst} label="Client stories" />
        </div>
      </section>

      {/* FAQ */}
      <section className="hsec">
        <div className="container hfaq">
          <div>
            <p className="eyebrow">Questions</p>
            <SplitHeading as="h2" inView className="h2" text="Before you get in touch." />
            <p className="faq-note">Short answers to what most people ask first.</p>
            <Link to="/faq" className="btn btn-ghost">All questions <Icon name="arrow" size={16} /></Link>
          </div>
          <Accordion items={homeFaq} />
        </div>
      </section>

      <CtaBand
        variant="photo"
        title="Let's talk about your IT."
        text="A 30-minute call, then written next steps. No obligation."
        label="Contact us"
      />
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} src={stock.heroVideo} poster={stock.heroPoster} />
    </div>
  );
}
