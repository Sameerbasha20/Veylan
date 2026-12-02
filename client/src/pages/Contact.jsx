import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import { seo, company, stock } from '../content/site.js';
import EnquiryForm from '../components/EnquiryForm.jsx';
import Icon from '../components/Icon.jsx';
import { SplitHeading } from '../components/motion.jsx';

const ease = [0.22, 1, 0.36, 1];
const tel = (n) => `tel:${n.replace(/[^+\d]/g, '')}`;

export default function Contact() {
  useSeo(seo.contact);
  const [params] = useSearchParams();
  const isQuote = params.get('topic') === 'quote';
  return (
    <section className="cx-page">
      <aside className="cx-visual">
        <motion.img src={stock.office} alt="" initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease }} />
        <div className="cx-visual-inner">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease }}>
            <p className="cx-kicker">What happens next</p>
            <ol className="cx-steps">
              <li><span>1</span> We reply within one business day.</li>
              <li><span>2</span> A 30-minute call, by video or phone.</li>
              <li><span>3</span> A written summary of risks and quick wins. No obligation.</li>
            </ol>
          </motion.div>
          <motion.div className="cx-reach" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5, ease }}>
            <a href={tel(company.phone)}><Icon name="phone" size={17} /> {company.phone}</a>
            <a href={`mailto:${company.email}`}><Icon name="mail" size={17} /> {company.email}</a>
            <span><Icon name="pin" size={17} /> {company.address}</span>
            <span><Icon name="clock" size={17} /> {company.hours}</span>
          </motion.div>
        </div>
      </aside>

      <div className="cx-main">
        <div className="cx-main-inner">
          <motion.p className="cx-tag" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {isQuote ? 'Request a quote' : 'Contact us'}
          </motion.p>
          <SplitHeading key={isQuote ? 'q' : 'c'} as="h1" className="cx-title" text={isQuote ? 'Get a *quote*' : "Let's *talk*"} />
          <motion.p className="cx-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7, ease }}>
            Tell us a little about your business and what you need help with. The more we know, the more useful our first call will be.
          </motion.p>
          <motion.div className="cx-form" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease }}>
            <EnquiryForm initialMessage={isQuote ? 'I would like a quote for: ' : ''} />
          </motion.div>
          <Link to="/support" className="cx-client">Already a client? Go to Client support for faster help <Icon name="arrow" size={15} /></Link>
        </div>
      </div>
    </section>
  );
}
