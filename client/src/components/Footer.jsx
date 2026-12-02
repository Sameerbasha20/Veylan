import { Link } from 'react-router-dom';
import { company, serviceGroups, serviceBySlug } from '../content/site.js';
import Icon from './Icon.jsx';

const tel = (n) => `tel:${n.replace(/[^+\d]/g, '')}`;

const companyLinks = [
  ['/about', 'About us'],
  ['/industries', 'Industries'],
  ['/pricing', 'Pricing'],
  ['/about#partners', 'Partners'],
  ['/contact', 'Contact'],
];

const supportLinks = [
  ['/support', 'Client support'],
  [company.portalUrl, 'Client portal', true],
  ['/insights', 'Insights'],
  ['/faq', 'FAQ'],
];

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <footer className="ft">
      <div className="container">
        <div className="ft-top">
          <div className="ft-brand">
            <Link to="/" aria-label="Veylan Systems home">
              <img className="ft-logo" src="/brand/logo-white.png" alt="Veylan Systems" width="210" height="104" />
            </Link>
            <p>{company.tagline} One accountable team for your devices, cloud, security and IT strategy.</p>
            <div className="ft-brand-actions">
              <Link to="/contact" className="btn btn-primary">Talk to an expert <Icon name="arrow" size={16} /></Link>
              <a className="ft-social" href={company.linkedin} target="_blank" rel="noreferrer" aria-label="Veylan Systems on LinkedIn"><Icon name="linkedin" size={20} /></a>
            </div>
          </div>

          <div className="ft-contact-cards">
            <a className="ft-card" href={tel(company.supportPhone)}>
              <span className="ft-card-icon"><Icon name="phone" size={20} /></span>
              <span><small>24/7 critical support</small><strong>{company.supportPhone}</strong></span>
            </a>
            <a className="ft-card" href={`mailto:${company.email}`}>
              <span className="ft-card-icon"><Icon name="mail" size={20} /></span>
              <span><small>Email us</small><strong>{company.email}</strong></span>
            </a>
            <Link className="ft-card" to="/contact">
              <span className="ft-card-icon"><Icon name="pin" size={20} /></span>
              <span><small>Visit us</small><strong>{company.address}</strong></span>
            </Link>
          </div>
        </div>

        <nav className="ft-links" aria-label="Footer">
          {serviceGroups.map((g) => (
            <div key={g.title} className="ft-col">
              <h4>{g.title}</h4>
              <ul>
                {g.slugs.map((slug) => (
                  <li key={slug}><Link to={`/services/${slug}`}>{serviceBySlug[slug].title}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div className="ft-col">
            <h4>Company</h4>
            <ul>{companyLinks.map(([to, label]) => <li key={label}><Link to={to}>{label}</Link></li>)}</ul>
          </div>
          <div className="ft-col">
            <h4>Support</h4>
            <ul>
              {supportLinks.map(([to, label, external]) => (
                <li key={label}>{external ? <a href={to}>{label}</a> : <Link to={to}>{label}</Link>}</li>
              ))}
              <li className="ft-hours"><Icon name="clock" size={14} /> {company.hours}</li>
            </ul>
          </div>
        </nav>

        <div className="ft-bottom">
          <span className="ft-copy">
            <img src="/brand/mark-white.png" alt="" width="30" height="14" />
            © {new Date().getFullYear()} Veylan Systems. All rights reserved.
          </span>
          <span className="ft-legal">
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms of use</Link>
            <button type="button" className="ft-top-btn" onClick={toTop} aria-label="Back to top">
              Back to top <span><Icon name="arrow" size={14} className="up" /></span>
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
