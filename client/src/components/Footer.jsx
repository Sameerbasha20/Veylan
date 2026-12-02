import { Link } from 'react-router-dom';
import { company, services } from '../content/site.js';
import Icon from './Icon.jsx';

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" aria-label="Veylan Systems home">
              <img src="/brand/mark-white.png" alt="" width="44" height="21" />
              <span>Veylan Systems</span>
            </Link>
            <p>{company.tagline}</p>
            <Link to="/contact" className="btn btn-primary btn-sm">
              Book a free IT review <Icon name="arrow" size={16} />
            </Link>
          </div>
          <nav className="footer-cols" aria-label="Footer">
            <div>
              <h4>Services</h4>
              <ul>
                {services.map((s) => (
                  <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/insights">Insights</Link></li>
                <li><Link to="/industries">Industries</Link></li>
                <li><Link to="/pricing">Pricing</Link></li>
                <li><Link to="/faq">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4>Get in touch</h4>
              <ul className="footer-contact">
                <li><Icon name="mail" size={16} /><a href={`mailto:${company.email}`}>{company.email}</a></li>
                <li><Icon name="phone" size={16} /><span>{company.phone}</span></li>
                <li><Icon name="pin" size={16} /><span>{company.location}</span></li>
                <li><Icon name="headset" size={16} /><Link to="/support">Client support</Link></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Veylan Systems. All rights reserved.</span>
          <span className="footer-legal">
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms</Link>
            <button type="button" className="to-top" onClick={toTop}>
              Back to top <Icon name="arrow" size={14} className="up" />
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
