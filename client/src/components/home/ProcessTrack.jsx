import { Link } from 'react-router-dom';
import { steps } from '../../content/site.js';
import { Reveal } from '../motion.jsx';
import Icon from '../Icon.jsx';

/** How we work: four steps on a simple timeline, read left to right. No scroll effects. */
export default function ProcessTrack({ heading }) {
  return (
    <section className="track-section steps-plain">
      <div className="container">
        <div className="steps-head">
          {heading}
          <Reveal className="steps-aside" delay={0.1}>
            <p>Most clients are fully set up within a month.</p>
            <Link to="/contact" className="btn btn-white">Talk to an expert <Icon name="arrow" size={17} /></Link>
          </Reveal>
        </div>
        <ol className="steps-line">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} y={10}>
              <span className="steps-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="steps-when">{s.when}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
