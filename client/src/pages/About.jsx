import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import { seo, company, founder, team, stock } from '../content/site.js';
import CtaBand from '../components/CtaBand.jsx';
import SampleTag from '../components/SampleTag.jsx';
import { usePartners } from '../components/PartnerStrip.jsx';
import { Reveal, Stagger, StaggerItem, SplitHeading } from '../components/motion.jsx';
import TiltCard from '../components/TiltCard.jsx';
import Icon from '../components/Icon.jsx';

const aboutStats = [
  ['1 hour', 'Response when the whole office is down'],
  ['24/7', 'Critical support on the Business plan'],
  ['30 days', 'Notice to leave. No long contracts'],
  ['One team', 'For devices, cloud, security and strategy'],
];

const values = [
  ['monitor', 'Show the work', 'Clients should see what we do, not just receive an invoice for it.'],
  ['search', 'Fix the cause', 'If something keeps breaking, we find out why instead of resetting it every week.'],
  ['spark', 'Everyday language', "We explain problems in plain words and won't push hardware you don't need."],
  ['clock', 'No lock-in', "Month-to-month plans. If we stop being useful, you're free to go."],
];

export default function About() {
  useSeo(seo.about);
  const { hash } = useLocation();
  const partners = usePartners();
  const photoRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  // Deep link from the menu: /about#partners
  useEffect(() => {
    if (hash !== '#partners' || !partners.length) return;
    const t = setTimeout(() => document.getElementById('partners')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
    return () => clearTimeout(t);
  }, [hash, partners.length]);

  const types = [...new Set(partners.map((p) => p.type))];

  return (
    <>
      <section className="ax-hero">
        <div className="container ax-grid">
          <div className="ax-copy">
            <motion.p className="ax-kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              About Veylan Systems
            </motion.p>
            <SplitHeading as="h1" className="ax-title" text="IT people who'd rather *fix things* than sell things." delay={0.1} />
            <motion.p className="ax-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}>
              {`An IT consulting and managed services company based in ${company.location}, looking after everything from the laptop on the front desk to the cloud systems behind your website.`}
            </motion.p>
          </div>
          <div className="ax-photos">
            <motion.div className="ax-photo ax-photo-main" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }}>
              <img src={stock.aboutTeam} alt="The Veylan Systems team at work" />
            </motion.div>
            <motion.div className="ax-photo ax-photo-small" initial={{ opacity: 0, y: 40, rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: -3 }} transition={{ duration: 0.9, delay: 0.45 }}>
              <img src={stock.whoWeAre} alt="" />
            </motion.div>
            <motion.div className="ax-badge" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.8 }}>
              <span className="pulse-dot" /> Based in {company.location}
            </motion.div>
          </div>
        </div>
        <div className="container">
          <motion.dl className="ax-stats" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.7 } } }}>
            {aboutStats.map(([n, l]) => (
              <motion.div key={l} variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}>
                <dt>{n}</dt><dd>{l}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </section>

      <section className="section founder">
        <div className="container founder-grid">
          <div className="founder-photo" ref={photoRef}>
            <motion.img src={founder.photo} alt={`${founder.name}, ${founder.title}`} style={{ y: photoY }} loading="lazy" />
            <SampleTag className="on-img" />
          </div>
          <div>
            <Reveal as="p" className="eyebrow">Why we started</Reveal>
            <SplitHeading as="h2" inView className="h2" text="Built to be the IT partner we *wished existed*" />
            {founder.story.map((p, i) => <Reveal key={i} as="p" className="lead founder-p" delay={0.08 * (i + 1)}>{p}</Reveal>)}
            <Reveal className="founder-sign" delay={0.25}>
              <strong>{founder.name}</strong>
              <span>{founder.title}</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-head split">
            <div>
              <Reveal as="p" className="eyebrow light">What we believe</Reveal>
              <SplitHeading as="h2" inView className="h2" text="How we *work*" />
            </div>
            <Reveal as="p" className="lead" delay={0.1}>Four things that shape every client relationship.</Reveal>
          </div>
          <div className="why2-grid">
            {values.map(([icon, title, text], i) => (
              <Reveal key={title} delay={i * 0.08} y={40}>
                <TiltCard className="why2-card">
                  <span className="why2-num" aria-hidden="true">0{i + 1}</span>
                  <span className="why2-icon"><Icon name={icon} size={24} /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section team-section">
        <div className="container">
          <div className="section-head split">
            <div>
              <Reveal as="p" className="eyebrow">Our team</Reveal>
              <SplitHeading as="h2" inView className="h2" text="The people behind *your IT*" />
            </div>
            <Reveal as="p" className="lead" delay={0.1}>A small senior team, so you deal with the same people who know your environment.</Reveal>
          </div>
          <Stagger className="team-grid" gap={0.08}>
            {team.map((m) => (
              <StaggerItem key={m.name} className="team-card">
                <div className="team-photo">
                  <img src={m.photo} alt={`${m.name}, ${m.title}`} loading="lazy" />
                  <SampleTag className="on-img" />
                  <p className="team-bio">{m.bio}</p>
                </div>
                <strong>{m.name}</strong>
                <span>{m.title}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="office-band">
        <img src={stock.office} alt="Veylan Systems office" loading="lazy" />
        <div className="container office-card-wrap">
          <Reveal className="office-card">
            <p className="eyebrow">Visit us</p>
            <h3>{company.location}</h3>
            <p><Icon name="pin" size={16} /> {company.address}</p>
            <p><Icon name="clock" size={16} /> {company.hours}</p>
            <p><Icon name="phone" size={16} /> {company.phone}</p>
          </Reveal>
        </div>
      </section>

      {partners.length > 0 && (
        <section className="section section-mist" id="partners">
          <div className="container">
            <div className="section-head split">
              <div>
                <Reveal as="p" className="eyebrow">Partners</Reveal>
                <SplitHeading as="h2" inView className="h2" text="Technology partners and *certifications*" />
              </div>
              <Reveal as="p" className="lead" delay={0.1}>
                We work with established vendors so our clients get supported, well-integrated tools.
                {partners.some((p) => p.sample) && <> <SampleTag>Sample logos</SampleTag></>}
              </Reveal>
            </div>
            {types.map((t) => (
              <div key={t} className="partner-type">
                <p className="mini-label">{t}</p>
                <Stagger className="partner-wall" gap={0.05}>
                  {partners.filter((p) => p.type === t).map((p) => (
                    <StaggerItem key={p.id} className="partner-tile">
                      {p.website ? <a href={p.website} target="_blank" rel="noreferrer"><img src={p.logo} alt={p.name} loading="lazy" /></a> : <img src={p.logo} alt={p.name} loading="lazy" />}
                      {p.description && <small>{p.description}</small>}
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            ))}
          </div>
        </section>
      )}
      <CtaBand variant="contact" title="Come and say hello." label="Send us a message" />
    </>
  );
}
