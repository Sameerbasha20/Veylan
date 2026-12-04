import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import { fetchArticle, fetchArticles } from '../content/insights.js';
import { ArticleSkeleton } from '../components/Skeleton.jsx';
import ArticleBody from '../components/ArticleBody.jsx';
import { articleCover } from '../content/site.js';
import SampleTag from '../components/SampleTag.jsx';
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
  if (a === undefined) return <section className="rx-hero rx-loading"><ArticleSkeleton /></section>;

  const more = [...all.filter((x) => x.slug !== a.slug && x.category === a.category), ...all.filter((x) => x.slug !== a.slug && x.category !== a.category)].slice(0, 3);

  return (
    <>
      <motion.div className="read-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <header className="rx-hero">
        <div className="container rx-head">
          <motion.div className="rx-top" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
            <Link to="/insights" className="rx-back"><Icon name="arrow" size={15} className="flip-x" /> All insights</Link>
            <span className="rx-cat">{a.category}</span>
            {a.category === 'Case studies' && <SampleTag />}
          </motion.div>
          <SplitHeading as="h1" className="rx-title" text={a.title} delay={0.1} />
          <motion.p className="rx-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            <span className="rx-avatar"><img src="/brand/mark-white.png" alt="" /></span>
            <span><strong>Veylan Systems team</strong><small>{formatDate(a.date)} · {a.minutes} min read</small></span>
          </motion.p>
        </div>
        <motion.div className="container rx-cover" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.25, ease }}>
          <img src={articleCover(a)} alt="" />
        </motion.div>
      </header>

      <article className="section article-body">
        <div className="container article-container">
          <Reveal as="p" className="article-lead">{a.excerpt}</Reveal>
          <ArticleBody text={a.body} />
          <Reveal className="article-aside">
            <strong>Want a second opinion on your setup?</strong>
            <span>Talk to one of our consultants about your environment and get practical, written recommendations.</span>
            <Link to="/contact" className="btn btn-primary btn-sm">Contact us <Icon name="arrow" size={16} /></Link>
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

      <CtaBand
        variant="note"
        title="Found this useful?"
        text="We can look at your own setup and tell you what to fix first."
        label="Get in touch"
      />
    </>
  );
}
