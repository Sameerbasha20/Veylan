import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { nav, services, serviceGroups, serviceBySlug, challenges } from '../content/site.js';
import Icon from './Icon.jsx';

const ease = [0.22, 1, 0.36, 1];

export default function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef(null);
  const { pathname } = useLocation();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    // Hide on fast scroll down, show again on scroll up.
    setHidden(y > 480 && y > prev + 4 && !megaOpen);
    if (y < prev - 4) setHidden(false);
  });

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle('no-scroll', mobileOpen);
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMegaSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const solid = scrolled || megaOpen;

  return (
    <motion.header
      className={`site-header ${solid ? 'is-solid' : ''}`}
      animate={{ y: hidden ? -110 : 0 }}
      transition={{ duration: 0.35, ease }}
    >
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="Veylan Systems home">
          <img src="/brand/mark-white.png" alt="" className="brand-mark light" width="44" height="21" />
          <img src="/brand/mark-navy.png" alt="" className="brand-mark dark" width="44" height="21" />
          <span className="brand-name">Veylan Systems</span>
        </Link>

        <nav className="main-nav" aria-label="Main">
          <ul>
            {nav.map((item) =>
              item.mega ? (
                <li key={item.to} onMouseEnter={openMega} onMouseLeave={closeMegaSoon} className="has-mega">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => `nav-link ${isActive || pathname.startsWith('/services') ? 'active' : ''}`}
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    onFocus={openMega}
                  >
                    {item.label}
                    <Icon name="chevron" size={15} className={`chev ${megaOpen ? 'up' : ''}`} />
                  </NavLink>
                </li>
              ) : (
                <li key={item.to}>
                  <NavLink to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    {item.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="header-cta">
          <Link to="/support" className="btn btn-ghost btn-sm hide-sm">Client support</Link>
          <Link to="/contact" className="btn btn-primary btn-sm">
            <span className="hide-xs">Book a free IT review</span>
            <span className="show-xs">Free review</span>
            <Icon name="arrowUpRight" size={16} />
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {megaOpen && (
          <motion.div
            className="mega"
            onMouseEnter={openMega}
            onMouseLeave={closeMegaSoon}
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99, transition: { duration: 0.16 } }}
            transition={{ duration: 0.28, ease }}
          >
            <div className="mega-inner">
              {serviceGroups.map((g, gi) => (
                <motion.div
                  key={g.title}
                  className="mega-col"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * gi + 0.05, duration: 0.3, ease }}
                >
                  <p className="mega-head">{g.title}</p>
                  {g.slugs.map((slug) => {
                    const s = serviceBySlug[slug];
                    return (
                      <Link key={slug} to={`/services/${slug}`} className="mega-link" onBlur={closeMegaSoon} onFocus={openMega}>
                        <span className="mega-icon"><Icon name={s.icon} size={20} /></span>
                        <span>
                          <strong>{s.title}</strong>
                          <small>{s.menu}</small>
                        </span>
                      </Link>
                    );
                  })}
                </motion.div>
              ))}
              <motion.div
                className="mega-col mega-needs"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.3, ease }}
              >
                <p className="mega-head">By challenge</p>
                <ul>
                  {challenges.map((c) => (
                    <li key={c.label}>
                      <Link to={`/services/${c.slug}`} onBlur={closeMegaSoon} onFocus={openMega}>{c.label}</Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
            <div className="mega-foot">
              <Link to="/contact" className="mega-promo-strip" onBlur={closeMegaSoon} onFocus={openMega}>
                <strong>Not sure where to start?</strong>
                <span>Thirty minutes with us and you'll know what to fix first.</span>
                <span className="mega-promo-cta">Book a free IT review <Icon name="arrow" size={15} /></span>
              </Link>
              <span className="mega-foot-links">
                <Link to="/services">All services <Icon name="arrow" size={15} /></Link>
                <Link to="/pricing">Plans and pricing <Icon name="arrow" size={15} /></Link>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </motion.header>
  );
}

function MobileMenu({ onClose }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const item = {
    hidden: { opacity: 0, x: 24 },
    show: (i) => ({ opacity: 1, x: 0, transition: { delay: 0.06 * i + 0.1, duration: 0.4, ease } }),
  };
  return (
    <motion.div
      className="mobile-menu"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.3, ease } }}
      transition={{ duration: 0.45, ease }}
    >
      <ul>
        <motion.li custom={0} variants={item} initial="hidden" animate="show">
          <button type="button" className="mobile-link" onClick={() => setServicesOpen((o) => !o)} aria-expanded={servicesOpen}>
            Services <Icon name="chevron" size={20} className={`chev ${servicesOpen ? 'up' : ''}`} />
          </button>
          <AnimatePresence initial={false}>
            {servicesOpen && (
              <motion.ul
                className="mobile-sub"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease }}
              >
                <li><Link to="/services" onClick={onClose}>All services</Link></li>
                {services.map((s) => (
                  <li key={s.slug}><Link to={`/services/${s.slug}`} onClick={onClose}>{s.title}</Link></li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </motion.li>
        {nav.filter((n) => !n.mega).concat([{ label: 'FAQ', to: '/faq' }, { label: 'Client support', to: '/support' }]).map((n, i) => (
          <motion.li key={n.to} custom={i + 1} variants={item} initial="hidden" animate="show">
            <Link to={n.to} className="mobile-link" onClick={onClose}>{n.label}</Link>
          </motion.li>
        ))}
      </ul>
      <motion.div className="mobile-cta" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.45 } }}>
        <Link to="/contact" className="btn btn-primary btn-block" onClick={onClose}>Book a free IT review</Link>
      </motion.div>
    </motion.div>
  );
}
