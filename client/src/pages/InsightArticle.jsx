import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import { fetchArticle, fetchArticles } from '../content/insights.js';
import ArticleBody from '../components/ArticleBody.jsx';
import HeroBackdrop from '../components/HeroBackdrop.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Icon from '../components/Icon.jsx';
import NotFound from './NotFound.jsx';
import { Reveal, SplitHeading, Stagger, StaggerItem } from '../components/motion.jsx';
import { ArticleCard, formatDate } from './Insights.jsx';

const ease = [0.22, 1, 0.36, 1];

export default function InsightArticle() {
  const { slug } = useParams();
  const [a, setA] = useState(undefined); // undefined = loading, null = not found
  const [all, setAll] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => {
    setA(undefined);
    fetchArticle(slug).then(setA).catch((e) => setError(e.message));
    fetchArticles().then(setAll).catch(() => {});
  }, [slug]);
  useSeo(a ? { title: `${a.title}, Veylan Systems`, description: a.excerpt } : { title: 'Insights, Veylan Systems' });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });

  if (error) return <section className="section"><div className="container"><p className="form-alert">{error} Please refresh the page.</p></div></section>;
  if (a === null) return <NotFound />;
  if (a === undefined) return <section className="status-page"><HeroBackdrop /><div className="container center insights-loading light"><span className="spinner" /> Loading article...</div></section>;

  const more = [...all.filter((x) => x.slug !== a.slug && x.category === a.category), ...all.filter((x) => x.slug !== a.slug && x.category !== a.category)].slice(0, 3);

  return (
    <>
      <motion.div className="read-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <section className="page-hero compact article-hero">
        <HeroBackdrop />
        <div className="container article-hero-inner">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
            <Link to="/insights" className="back-link-light"><Icon name="arrow" size={15} className="flip-x" /> All insights</Link>
          </motion.div>
          <motion.p className="hero-badge" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05, ease }}>
            <span className="pulse-dot" /> {a.category}
          </motion.p>
          <SplitHeading as="h1" className="page-title article-title" text={a.title} delay={0.15} />
          <motion.p className="article-hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            Veylan Systems team · {formatDate(a.date)} · {a.minutes} min read
          </motion.p>
        </div>
      </section>

      <article className="section article-body">
        <div className="container article-container">
          <Reveal as="p" className="article-lead">{a.excerpt}</Reveal>
          <ArticleBody text={a.body} />
          <Reveal className="article-aside">
            <strong>Want a second opinion on your setup?</strong>
            <span>Talk to one of our consultants about your environment and get practical, written recommendations.</span>
            <Link to="/contact" className="btn btn-primary btn-sm">Talk to an expert <Icon name="arrow" size={16} /></Link>
          </Reveal>
        </div>
      </article>

      <section className="section section-mist">
        <div className="container">
          {more.length > 0 && <Reveal as="h2" className="h2 more-title">More insights</Reveal>}
          <Stagger className="articles-grid" gap={0.08}>
            {more.map((m) => (
              <StaggerItem key={m.slug}><ArticleCard a={m} i={all.indexOf(m)} /></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
