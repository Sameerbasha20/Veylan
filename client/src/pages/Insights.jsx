import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useSeo } from '../hooks/useSeo.js';
import { categories, fetchArticles } from '../content/insights.js';
import { CardsSkeleton } from '../components/Skeleton.jsx';
import { articleCover } from '../content/site.js';
import SampleTag from '../components/SampleTag.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Icon from '../components/Icon.jsx';
import { Reveal } from '../components/motion.jsx';

const ease = [0.22, 1, 0.36, 1];
export const categoryIcon = { Security: 'shield', Cloud: 'cloud', 'Managed IT': 'server', Strategy: 'compass', Software: 'database', 'Case studies': 'briefcase' };

export function formatDate(iso) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export function ArticleCard({ a, i }) {
  return (
    <Link to={`/insights/${a.slug}`} className={`article-card tone-${i % 6}`}>
      <div className="article-card-top">
        <img className="article-cover" src={articleCover(a)} alt="" loading="lazy" />
        <span className="article-chip"><Icon name={categoryIcon[a.category]} size={14} /> {a.category}</span>
      </div>
      <div className="article-card-body">
        <span className="article-meta">{formatDate(a.date)} · {a.minutes} min read {a.category === 'Case studies' && <SampleTag />}</span>
        <h3>{a.title}</h3>
        <p>{a.excerpt}</p>
        <span className="card-link">{a.category === 'Case studies' ? 'Read the case study' : 'Read article'} <Icon name="arrow" size={16} /></span>
      </div>
    </Link>
  );
}

export default function Insights() {
  useSeo({
    title: 'Insights: Practical IT Advice for Growing Businesses, Veylan Systems',
    description: 'Plain-language articles on security, cloud, managed IT and IT planning from the Veylan Systems team.',
  });
  // /insights?topic=Case%20studies opens on that topic.
  const [params] = useSearchParams();
  const [cat, setCat] = useState(categories.includes(params.get('topic')) ? params.get('topic') : 'All');
  const [articles, setArticles] = useState(null); // null = loading
  const [error, setError] = useState('');

  useEffect(() => {
    fetchArticles().then(setArticles).catch((e) => setError(e.message));
  }, []);
  useEffect(() => {
    if (cat === 'All' || !articles) return undefined;
    const t = setTimeout(() => document.querySelector('.insights-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
    return () => clearTimeout(t);
  }, [articles]); // eslint-disable-line react-hooks/exhaustive-deps

  const list = articles || [];
  const featured = list.find((a) => a.featured) || list[0];
  const rest = list.filter((a) => a !== featured);
  const matching = cat === 'All' ? rest : list.filter((a) => a.category === cat);
  // Show nine at a time so the page doesn't run on forever.
  const [limit, setLimit] = useState(9);
  const shown = matching.slice(0, limit);

  return (
    <>
      <section className="mx-hero">
        <div className="container">
          <div className="mx-rule">
            <span>Veylan Systems</span>
            <span>{articles ? `${articles.length} articles` : 'Practical IT advice'}</span>
            <span>Updated {list[0] ? formatDate(list.reduce((m, a) => (a.date > m ? a.date : m), list[0].date)) : 'regularly'}</span>
          </div>
          <div className="mx-head">
            <motion.h1 className="mx-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
              Insights<span>.</span>
            </motion.h1>
            <motion.p className="mx-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25, ease }}>
              Practical IT advice and case studies, without the jargon. Short reads on support, security, cloud, software and planning, written for owners and office managers.
            </motion.p>
          </div>
          <div className="mx-cats">
            {categories.filter((c) => c !== 'All').map((c) => (
              <button type="button" key={c} onClick={() => { setCat(c); setLimit(9); document.querySelector('.insights-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>
                <Icon name={categoryIcon[c]} size={15} /> {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {error && (
        <section className="section"><div className="container"><p className="form-alert">{error} Please refresh the page.</p></div></section>
      )}
      {articles === null && !error && (
        <section className="section"><div className="container"><CardsSkeleton count={6} /></div></section>
      )}
      {articles && articles.length === 0 && (
        <section className="section"><div className="container center"><p className="lead">New articles are on their way. Check back soon.</p></div></section>
      )}

      {featured && (
      <section className="section insights-featured">
        <div className="container">
          <Reveal y={50}>
            <Link to={`/insights/${featured.slug}`} className="featured-article tone-0">
              <div className="featured-art">
                <img className="article-cover" src={articleCover(featured)} alt="" />
                <span className="article-chip"><Icon name={categoryIcon[featured.category]} size={14} /> {featured.category}</span>
                <span className="featured-label">Featured</span>
              </div>
              <div className="featured-body">
                <span className="article-meta">{formatDate(featured.date)} · {featured.minutes} min read</span>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <span className="btn btn-primary">Read article <Icon name="arrow" size={17} /></span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>
      )}

      {rest.length > 0 && (
      <section className="section section-mist insights-list">
        <div className="container">
          <div className="insights-toolbar">
            <Reveal as="h2" className="h2">Latest articles</Reveal>
            <div className="faq-tabs" role="tablist" aria-label="Filter articles by topic">
              {categories.map((c) => (
                <button key={c} role="tab" aria-selected={cat === c} className={`faq-tab ${cat === c ? 'on' : ''}`} onClick={() => { setCat(c); setLimit(9); }}>
                  {cat === c && <motion.span layoutId="insight-tab-bg" className="faq-tab-bg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  <span className="faq-tab-label">{c}</span>
                </button>
              ))}
            </div>
          </div>
          <motion.div className="articles-grid" layout>
            <AnimatePresence mode="popLayout">
              {shown.map((a, i) => (
                <motion.div
                  key={a.slug}
                  layout
                  initial={{ opacity: 0, y: 40, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease }}
                >
                  <ArticleCard a={a} i={list.indexOf(a)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {shown.length === 0 && <p className="lead insights-empty">No articles in this topic yet.</p>}
          {matching.length > shown.length && (
            <div className="insights-more">
              <button type="button" className="btn btn-ghost" onClick={() => setLimit((n) => n + 9)}>
                Show more <span>({matching.length - shown.length} left)</span>
              </button>
            </div>
          )}
        </div>
      </section>
      )}

      <CtaBand
        variant="editorial"
        label="Talk to us"
        title="Want advice for your own setup?"
        text="Articles only go so far. Our consultants can review your actual environment and recommend what to prioritize."
      />
    </>
  );
}
