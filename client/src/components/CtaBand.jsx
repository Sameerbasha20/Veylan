import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { company, founder, stock } from '../content/site.js';
import Icon from './Icon.jsx';
import { Reveal } from './motion.jsx';

const ease = [0.22, 1, 0.36, 1];
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  transition: { duration: 0.6, delay, ease },
});
const tel = (p) => `tel:${p.replace(/[^\d+]/g, '')}`;

/**
 * The "get in touch" section at the end of a page. Each page uses its own variant,
 * so the same request never looks the same twice:
 *   photo (home), steps (services), person (industries), contact (about),
 *   quote (pricing), ask (FAQ), editorial (insights), note (articles), band (anything else).
 */
export default function CtaBand({
  variant = 'band',
  title = 'Not sure where to start?',
  text = "Tell us what's slowing your team down. In 30 minutes we'll tell you what we'd fix first, and you can decide from there.",
  label = 'Contact us',
  to = '/contact',
}) {
  const button = (cls = 'btn btn-primary btn-lg') => (
    <Link to={to} className={cls}>{label} <Icon name="arrow" size={18} /></Link>
  );

  if (variant === 'photo') {
    return (
      <section className="cta-x cta-photo">
        <div className="container">
          <motion.div className="cta-photo-card" {...rise()}>
            <div className="cta-photo-img"><img src={stock.whoWeAre} alt="" loading="lazy" /></div>
            <div className="cta-photo-copy">
              <h2>{title}</h2>
              <p>{text}</p>
              <div className="cta-photo-actions">
                {button('btn btn-white btn-lg')}
                <a href={tel(company.phone)} className="cta-photo-call"><Icon name="phone" size={16} /> or call {company.phone}</a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  if (variant === 'steps') {
    const steps = [
      ['A 30-minute call', 'You tell us what is going on. No slides, no sales script.'],
      ['A written summary', 'Within two working days: what we would fix first, and roughly what it costs.'],
      ['You decide', 'Go ahead, ask questions, or leave it there. No pressure either way.'],
    ];
    return (
      <section className="cta-x cta-steps">
        <div className="container cta-steps-grid">
          <div>
            <Reveal as="h2" className="cta-x-title">{title}</Reveal>
            <Reveal as="p" className="cta-x-text" delay={0.06}>{text}</Reveal>
            <Reveal delay={0.12}>{button()}</Reveal>
          </div>
          <ol className="cta-steps-list">
            {steps.map(([t, d], i) => (
              <motion.li key={t} {...rise(0.08 * i)}>
                <span>{i + 1}</span>
                <div><strong>{t}</strong><p>{d}</p></div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  if (variant === 'person') {
    return (
      <section className="cta-x cta-person">
        <div className="container">
          <motion.figure className="cta-person-card" {...rise()}>
            <img src={founder.photo} alt="" className="cta-person-photo" loading="lazy" />
            <div>
              <blockquote>{title}</blockquote>
              <p className="cta-x-text">{text}</p>
              <figcaption><strong>{founder.name}</strong> {founder.title}</figcaption>
            </div>
            {button()}
          </motion.figure>
        </div>
      </section>
    );
  }

  if (variant === 'contact') {
    const ways = [
      ['phone', 'Call us', company.phone, tel(company.phone)],
      ['mail', 'Email us', company.email, `mailto:${company.email}`],
      ['pin', 'Visit us', company.address, null],
    ];
    return (
      <section className="cta-x cta-contact">
        <div className="container">
          <div className="cta-contact-head">
            <Reveal as="h2" className="cta-x-title">{title}</Reveal>
            <Reveal delay={0.06}>{button()}</Reveal>
          </div>
          <div className="cta-contact-grid">
            {ways.map(([icon, label2, value, href], i) => (
              <motion.div key={label2} className="cta-contact-item" {...rise(0.06 * i)}>
                <Icon name={icon} size={20} />
                <small>{label2}</small>
                {href ? <a href={href}>{value}</a> : <span>{value}</span>}
              </motion.div>
            ))}
          </div>
          <p className="cta-contact-hours">{company.hours}. Critical support around the clock on Business plans.</p>
        </div>
      </section>
    );
  }

  if (variant === 'quote') {
    return (
      <section className="cta-x cta-quote">
        <div className="container">
          <motion.div className="cta-quote-card" {...rise()}>
            <div>
              <h2 className="cta-x-title">{title}</h2>
              <p className="cta-x-text">{text}</p>
            </div>
            <div className="cta-quote-actions">
              {button()}
              <a href={tel(company.phone)} className="btn btn-ghost btn-lg"><Icon name="phone" size={16} /> {company.phone}</a>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  if (variant === 'ask') {
    return (
      <section className="cta-x cta-ask">
        <div className="container cta-ask-grid">
          <motion.span className="cta-ask-mark" aria-hidden="true" {...rise()}>?</motion.span>
          <div>
            <Reveal as="h2" className="cta-x-title">{title}</Reveal>
            <Reveal as="p" className="cta-x-text" delay={0.06}>{text}</Reveal>
            <Reveal className="cta-ask-actions" delay={0.12}>
              {button()}
              <a href={`mailto:${company.email}`} className="cta-ask-mail">{company.email}</a>
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'editorial') {
    return (
      <section className="cta-x cta-editorial">
        <div className="container">
          <motion.div className="cta-editorial-inner" {...rise()}>
            <p className="cta-editorial-kicker">From the team</p>
            <h2>
              {title} <Link to={to} className="cta-editorial-link">{label} <Icon name="arrow" size={22} /></Link>
            </h2>
            <p className="cta-x-text">{text}</p>
          </motion.div>
        </div>
      </section>
    );
  }

  if (variant === 'note') {
    return (
      <section className="cta-x cta-note">
        <div className="container">
          <motion.div className="cta-note-inner" {...rise()}>
            <img src="/brand/mark-white.png" alt="" className="cta-note-mark" />
            <div>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
            {button('btn btn-white')}
          </motion.div>
        </div>
      </section>
    );
  }

  // Default: the navy band.
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-band">
          <img src="/brand/mark-white.png" alt="" className="cta-mark" aria-hidden="true" />
          <Reveal className="cta-copy">
            <h2>{title}</h2>
            <p>{text}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <Link to={to} className="btn btn-white btn-lg">{label} <Icon name="arrow" size={18} /></Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
