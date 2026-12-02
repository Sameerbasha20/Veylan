import { useSeo } from '../hooks/useSeo.js';
import { seo, company } from '../content/site.js';
import PageHero from '../components/PageHero.jsx';
import CtaBand from '../components/CtaBand.jsx';
import ScrubText from '../components/ScrubText.jsx';
import { Reveal, Stagger, StaggerItem, SplitHeading } from '../components/motion.jsx';
import TiltCard from '../components/TiltCard.jsx';
import Icon from '../components/Icon.jsx';

// Hide the team block until real names and photos arrive.
const SHOW_TEAM = false;

const values = [
  ['monitor', 'Show the work', 'Clients should see what we do, not just receive an invoice for it.'],
  ['search', 'Fix the cause', 'If something keeps breaking, we find out why instead of resetting it every week.'],
  ['spark', 'Everyday language', "We explain problems in plain words and won't push hardware you don't need."],
  ['clock', 'No lock-in', "Month-to-month plans. If we stop being useful, you're free to go."],
];

export default function About() {
  useSeo(seo.about);
  return (
    <>
      <PageHero
        eyebrow="About Veylan Systems"
        title="IT people who'd rather *fix things* than sell things."
        sub={`Veylan Systems is an IT consulting and software services company based in ${company.location}. We look after the technology of growing businesses, from the laptop on the front desk to the cloud systems behind your website.`}
      />
      <section className="section">
        <div className="container narrow-wide">
          <Reveal as="p" className="eyebrow">Why we started</Reveal>
          <ScrubText
            className="why-statement"
            text="We kept meeting business owners who were paying for IT support but still didn't feel supported. Slow replies, confusing invoices, and nobody who could explain what was going on. We built Veylan to be the opposite."
          />
          <p className="placeholder-note">[Replace with the founder's own story.]</p>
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

      {SHOW_TEAM && (
        <section className="section section-mist">
          <div className="container">
            <Reveal as="h2" className="h2">The team</Reveal>
            <Stagger className="team" gap={0.08}>
              {[1, 2, 3].map((n) => (
                <StaggerItem key={n} className="team-card">
                  <div className="team-photo" />
                  <strong>[Name]</strong>
                  <span>[Title]</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
