import { Link, useParams } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo.js';
import { services, serviceBySlug, serviceFacts, onboarding, company, servicePhoto } from '../content/site.js';
import ArtCard from '../components/ArtCard.jsx';
import TiltCard from '../components/TiltCard.jsx';
import { motion } from 'motion/react';
import Accordion from '../components/Accordion.jsx';
import Icon from '../components/Icon.jsx';
import NotFound from './NotFound.jsx';
import { Reveal, Stagger, StaggerItem, SplitHeading } from '../components/motion.jsx';

const ease = [0.22, 1, 0.36, 1];
import { ChatVisual, ChecksVisual, FlowVisual, RoadmapVisual } from '../components/Visuals.jsx';

function BlockVisual({ block }) {
  if (block.chat) return <ChatVisual />;
  if (block.checks) return <ChecksVisual />;
  if (block.flow) return <FlowVisual items={['Web form', 'CRM', 'Accounting', 'Email']} />;
  if (block.roadmap) return <RoadmapVisual />;
  return null;
}

function Block({ block, index }) {
  const hasVisual = block.chat || block.checks || block.flow || block.roadmap;

  if (block.type === 'features') {
    return (
      <div className="svc-block">
        <Reveal as="h2" className="h2 svc-title">{block.title}</Reveal>
        <Stagger className="feature-grid" gap={0.06}>
          {block.items.map(([t, d], i) => (
            <StaggerItem key={t}>
              <TiltCard className="why2-card feature-tilt" max={7}>
                <span className="why2-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="why2-icon"><Icon name="check" size={20} stroke={2.2} /></span>
                <h3>{t}</h3>
                <p>{d}</p>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    );
  }

  if (block.type === 'list') {
    return (
      <div className="svc-block svc-split">
        <Reveal as="h2" className="h2 svc-title">{block.title}</Reveal>
        <Stagger as="ul" className="check-list" gap={0.07}>
          {block.items.map((t) => (
            <StaggerItem as="li" key={t}>
              <span className="check"><Icon name="check" size={15} stroke={2.4} /></span>
              <span>{t}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    );
  }

  if (block.type === 'steps') {
    return (
      <div className="svc-block">
        <Reveal as="h2" className="h2 svc-title">{block.title}</Reveal>
        <Stagger as="ol" className="step-row" gap={0.12}>
          {block.items.map((t, i) => (
            <StaggerItem as="li" key={t}>
              <span className="step-circle">{i + 1}</span>
              <p>{t}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    );
  }

  // text without a visual: heading left, paragraphs right
  if (!hasVisual) {
    return (
      <div className="svc-block svc-split">
        <Reveal as="h2" className="h2 svc-title">{block.title}</Reveal>
        <div>
          {block.text.map((p) => (
            <Reveal as="p" className="lead lead-lg" key={p} delay={0.08}>{p}</Reveal>
          ))}
        </div>
      </div>
    );
  }

  // text with an illustrative visual
  return (
    <div className={`svc-block ${hasVisual ? 'svc-text-visual' : 'svc-split'} ${index % 2 ? 'flip' : ''}`}>
      <div>
        <Reveal as="h2" className="h2 svc-title">{block.title}</Reveal>
        {block.text.map((p) => (
          <Reveal as="p" className="lead" key={p} delay={0.08}>{p}</Reveal>
        ))}
      </div>
      {hasVisual && (
        <Reveal className="visual-panel tone-0" delay={0.15}>
          <span className="art" aria-hidden="true" />
          <div className="visual-panel-inner"><BlockVisual block={block} /></div>
        </Reveal>
      )}
    </div>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = serviceBySlug[slug];
  useSeo(s ? s.seo : { title: 'Page not found, Veylan Systems' });
  if (!s) return <NotFound />;

  const facts = serviceFacts[s.slug] || [];

  return (
    <>
      <section className="dx-hero">
        <div className="dx-copy">
          <motion.nav className="dx-crumbs" aria-label="Breadcrumb" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
            <Link to="/services">Services</Link>
            <Icon name="chevron" size={14} className="dx-crumb-sep" />
            <span aria-current="page">{s.title}</span>
          </motion.nav>
          <motion.p className="dx-tag" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05, ease }}>
            <span className="dx-tag-icon"><Icon name={s.icon} size={16} /></span> {s.title}
          </motion.p>
          <SplitHeading as="h1" className="dx-title" text={s.hero.headline} delay={0.12} />
          <motion.p className="dx-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35, ease }}>{s.hero.sub}</motion.p>
          <motion.div className="dx-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease }}>
            <Link to="/contact" className="btn btn-primary btn-lg">Contact us <Icon name="arrow" size={18} /></Link>
            <Link to="/pricing" className="btn btn-ghost btn-lg">See pricing</Link>
          </motion.div>
        </div>
        <div className="dx-visual">
          <motion.img src={servicePhoto(s.slug)} alt="" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease }} />
          {facts.length > 0 && (
            <motion.dl className="dx-facts" aria-label={`${s.title} at a glance`} initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.6 } } }}>
              {facts.map(([big, label]) => (
                <motion.div key={label} variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } } }}>
                  <dt>{big}</dt>
                  <dd>{label}</dd>
                </motion.div>
              ))}
            </motion.dl>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container svc-blocks">
          {s.blocks.map((b, i) => (
            <Block key={b.title} block={b} index={i} />
          ))}
        </div>
      </section>

      <section className="section section-dark together-section">
        <div className="container">
          <div className="section-head split">
            <div>
              <Reveal as="p" className="eyebrow light">Works better together</Reveal>
              <Reveal as="h2" className="h2">Pairs well with {s.title.toLowerCase()}</Reveal>
            </div>
            <Reveal as="p" className="lead" delay={0.08}>
              One team looks after all of it, so nothing falls between two providers.
            </Reveal>
          </div>
          <Stagger className="together" gap={0.08}>
            {s.related.map((r) => {
              const rs = serviceBySlug[r];
              return (
                <StaggerItem key={r}>
                  <ArtCard
                    to={`/services/${r}`}
                    tone={services.findIndex((x) => x.slug === r)}
                    icon={rs.icon}
                    title={rs.title}
                    text={rs.card}
                    cta={`Explore ${rs.title.toLowerCase()}`}
                  />
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container switch-block">
          <div>
            <Reveal as="p" className="eyebrow">Switching to Veylan</Reveal>
            <Reveal as="h2" className="h2">Moving from another provider is easier than it sounds</Reveal>
            <Reveal delay={0.1}>
              <Link to="/faq" className="text-link">Read common questions <Icon name="arrow" size={16} /></Link>
            </Reveal>
          </div>
          <Stagger className="switch-list" gap={0.1}>
            {onboarding.map((o) => (
              <StaggerItem key={o.title} className="switch-item">
                <span className="why-icon"><Icon name={o.icon} size={20} /></span>
                <div>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section-mist">
        <div className="container faq-split">
          <div>
            <Reveal as="p" className="eyebrow">FAQ</Reveal>
            <Reveal as="h2" className="h2">Questions about {s.title.toLowerCase()}</Reveal>
            <Reveal as="p" className="lead" delay={0.1}>
              More answers on the <Link to="/faq" className="inline-link">FAQ page</Link>.
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Accordion items={s.faq} />
          </Reveal>
        </div>
      </section>

      <section className="section ready">
        <div className="container">
          <Reveal as="h2" className="h2 center">Ready to talk?</Reveal>
          <Stagger className="ready-grid" gap={0.08}>
            <StaggerItem>
              <Link to="/contact" className="ready-card primary">
                <Icon name="spark" size={22} />
                <strong>Talk to an expert</strong>
                <span>30 minutes, then a written summary of what to fix first.</span>
              </Link>
            </StaggerItem>
            <StaggerItem>
              <a href={`mailto:${company.email}`} className="ready-card">
                <Icon name="mail" size={22} />
                <strong>Email us</strong>
                <span>{company.email}</span>
              </a>
            </StaggerItem>
            <StaggerItem>
              <span className="ready-card">
                <Icon name="phone" size={22} />
                <strong>Call us</strong>
                <span>{company.phone}</span>
              </span>
            </StaggerItem>
            <StaggerItem>
              <Link to="/support" className="ready-card">
                <Icon name="headset" size={22} />
                <strong>Already a client?</strong>
                <span>Get support now</span>
              </Link>
            </StaggerItem>
          </Stagger>
        </div>
      </section>
    </>
  );
}
