import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo.js';
import { seo, industries, industryImages } from '../content/site.js';
import PageHero from '../components/PageHero.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Icon from '../components/Icon.jsx';
import { Reveal, Stagger, StaggerItem } from '../components/motion.jsx';

export default function Industries() {
  useSeo(seo.industries);
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Built for businesses where *downtime* costs money."
        sub="Every industry breaks in its own way. Here's what we focus on for the teams we support most."
      />

      <section className="section">
        <div className="container industry-detail-list">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} className={`industry-detail tone-p${i}`} y={50}>
              <div className="industry-detail-art">
                <img className="industry-detail-img" src={industryImages[ind.title]} alt="" loading="lazy" />
                <span className="art art-tint" aria-hidden="true" />
                <span className="art-card-icon"><Icon name={ind.icon} size={26} stroke={1.7} /></span>
                <span className="industry-detail-num">0{i + 1}</span>
                <h2>{ind.title}</h2>
              </div>
              <div className="industry-detail-body">
                <p className="industry-short">{ind.short}</p>
                <p className="lead">{ind.body}</p>
                <p className="mini-label">Typical work</p>
                <Stagger as="ul" className="tag-list" gap={0.05}>
                  {ind.work.map((w) => (
                    <StaggerItem as="li" key={w}>{w}</StaggerItem>
                  ))}
                </Stagger>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section-dark">
        <div className="container narrow center">
          <Reveal as="h2" className="h2">Don't see your industry?</Reveal>
          <Reveal as="p" className="lead dark-lead" delay={0.08}>
            We work with all kinds of businesses with 10 to 500 people. If downtime hurts, we can probably help. Book a call and we'll tell you straight whether we're a good fit.
          </Reveal>
          <Reveal delay={0.15}>
            <Link to="/contact" className="btn btn-primary btn-lg">Book a call <Icon name="arrow" size={18} /></Link>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
