import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo.js';
import { seo, services, serviceGroups, serviceBySlug, challenges, serviceHighlights } from '../content/site.js';
import ArtCard from '../components/ArtCard.jsx';
import PageHero from '../components/PageHero.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Icon from '../components/Icon.jsx';
import { Reveal, Stagger, StaggerItem } from '../components/motion.jsx';

export default function Services() {
  useSeo(seo.services);
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Ten services. One team that *knows* your setup."
        sub="Most clients start with managed IT and help desk, then add security, cloud or project work as they grow. You can also bring us in for just one thing."
        primary={{ label: 'Book a free IT review', to: '/contact' }}
        secondary={{ label: 'See plans and pricing', to: '/pricing' }}
      />

      {serviceGroups.map((g, gi) => (
        <section key={g.title} className={`section svc-group ${gi % 2 ? 'section-mist' : ''}`}>
          <div className="container svc-group-grid">
            <div className="svc-group-head">
              <Reveal as="span" className="svc-group-num">0{gi + 1}</Reveal>
              <Reveal as="h2" className="h2">{g.title}</Reveal>
              <Reveal as="p" className="lead" delay={0.08}>{g.blurb}</Reveal>
            </div>
            <Stagger className="svc-group-cards" gap={0.1}>
              {g.slugs.map((slug) => {
                const s = serviceBySlug[slug];
                return (
                  <StaggerItem key={slug}>
                    <ArtCard
                      to={`/services/${slug}`}
                      tone={services.findIndex((x) => x.slug === slug)}
                      icon={s.icon}
                      title={s.title}
                      text={s.card}
                      items={serviceHighlights[slug]}
                      cta={`Explore ${s.title.toLowerCase()}`}
                    />
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </section>
      ))}

      <section className="section section-dark needs-section">
        <div className="container">
          <div className="section-head">
            <Reveal as="p" className="eyebrow light">By challenge</Reveal>
            <Reveal as="h2" className="h2">Start with the problem, not the service name</Reveal>
          </div>
          <Stagger className="needs-grid" gap={0.05}>
            {challenges.map((c) => (
              <StaggerItem key={c.label}>
                <Link to={`/services/${c.slug}`} className="need-link">
                  <span>{c.label}</span>
                  <small>{serviceBySlug[c.slug].title}</small>
                  <Icon name="arrowUpRight" size={18} className="need-arrow" />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        title="Not sure which one you need?"
        text="That's normal. Book a free IT review and we'll look at what you have, then tell you what's worth doing now and what can wait."
      />
    </>
  );
}
