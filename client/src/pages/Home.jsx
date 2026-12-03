import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo.js';
import { seo, stock, testimonials } from '../content/site.js';
import { Reveal, SplitHeading, Stagger, StaggerItem } from '../components/motion.jsx';
import HeroShowcase from '../components/home/HeroShowcase.jsx';
import ServiceTabs from '../components/home/ServiceTabs.jsx';
import IndustryPanels from '../components/home/IndustryPanels.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Icon from '../components/Icon.jsx';
import VideoModal from '../components/VideoModal.jsx';
import PartnerStrip from '../components/PartnerStrip.jsx';
import SampleTag from '../components/SampleTag.jsx';

const proof = [
  { n: '1 hour', label: 'Critical response', text: 'Priority incidents picked up within the hour, day or night.' },
  { n: '24/7', label: 'Monitoring', text: 'Devices, servers and network watched around the clock.' },
  { n: '30 days', label: 'Notice to leave', text: 'Month-to-month. No long contracts to lock you in.' },
];

export default function Home() {
  useSeo(seo.home);
  const [videoOpen, setVideoOpen] = useState(false);
  const t = testimonials[0];
  return (
    <div className="home">
      <HeroShowcase onWatch={() => setVideoOpen(true)} />
      <PartnerStrip />

      <section className="section proof">
        <div className="container">
          <div className="section-head center">
            <SplitHeading as="h2" inView className="h2" text="Proof, not promises." />
            <Reveal as="p" className="lead" delay={0.1}>Commitments written into every agreement.</Reveal>
          </div>
          <Stagger className="proof-grid" gap={0.1}>
            {proof.map((p) => (
              <StaggerItem key={p.label} className="proof-item">
                <strong>{p.n}</strong>
                <span>{p.label}</span>
                <p>{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section show">
        <div className="container">
          <div className="section-head center">
            <SplitHeading as="h2" inView className="h2" text="Everything your IT needs, from one team." />
            <Reveal as="p" className="lead" delay={0.1}>Start with one service or hand us the whole environment.</Reveal>
          </div>
          <ServiceTabs />
        </div>
      </section>

      <section className="statement">
        <div className="container statement-inner">
          <Reveal as="h2" className="statement-title">Monitor. Protect. Support.</Reveal>
          <Reveal as="p" className="statement-sub" delay={0.1}>Problems fixed before your team notices, and real people to call when they do.</Reveal>
          <Reveal delay={0.15}>
            <Link to="/about" className="btn btn-white">How we work <Icon name="arrow" size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section quote-sec">
        <div className="container quote-grid">
          <Reveal className="quote-photo" y={30}>
            <img src={stock.whoWeAre} alt="" loading="lazy" />
          </Reveal>
          <Reveal className="quote-body" delay={0.1}>
            <div className="quote-meta"><span>Client story</span><SampleTag /></div>
            <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
            <p className="quote-by"><strong>{t.name}</strong> {t.title}, {t.company}</p>
          </Reveal>
        </div>
      </section>

      <section className="section industries-sec">
        <div className="container">
          <div className="section-head split">
            <SplitHeading as="h2" inView text="Built for the way your sector works." className="h2" />
            <Reveal delay={0.1}>
              <Link to="/industries" className="btn btn-ghost">All industries <Icon name="arrow" size={16} /></Link>
            </Reveal>
          </div>
          <IndustryPanels />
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
