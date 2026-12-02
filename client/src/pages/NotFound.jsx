import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import HeroBackdrop from '../components/HeroBackdrop.jsx';

export default function NotFound() {
  useSeo({ title: 'Page not found, Veylan Systems' });
  return (
    <section className="status-page">
      <HeroBackdrop />
      <div className="container narrow center">
        <motion.p className="big-404" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>404</motion.p>
        <h1 className="page-title">This page has gone missing.</h1>
        <p className="page-sub">Even our monitoring couldn't find it. It may have moved, or the link might be wrong.</p>
        <div className="hero-actions center">
          <Link to="/" className="btn btn-primary">Back to home</Link>
          <Link to="/contact" className="btn btn-outline-light">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
