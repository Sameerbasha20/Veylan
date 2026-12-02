import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import { seo, tools, stock } from '../content/site.js';
import { Reveal, SplitHeading, Marquee, Stagger, StaggerItem } from '../components/motion.jsx';
import HeroDeck from '../components/home/HeroDeck.jsx';
import FlipCards from '../components/home/FlipCards.jsx';
import StackedServices from '../components/home/StackedServices.jsx';
import Commitments from '../components/home/Commitments.jsx';
import ProcessTrack from '../components/home/ProcessTrack.jsx';
import IndustryPanels from '../components/home/IndustryPanels.jsx';
import ScrubText from '../components/ScrubText.jsx';
import CtaBand from '../components/CtaBand.jsx';
import HeroBackdrop from '../components/HeroBackdrop.jsx';
import Icon from '../components/Icon.jsx';
import VideoModal from '../components/VideoModal.jsx';
import PartnerStrip from '../components/PartnerStrip.jsx';
import ClientStories from '../components/home/ClientStories.jsx';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

const ease = [0.22, 1, 0.36, 1];

const practices = [
  { icon: 'compass', title: 'Advise', text: 'IT strategy, roadmaps and budgets aligned with where the business is heading.' },
  { icon: 'server', title: 'Operate', text: 'Day-to-day management, monitoring and support of devices, users and infrastructure.' },
  { icon: 'shield', title: 'Protect', text: 'Security, backup and compliance built into everything we run, not added later.' },
  { icon: 'flow', title: 'Build', text: 'Cloud migrations, integrations and automation delivered against a fixed scope and price.' },
];

export default function Home() {
  useSeo(seo.home);
  return (
    <div className="home">
      <Hero />
      <PartnerStrip />
      <WhoWeAre />
      <WhatWeDo />
      <ProcessTrack
        heading={
          <div className="track-title">
            <Reveal as="p" className="eyebrow light">How we work</Reveal>
            <SplitHeading as="h2" inView className="h2" text="A clear path from first meeting to *fully managed*" />
          </div>
        }
      />
      <Challenges />
      <ClientStories />
      <Industries />
      <CtaBand
        title="Let's talk about your IT."
        text="Book a consultation with our team. We'll review your current environment and outline practical next steps, in writing and with no obligation."
        label="Book a consultation"
      />
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const copyY = useTransform(scrollYProgress, [0, 0.6], [0, -120]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const spread = useTransform(scrollYProgress, [0, 0.6], [1, 1.06]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const reduced = usePrefersReducedMotion();
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="hx" ref={ref}>
      {/* Stock background video (Mixkit, free commercial licence). Replace with the client's footage. */}
      <motion.div className="hx-video-wrap" style={{ scale: videoScale }} aria-hidden="true">
        <video className="hx-video" src={stock.heroVideo} poster={stock.heroPoster} autoPlay={!reduced} muted loop playsInline preload="auto" />
      </motion.div>
      <div className="hx-video-shade" aria-hidden="true" />
      <HeroBackdrop />
      <motion.div className="container hx-copy" style={{ y: copyY, opacity: copyOpacity }}>
        <motion.p className="hero-badge" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
          <span className="pulse-dot" /> IT consulting and managed services
        </motion.p>
        <SplitHeading as="h1" className="hx-title" text="Technology your business can *depend on.*" delay={0.15} stagger={0.06} />
        <motion.p className="hx-sub" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease }}>
          Veylan Systems designs, secures and supports the technology growing organizations rely on, from everyday help desk support to cloud, cybersecurity and long-term IT strategy.
        </motion.p>
        <motion.div className="hero-actions center" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.75, ease }}>
          <Link to="/contact" className="btn btn-primary btn-lg">Book a consultation <Icon name="arrow" size={18} /></Link>
          <button type="button" className="btn btn-outline-light btn-lg watch-btn" onClick={() => setVideoOpen(true)}>
            <span className="play-dot"><Icon name="play" size={14} /></span> Watch the overview
          </button>
        </motion.div>
      </motion.div>

      <div className="hx-deck">
        <HeroDeck scrollSpread={spread} />
      </div>

      <div className="container hx-commits">
        <Reveal as="p" className="hx-commits-label">Our service commitments</Reveal>
        <Commitments />
      </div>
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} src={stock.heroVideo} poster={stock.heroPoster} />
    </section>
  );
}

function WhoWeAre() {
  return (
    <section className="section hs who">
      <div className="container who-grid">
        <div className="who-copy">
          <Reveal as="p" className="eyebrow">Who we are</Reveal>
          <ScrubText
            className="why-statement"
            text="We are an IT consulting and managed services partner for organizations that cannot afford downtime, security gaps or technology that holds them back."
          />
          <Reveal as="p" className="lead who-lead" delay={0.1}>
            Our team works as an extension of yours. We take responsibility for the full environment, explain decisions in plain terms and measure ourselves on one thing: technology that lets your people do their best work.
          </Reveal>
          <Reveal delay={0.15}>
            <Link to="/about" className="text-link">More about Veylan Systems <Icon name="arrow" size={16} /></Link>
          </Reveal>
          <Reveal className="who-photo" delay={0.1} y={40}>
            <img src={stock.whoWeAre} alt="Veylan consultants working with a client team" loading="lazy" />
            <span className="who-photo-card"><span className="pulse-dot" /> One team for your entire environment</span>
          </Reveal>
        </div>
        <Stagger className="practice-grid" gap={0.1}>
          {practices.map((p, i) => (
            <StaggerItem key={p.title} className="practice">
              <span className="practice-num">0{i + 1}</span>
              <span className="why2-icon"><Icon name={p.icon} size={22} /></span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function WhatWeDo() {
  return (
    <section className="section hs hs-alt services-stack" id="services">
      <div className="container">
        <div className="section-head split">
          <div>
            <Reveal as="p" className="eyebrow">What we do</Reveal>
            <SplitHeading as="h2" inView text="End-to-end IT services under *one partner*" className="h2" />
          </div>
          <div>
            <Reveal as="p" className="lead" delay={0.1}>
              From the help desk to the boardroom, we manage, secure and improve the technology your organization runs on. Engage us for the full environment or for a single, clearly scoped project.
            </Reveal>
            <Reveal delay={0.15}>
              <Link to="/services" className="text-link">View all ten services <Icon name="arrow" size={16} /></Link>
            </Reveal>
          </div>
        </div>
        <div className="hs-tools" aria-label="Platforms we support">
          <Marquee items={tools} speed={40} renderItem={(t) => <span className="tool">{t}</span>} />
        </div>
        <StackedServices />
      </div>
    </section>
  );
}

function Challenges() {
  return (
    <section className="section hs problems">
      <div className="container">
        <div className="section-head split">
          <div>
            <Reveal as="p" className="eyebrow">Challenges we solve</Reveal>
            <SplitHeading as="h2" inView text="Where growing organizations *get stuck*" className="h2" />
          </div>
          <Reveal as="p" className="lead" delay={0.1}>
            These are the issues we are most often asked to resolve. Hover or tap a card to see how we approach each one.
          </Reveal>
        </div>
        <FlipCards />
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="section hs hs-alt industries-sec">
      <div className="container">
        <div className="section-head split">
          <div>
            <Reveal as="p" className="eyebrow">Industries we serve</Reveal>
            <SplitHeading as="h2" inView text="Sector experience where *downtime* costs the most" className="h2" />
          </div>
          <Reveal delay={0.1}>
            <Link to="/industries" className="btn btn-ghost">All industries <Icon name="arrow" size={16} /></Link>
          </Reveal>
        </div>
        <IndustryPanels />
      </div>
    </section>
  );
}
