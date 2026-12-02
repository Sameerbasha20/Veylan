import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo.js';
import { seo, company } from '../content/site.js';
import PageHero from '../components/PageHero.jsx';
import Icon from '../components/Icon.jsx';
import { Reveal, Stagger, StaggerItem, SpotlightCard } from '../components/motion.jsx';

export default function Support() {
  useSeo(seo.support);
  const cards = [
    {
      icon: 'alert', tone: 'urgent', title: 'Something critical is down.',
      text: "The whole office can't work, or you think you've been hacked. We respond within one hour, 24/7 on Business and Enterprise plans.",
      action: <a className="btn btn-primary btn-block" href={`tel:${company.supportPhone.replace(/[^+\d]/g, '')}`}>Call {company.supportPhone}</a>,
    },
    {
      icon: 'mail', title: 'Everyday request.',
      text: 'Password resets, email issues, new accounts, software installs. Email us or open a ticket in the portal. Usually fixed the same day.',
      action: <a className="btn btn-ghost btn-block" href={`mailto:${company.supportEmail}`}>Email {company.supportEmail}</a>,
    },
    {
      icon: 'monitor', title: 'Remote session.',
      text: 'Has a technician asked to connect to your computer? Download the remote support tool. Only run it when a Veylan technician asks you to.',
      action: <a className="btn btn-ghost btn-block" href={company.remoteToolUrl}>Download remote support tool</a>,
    },
  ];
  return (
    <>
      <PageHero eyebrow="Client support" title="Need help? *We're here.*" sub="For existing Veylan clients. Pick the fastest option for how urgent it is." compact />
      <section className="section">
        <div className="container">
          <Stagger className="support-cards" gap={0.1}>
            {cards.map((c) => (
              <StaggerItem key={c.title}>
                <SpotlightCard className={`support-card ${c.tone || ''}`}>
                  <span className="service-icon"><Icon name={c.icon} size={22} /></span>
                  <h2 className="h3">{c.title}</h2>
                  <p>{c.text}</p>
                  {c.action}
                </SpotlightCard>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="support-meta">
            <Reveal className="support-links">
              <p><Icon name="clock" size={18} /> Help desk hours: {company.hours}</p>
              <p><Icon name="monitor" size={18} /> Client dashboard: <a className="inline-link" href={company.portalUrl}>portal.veylan.com</a></p>
              <p><Icon name="arrow" size={18} /> Not a client yet? <Link to="/contact" className="inline-link">Talk to an expert</Link></p>
            </Reveal>
            <Reveal className="security-note" delay={0.1}>
              <Icon name="shield" size={22} />
              <p><strong>We will never ask for your password by email or text.</strong> If you get a message like that claiming to be from us, don't reply. Forward it to {company.supportEmail}.</p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
