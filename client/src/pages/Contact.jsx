import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import { seo, company, stock } from '../content/site.js';
import EnquiryForm from '../components/EnquiryForm.jsx';
import Icon from '../components/Icon.jsx';
import HeroBackdrop from '../components/HeroBackdrop.jsx';
import { SplitHeading } from '../components/motion.jsx';

const ease = [0.22, 1, 0.36, 1];

export default function Contact() {
  useSeo(seo.contact);
  const [params] = useSearchParams();
  const isQuote = params.get('topic') === 'quote';
  return (
    <section className="contact-page">
      <HeroBackdrop />
      <div className="container contact-grid">
        <div className="contact-copy">
          <motion.p className="hero-badge" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><span className="pulse-dot" /> {isQuote ? 'Request a quote' : 'Contact us'}</motion.p>
          <SplitHeading key={isQuote ? 'q' : 'c'} as="h1" className="page-title" text={isQuote ? 'Get a *quote*' : 'Talk to an *IT expert*'} />
          <motion.p className="page-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7, ease }}>
            Tell us a little about your business. We'll reply within one business day to find a time to talk.
          </motion.p>
          <motion.ul className="contact-gets" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.55 } } }}>
            {['30 minutes, by video or phone', 'A written summary of risks and quick wins', 'No obligation to sign up afterwards'].map((t) => (
              <motion.li key={t} variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }}>
                <span className="check"><Icon name="check" size={14} stroke={2.6} /></span>{t}
              </motion.li>
            ))}
          </motion.ul>
          <motion.div className="contact-other" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            <p className="mini-label light">Other ways to reach us</p>
            <a href={`mailto:${company.email}`}><Icon name="mail" size={18} /> {company.email}</a>
            <span><Icon name="phone" size={18} /> {company.phone}</span>
            <span><Icon name="pin" size={18} /> {company.address}</span>
            <span><Icon name="clock" size={18} /> {company.hours}</span>
            <img className="contact-office" src={stock.office} alt="Veylan Systems office" loading="lazy" />
            <Link to="/support" className="contact-client">Already a client? Go to Client support for faster help <Icon name="arrow" size={15} /></Link>
          </motion.div>
        </div>
        <motion.div className="form-card" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.25, ease }}>
          <EnquiryForm initialMessage={isQuote ? 'I would like a quote for: ' : ''} />
        </motion.div>
      </div>
    </section>
  );
}
