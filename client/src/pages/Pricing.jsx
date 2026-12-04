import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo.js';
import { seo, plans, pricingFaq } from '../content/site.js';
import { motion } from 'motion/react';
import CtaBand from '../components/CtaBand.jsx';
import Accordion from '../components/Accordion.jsx';
import Icon from '../components/Icon.jsx';
import { Reveal, Stagger, StaggerItem, SpotlightCard, SplitHeading } from '../components/motion.jsx';
import Commitments from '../components/home/Commitments.jsx';

export default function Pricing() {
  useSeo(seo.pricing);
  return (
    <>
      <section className="px-hero">
        <div className="container px-head">
          <motion.p className="px-kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>Pricing</motion.p>
          <SplitHeading as="h1" className="px-title" text="Simple monthly plans. *No long contracts.*" delay={0.1} />
          <motion.p className="px-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35 }}>
            Priced per person, per month. Projects such as migrations or custom builds are quoted separately, at a fixed price agreed before we start.
          </motion.p>
          <motion.ul className="px-facts" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.5 } } }}>
            {['Per user, per month', '30 days notice to cancel', 'Fixed-price projects'].map((t) => (
              <motion.li key={t} variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}><Icon name="check" size={14} stroke={2.6} /> {t}</motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
      <section className="section pricing-section px-plans">
        <div className="container">
          <Stagger className="plans" gap={0.1}>
            {plans.map((p) => (
              <StaggerItem key={p.name} className={`plan-wrap ${p.featured ? 'featured' : ''}`}>
                <div className={p.featured ? 'plan-glow' : 'plan-plain'}>
                <SpotlightCard className={`plan ${p.featured ? 'featured' : ''}`}>
                  <div className="plan-head">
                    <h2 className="h3">{p.name}</h2>
                    {p.badge && <span className="pill pill-blue">{p.badge}</span>}
                  </div>
                  <p className="plan-blurb">{p.blurb}</p>
                  <div className="price">{p.price} <small>{p.unit}</small></div>
                  <ul>
                    {p.features.map((f) => (
                      <li key={f}><Icon name="check" size={16} stroke={2.4} /> {f}</li>
                    ))}
                  </ul>
                  <Link to="/contact" className={`btn ${p.featured ? 'btn-primary' : 'btn-ghost'} btn-block`}>{p.cta}</Link>
                </SpotlightCard>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal as="p" className="fineprint">
            Not sure which plan fits? <Link to="/contact" className="inline-link">Book a call</Link> and we'll recommend one after looking at your setup.
            <br />
            Hardware, software licences and on-site work outside the Dallas–Fort Worth area are billed separately. Prices shown are indicative.
          </Reveal>
        </div>
      </section>
      <section className="section section-dark commits-band">
        <div className="container">
          <div className="section-head split">
            <div>
              <Reveal as="p" className="eyebrow light">Every plan comes with</Reveal>
              <SplitHeading as="h2" inView className="h2" text="Promises we put *in writing*" />
            </div>
            <Reveal as="p" className="lead" delay={0.1}>Whichever plan you choose, these stay the same.</Reveal>
          </div>
          <Commitments />
        </div>
      </section>
      <section className="section section-mist">
        <div className="container faq-split">
          <div>
            <Reveal as="p" className="eyebrow">Pricing FAQ</Reveal>
            <Reveal as="h2" className="h2">Good questions to ask</Reveal>
          </div>
          <Reveal delay={0.1}><Accordion items={pricingFaq} /></Reveal>
        </div>
      </section>
      <CtaBand
        variant="quote"
        title="Need something that doesn't fit a plan?"
        text="Projects, part-time cover or a mix of services. Tell us what you need and we'll send a fixed quote."
        label="Get a custom quote"
      />
    </>
  );
}
