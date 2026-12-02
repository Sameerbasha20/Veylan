import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { services, serviceGroups, serviceBySlug, serviceHighlights, serviceHome, industries, industryImages, company } from '../content/site.js';
import CommandPalette from './CommandPalette.jsx';
import Icon from './Icon.jsx';
import '../styles/header.css';

const ease = [0.22, 1, 0.36, 1];

const menus = [
  { key: 'services', label: 'Services', to: '/services' },
  { key: 'industries', label: 'Industries', to: '/industries' },
  { key: 'company', label: 'Company', to: '/about' },
  { key: 'pricing', label: 'Pricing', to: '/pricing' },
  { key: 'insights', label: 'Insights', to: '/insights' },
];

const companyLinks = [
  { to: '/about', icon: 'monitor', title: 'About Veylan', text: 'Who we are and how we work' },
  { to: '/about#partners', icon: 'briefcase', title: 'Partners', text: 'Technology partners and certifications' },
  { to: '/insights', icon: 'spark', title: 'Insights', text: 'Practical IT advice and articles' },
  { to: '/faq', icon: 'search', title: 'FAQ', text: 'Answers to common questions' },
  { to: '/support', icon: 'headset', title: 'Client support', text: 'Help for existing clients' },
  { to: '/contact', icon: 'mail', title: 'Contact', text: 'Talk to our team' },
];

export default function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(null); // which mega menu is open
  const [hover, setHover] = useState(null); // which nav item the pill sits under
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeTimer = useRef(null);
  const { pathname } = useLocation();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 30);
    if (y > 520 && y > prev + 4 && !open) setHidden(true);
    else if (y < prev - 4) setHidden(false);
  });

  useEffect(() => { setOpen(null); setMobileOpen(false); setHover(null); }, [pathname]);
  useEffect(() => { document.documentElement.classList.toggle('no-scroll', mobileOpen); }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen((s) => !s); }
      if (e.key === 'Escape') { setOpen(null); setMobileOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openMenu = (key) => { clearTimeout(closeTimer.current); setOpen(key); };
  const closeSoon = () => { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => { setOpen(null); setHover(null); }, 160); };
  const hasMega = (key) => ['services', 'industries', 'company'].includes(key);
  const isActive = (m) => (m.key === 'company' ? ['/about', '/faq', '/support', '/contact'].some((p) => pathname.startsWith(p)) : pathname.startsWith(m.to));

  return (
    <>
      <motion.header className={`nx ${scrolled || open ? 'is-solid' : ''}`} animate={{ y: hidden ? -130 : 0 }} transition={{ duration: 0.35, ease }}>
        <div className={`nx-utility ${scrolled ? 'collapsed' : ''}`}>
          <div className="nx-wrap nx-utility-inner">
            <a className="nx-support-line" href={`tel:${company.supportPhone.replace(/[^+\d]/g, '')}`}>
              <span className="pulse-dot" /> 24/7 critical support <strong>{company.supportPhone}</strong>
            </a>
            <nav aria-label="Utility">
              <Link to="/insights">Insights</Link>
              <a href={company.portalUrl}>Client portal</a>
              <Link to="/support">Support</Link>
              <Link to="/contact">Contact</Link>
            </nav>
          </div>
        </div>

        <div className="nx-wrap">
          <div className="nx-bar" onMouseLeave={closeSoon}>
            <Link to="/" className="nx-brand" aria-label="Veylan Systems home">
              <img src="/brand/mark-white.png" alt="" width="42" height="20" />
              <span>Veylan<em>Systems</em></span>
            </Link>

            <nav className="nx-nav" aria-label="Main">
              <ul onMouseLeave={() => !open && setHover(null)}>
                {menus.map((m) => (
                  <li key={m.key} onMouseEnter={() => { setHover(m.key); if (hasMega(m.key)) openMenu(m.key); else closeSoon(); }}>
                    <NavLink
                      to={m.to}
                      className={`nx-link ${isActive(m) ? 'active' : ''}`}
                      aria-expanded={hasMega(m.key) ? open === m.key : undefined}
                      aria-haspopup={hasMega(m.key) ? 'true' : undefined}
                      onFocus={() => { setHover(m.key); if (hasMega(m.key)) openMenu(m.key); }}
                    >
                      {hover === m.key && <motion.span layoutId="nx-pill" className="nx-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                      <span className="nx-link-label">{m.label}</span>
                      {hasMega(m.key) && <Icon name="chevron" size={14} className={`nx-chev ${open === m.key ? 'up' : ''}`} />}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="nx-actions">
              <button type="button" className="nx-search" onClick={() => setSearchOpen(true)} aria-label="Search the site (Ctrl+K)">
                <Icon name="search" size={17} />
                <span className="nx-search-label">Search</span>
                <kbd>Ctrl K</kbd>
              </button>
              <Link to="/contact?topic=quote" className="nx-btn ghost">Get a quote</Link>
              <Link to="/contact" className="nx-btn primary">Talk to an expert <Icon name="arrowUpRight" size={15} /></Link>
              <button type="button" className="nx-burger" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} onClick={() => setMobileOpen((o) => !o)}>
                <span /><span />
              </button>
            </div>

            <AnimatePresence>
              {open && (
                <motion.div
                  key="mega"
                  className="nx-mega"
                  onMouseEnter={() => openMenu(open)}
                  onMouseLeave={closeSoon}
                  initial={{ opacity: 0, y: -8, clipPath: 'inset(0 0 100% 0 round 22px)' }}
                  animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 22px)' }}
                  exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.35, ease }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={open} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.2, ease }}>
                      {open === 'services' && <ServicesMega />}
                      {open === 'industries' && <IndustriesMega />}
                      {open === 'company' && <CompanyMega />}
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence>{mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} onSearch={() => { setMobileOpen(false); setSearchOpen(true); }} />}</AnimatePresence>
      </motion.header>
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

/** Services menu with a live preview panel that follows the hovered service. */
function ServicesMega() {
  const [preview, setPreview] = useState('managed-it');
  const s = serviceBySlug[preview];
  const tone = services.findIndex((x) => x.slug === preview) % 6;
  return (
    <div className="nx-mega-services">
      <div className="nx-mega-cols">
        {serviceGroups.map((g) => (
          <div key={g.title} className="nx-mega-col">
            <p className="nx-mega-head">{g.title}</p>
            {g.slugs.map((slug) => {
              const x = serviceBySlug[slug];
              return (
                <Link key={slug} to={`/services/${slug}`} className={`nx-mega-link ${preview === slug ? 'on' : ''}`} onMouseEnter={() => setPreview(slug)} onFocus={() => setPreview(slug)}>
                  <span className="nx-mega-icon"><Icon name={x.icon} size={18} /></span>
                  <span>{x.title}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </div>
      <Link to={`/services/${preview}`} className={`nx-preview tone-${tone}`}>
        <span className="art" aria-hidden="true" />
        <AnimatePresence mode="wait">
          <motion.div key={preview} className="nx-preview-body" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22, ease }}>
            <span className="nx-preview-icon"><Icon name={s.icon} size={22} /></span>
            <p className="nx-preview-kicker">{s.title}</p>
            <strong>{serviceHome[preview]?.headline || s.menu}</strong>
            <ul>{(serviceHighlights[preview] || []).map((h) => <li key={h}><Icon name="check" size={14} stroke={2.4} /> {h}</li>)}</ul>
            <span className="nx-preview-cta">Explore {s.title.toLowerCase()} <Icon name="arrow" size={15} /></span>
          </motion.div>
        </AnimatePresence>
      </Link>
      <div className="nx-mega-foot">
        <Link to="/services">All ten services <Icon name="arrow" size={14} /></Link>
        <Link to="/contact">Not sure where to start? Talk to an expert <Icon name="arrow" size={14} /></Link>
      </div>
    </div>
  );
}

function IndustriesMega() {
  return (
    <div className="nx-mega-industries">
      {industries.map((ind) => (
        <Link key={ind.title} to="/industries" className="nx-ind-card">
          <span className="nx-ind-img"><img src={industryImages[ind.title]} alt="" loading="lazy" /></span>
          <span className="nx-ind-text">
            <strong><Icon name={ind.icon} size={16} /> {ind.title}</strong>
            <small>{ind.short}</small>
          </span>
        </Link>
      ))}
      <div className="nx-mega-foot">
        <Link to="/industries">All industries <Icon name="arrow" size={14} /></Link>
      </div>
    </div>
  );
}

function CompanyMega() {
  return (
    <div className="nx-mega-company">
      <div className="nx-company-links">
        {companyLinks.map((c) => (
          <Link key={c.title} to={c.to} className="nx-mega-link tall">
            <span className="nx-mega-icon"><Icon name={c.icon} size={18} /></span>
            <span><strong>{c.title}</strong><small>{c.text}</small></span>
          </Link>
        ))}
      </div>
      <Link to="/about" className="nx-company-card">
        <img src="/media/about-team.jpg" alt="" loading="lazy" />
        <span className="nx-company-card-text">
          <strong>An extension of your team</strong>
          <small>Meet the people behind Veylan Systems</small>
        </span>
      </Link>
    </div>
  );
}

function MobileMenu({ onClose, onSearch }) {
  const [section, setSection] = useState(null);
  const item = { hidden: { opacity: 0, y: 14 }, show: (i) => ({ opacity: 1, y: 0, transition: { delay: 0.05 * i + 0.1, duration: 0.35, ease } }) };
  const groups = {
    services: [{ to: '/services', label: 'All services' }, ...services.map((s) => ({ to: `/services/${s.slug}`, label: s.title }))],
    industries: [{ to: '/industries', label: 'All industries' }, ...industries.map((i) => ({ to: '/industries', label: i.title }))],
    company: companyLinks.map((c) => ({ to: c.to, label: c.title })),
  };
  return (
    <motion.div className="nx-mobile" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }} transition={{ duration: 0.35, ease }}>
      <button type="button" className="nx-mobile-search" onClick={onSearch}><Icon name="search" size={18} /> Search the site</button>
      <ul>
        {menus.map((m, i) => (
          <motion.li key={m.key} custom={i} variants={item} initial="hidden" animate="show">
            {groups[m.key] ? (
              <>
                <button type="button" className="nx-mobile-link" aria-expanded={section === m.key} onClick={() => setSection(section === m.key ? null : m.key)}>
                  {m.label} <Icon name="chevron" size={20} className={`nx-chev ${section === m.key ? 'up' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {section === m.key && (
                    <motion.ul className="nx-mobile-sub" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }}>
                      {groups[m.key].map((g) => <li key={g.label}><Link to={g.to} onClick={onClose}>{g.label}</Link></li>)}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </>
            ) : (
              <Link to={m.to} className="nx-mobile-link" onClick={onClose}>{m.label}</Link>
            )}
          </motion.li>
        ))}
      </ul>
      <div className="nx-mobile-cta">
        <Link to="/contact" className="nx-btn primary" onClick={onClose}>Talk to an expert</Link>
        <Link to="/contact?topic=quote" className="nx-btn ghost" onClick={onClose}>Get a quote</Link>
        <a className="nx-mobile-phone" href={`tel:${company.supportPhone.replace(/[^+\d]/g, '')}`}><Icon name="phone" size={16} /> 24/7 support {company.supportPhone}</a>
      </div>
    </motion.div>
  );
}
