// Google Analytics 4. Nothing loads unless VITE_GA_ID (e.g. G-XXXXXXXXXX) is set at build time,
// in client/.env.local for local builds or in the Vercel project's Environment Variables.
const GA_ID = import.meta.env.VITE_GA_ID;
let ready = false;

function init() {
  if (ready || !GA_ID || typeof window === 'undefined') return ready;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); }; // eslint-disable-line prefer-rest-params
  window.gtag('js', new Date());
  // Page views are sent manually on each route change (this is a single-page app).
  window.gtag('config', GA_ID, { send_page_view: false, anonymize_ip: true });
  ready = true;
  return ready;
}

/** Record a page view. Admin pages are never tracked. */
export function trackPage(path) {
  if (path.startsWith('/admin') || !init()) return;
  window.gtag('event', 'page_view', { page_path: path, page_location: window.location.href, page_title: document.title });
}

/** Record a custom event, e.g. trackEvent('generate_lead', { topic: 'quote' }). */
export function trackEvent(name, params = {}) {
  if (!init()) return;
  window.gtag('event', name, params);
}

// Phone and email clicks count as leads too.
if (GA_ID && typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href^="tel:"], a[href^="mailto:"]');
    if (!a || window.location.pathname.startsWith('/admin')) return;
    const type = a.getAttribute('href').startsWith('tel:') ? 'phone' : 'email';
    trackEvent('contact_click', { method: type, source: window.location.pathname });
  });
}
