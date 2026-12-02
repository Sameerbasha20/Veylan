import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo.js';
import { seo, company } from '../content/site.js';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import Icon from '../components/Icon.jsx';
import { Reveal, Stagger, StaggerItem, SpotlightCard, SplitHeading } from '../components/motion.jsx';

// Help desk hours: Monday to Friday, 8 AM to 6 PM Central (company.hours).
function deskStatus() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).map((p) => [p.type, p.value]),
  );
  const h = Number(parts.hour) + Number(parts.minute) / 60;
  const weekday = !['Sat', 'Sun'].includes(parts.weekday);
  const time = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: 'numeric', minute: '2-digit' }).format(new Date());
  return { open: weekday && h >= 8 && h < 18, time };
}

function useDeskStatus() {
  const [now, setNow] = useState(deskStatus);
  useEffect(() => {
    const id = setInterval(() => setNow(deskStatus()), 30000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function Support() {
  useSeo(seo.support);
  const now = useDeskStatus();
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
      <section className="spx-hero">
        <div className="container spx-grid">
          <div>
            <motion.p className="spx-kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>Client support</motion.p>
            <SplitHeading as="h1" className="spx-title" text="Need help? *We're here.*" delay={0.1} />
            <motion.p className="spx-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}>
              For existing Veylan clients. Pick the fastest option for how urgent it is.
            </motion.p>
          </div>
          <motion.div className="spx-board" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.8 }} aria-label="Support status">
            <div className="spx-board-head">
              <span>Support status</span>
              <span className="spx-clock">{now.time} CT</span>
            </div>
            <ul>
              <li>
                <span className={`spx-dot ${now.open ? 'on' : 'off'}`} />
                <span className="spx-line"><strong>Help desk</strong><small>{company.hours}</small></span>
                <span className={`spx-state ${now.open ? 'on' : 'off'}`}>{now.open ? 'Open now' : 'Closed now'}</span>
              </li>
              <li>
                <span className="spx-dot on" />
                <span className="spx-line"><strong>Critical support line</strong><small>{company.supportPhone}</small></span>
                <span className="spx-state on">24/7</span>
              </li>
              <li>
                <span className="spx-dot on" />
                <span className="spx-line"><strong>Client portal</strong><small>Tickets and dashboard</small></span>
                <a className="spx-state link" href={company.portalUrl}>Open <Icon name="arrowUpRight" size={13} /></a>
              </li>
            </ul>
            {!now.open && <p className="spx-note">Outside help desk hours? Email or open a ticket and we'll pick it up first thing. Call the critical line if the office can't work.</p>}
          </motion.div>
        </div>
      </section>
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
              <p><Icon name="arrow" size={18} /> Not a client yet? <Link to="/contact" className="inline-link">Contact us</Link></p>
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
