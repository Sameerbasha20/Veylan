import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import { seo, stock, testimonials, services, servicePhoto, industries, industryImages } from '../content/site.js';
import { Reveal, SplitHeading } from '../components/motion.jsx';
import HeroShowcase from '../components/home/HeroShowcase.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Icon from '../components/Icon.jsx';
import VideoModal from '../components/VideoModal.jsx';
import PartnerStrip from '../components/PartnerStrip.jsx';
import SampleTag from '../components/SampleTag.jsx';

const ease = [0.22, 1, 0.36, 1];
const rise = (i) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -8% 0px' },
  transition: { duration: 0.5, delay: (i % 5) * 0.05, ease },
});

export default function Home() {
  useSeo(seo.home);
  const [videoOpen, setVideoOpen] = useState(false);
  const t = testimonials[0];
  return (
    <div className="home">
      <HeroShowcase onWatch={() => setVideoOpen(true)} />
      <PartnerStrip />

      <section className="hsec">
        <div className="container">
          <div className="hsec-head">
            <div>
              <p className="eyebrow">Services</p>
              <SplitHeading as="h2" inView className="h2" text="Everything your IT needs, from one team." />
            </div>
            <Link to="/services" className="btn btn-ghost">All services <Icon name="arrow" size={16} /></Link>
          </div>
          <div className="svc-grid">
            {services.map((s, i) => (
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

      <section className="hsec hsec-mist">
        <div className="container">
          <div className="hsec-head">
            <div>
              <p className="eyebrow">Industries</p>
              <SplitHeading as="h2" inView className="h2" text="Built for the way your sector works." />
            </div>
            <Link to="/industries" className="btn btn-ghost">All industries <Icon name="arrow" size={16} /></Link>
          </div>
          <div className="ind-grid">
            {industries.map((ind, i) => (
              <motion.div key={ind.title} {...rise(i)}>
                <Link to={`/industries#industry-${i + 1}`} className="ind-card">
                  <img src={industryImages[ind.title]} alt="" loading="lazy" />
                  <span className="ind-shade" aria-hidden="true" />
                  <span className="ind-body">
                    <span className="ind-icon"><Icon name={ind.icon} size={18} /></span>
                    <strong>{ind.title}</strong>
                    <small>{ind.short}</small>
                    <span className="ind-tags">{ind.work.slice(0, 3).map((w) => <em key={w}>{w}</em>)}</span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="hsec">
        <div className="container quote-grid">
          <Reveal className="quote-photo" y={20}>
            <img src={stock.whoWeAre} alt="" loading="lazy" />
          </Reveal>
          <Reveal className="quote-body" delay={0.1}>
            <div className="quote-meta"><span>Client story</span><SampleTag /></div>
            <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
            <p className="quote-by"><strong>{t.name}</strong> {t.title}, {t.company}</p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Let's talk about your IT."
        text="A 30-minute call, then written next steps. No obligation."
        label="Contact us"
      />
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} src={stock.heroVideo} poster={stock.heroPoster} />
    </div>
  );
}
