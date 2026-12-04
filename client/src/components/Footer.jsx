import { useState } from 'react';
import { Link } from 'react-router-dom';
import { company, serviceGroups, serviceBySlug } from '../content/site.js';
import Icon from './Icon.jsx';

const tel = (n) => `tel:${n.replace(/[^+\d]/g, '')}`;

// Short column headings so the footer stays on one compact row
const groupLabels = ['IT support', 'Cloud and security', 'Software and consulting'];

const companyLinks = [
  ['/about', 'About us'],
  ['/industries', 'Industries'],
  ['/pricing', 'Pricing'],
  ['/about#partners', 'Partners'],
  ['/insights', 'Insights'],
];

const supportLinks = [
  ['/support', 'Client support'],
  [company.portalUrl, 'Client portal', true],
  ['/faq', 'FAQ'],
  ['/contact', 'Contact'],
];

/** A link column. On phones the heading is a button that opens and closes the list; on larger screens it's always open. */
function Col({ id, title, label, open, onToggle, children }) {
  return (
    <div className={`ft-col ${open ? 'open' : ''}`}>
      <h4 title={title}>
        <button type="button" className="ft-col-head" aria-expanded={open} aria-controls={`ft-${id}`} onClick={onToggle}>
          {label}<Icon name="plus" size={16} className="ft-col-icon" />
        </button>
      </h4>
      <ul id={`ft-${id}`}>{children}</ul>
    </div>
  );
}

export default function Footer() {
  const [openCol, setOpenCol] = useState(null);
  const toggle = (id) => () => setOpenCol((c) => (c === id ? null : id));
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <footer className="ft">
      <div className="container">
        <div className="ft-main">
          <div className="ft-brand">
            <Link to="/" aria-label="Veylan Systems home">
              <img className="ft-logo" src="/brand/logo-white.png" alt="Veylan Systems" width="150" height="74" />
            </Link>
            <p>IT support, cybersecurity, cloud and software for growing businesses.</p>
            <ul className="ft-contact">
              <li><Icon name="phone" size={15} /><a href={tel(company.supportPhone)}>{company.supportPhone}</a><small>24/7</small></li>
              <li><Icon name="mail" size={15} /><a href={`mailto:${company.email}`}>{company.email}</a></li>
              <li><Icon name="pin" size={15} /><span>{company.location}</span></li>
            </ul>
          </div>

          <nav className="ft-links" aria-label="Footer">
            {serviceGroups.map((g, i) => (
              <Col key={g.title} id={`g${i}`} title={g.title} label={groupLabels[i] || g.title} open={openCol === `g${i}`} onToggle={toggle(`g${i}`)}>
                {g.slugs.map((slug) => (
                  <li key={slug}><Link to={`/services/${slug}`}>{serviceBySlug[slug].title}</Link></li>
                ))}
              </Col>
            ))}
            <Col id="company" label="Company" open={openCol === 'company'} onToggle={toggle('company')}>
              {companyLinks.map(([to, label]) => <li key={label}><Link to={to}>{label}</Link></li>)}
            </Col>
            <Col id="support" label="Support" open={openCol === 'support'} onToggle={toggle('support')}>
              {supportLinks.map(([to, label, external]) => (
                <li key={label}>{external ? <a href={to}>{label}</a> : <Link to={to}>{label}</Link>}</li>
              ))}
            </Col>
          </nav>
        </div>

        <div className="ft-bottom">
          <span className="ft-copy">© {new Date().getFullYear()} Veylan Systems. All rights reserved.</span>
          <span className="ft-legal">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <a className="ft-social" href={company.linkedin} target="_blank" rel="noreferrer" aria-label="Veylan Systems on LinkedIn"><Icon name="linkedin" size={17} /></a>
            <button type="button" className="ft-top-btn" onClick={toTop} aria-label="Back to top">
              <Icon name="arrow" size={14} className="up" />
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
