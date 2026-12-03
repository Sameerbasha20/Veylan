import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ReactLenis, useLenis } from 'lenis/react';

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
const Services = lazy(() => import('./pages/Services.jsx'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail.jsx'));
const Insights = lazy(() => import('./pages/Insights.jsx'));
const InsightArticle = lazy(() => import('./pages/InsightArticle.jsx'));
const Industries = lazy(() => import('./pages/Industries.jsx'));
const Pricing = lazy(() => import('./pages/Pricing.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Faq = lazy(() => import('./pages/Faq.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Support = lazy(() => import('./pages/Support.jsx'));
const ThankYou = lazy(() => import('./pages/ThankYou.jsx'));
const Legal = lazy(() => import('./pages/Legal.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion.js';
import { trackPage } from './lib/pageEvents.js';
import { PageSkeleton } from './components/Skeleton.jsx';

const AdminApp = lazy(() => import('./pages/admin/AdminApp.jsx'));

function ScrollReset() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();
  useEffect(() => {
    if (hash) return;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname, hash, lenis]);
  // Wait for the page transition so the new page's title is in place.
  useEffect(() => {
    const t = setTimeout(() => trackPage(pathname + window.location.search), 700);
    return () => clearTimeout(t);
  }, [pathname]);
  return null;
}

const pageVariants = {
  initial: { opacity: 0, y: 14 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2, ease: 'easeIn' } },
};

function MarketingSite() {
  const location = useLocation();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <ScrollReset />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main id="main" key={location.pathname} variants={pageVariants} initial="initial" animate="enter" exit="exit">
          <Suspense fallback={<PageSkeleton />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/:slug" element={<InsightArticle />} />
            <Route path="/how-it-works" element={<Navigate to="/" replace />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/support" element={<Support />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/privacy" element={<Legal kind="privacy" />} />
            <Route path="/terms" element={<Legal kind="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </>
  );
}

export default function App() {
  const reduced = usePrefersReducedMotion();
  const { pathname } = useLocation();

  if (pathname.startsWith('/admin')) return (
    <Suspense fallback={null}>
      <AdminApp />
    </Suspense>
  );

  return (
    <MotionConfig reducedMotion="user">
      {reduced ? (
        <MarketingSite />
      ) : (
        <ReactLenis root options={{ lerp: 0.1, wheelMultiplier: 1, anchors: true }}>
          <MarketingSite />
        </ReactLenis>
      )}
    </MotionConfig>
  );
}
