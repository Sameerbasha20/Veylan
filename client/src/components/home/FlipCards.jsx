import { problems } from '../../content/site.js';
import { Reveal } from '../motion.jsx';

/** Challenges as a two-column ledger: what goes wrong, and what we do about it. */
export default function FlipCards() {
  return (
    <div className="ledger">
      <div className="ledger-head" aria-hidden="true">
        <span />
        <span>The problem</span>
        <span>What we do</span>
      </div>
      {problems.map((p, i) => (
        <Reveal key={p.title} className="ledger-row" delay={i * 0.05} y={12}>
          <span className="ledger-num">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3>{p.title}</h3>
            <p>{p.problem}</p>
          </div>
          <p className="ledger-fix">{p.fix}</p>
        </Reveal>
      ))}
    </div>
  );
}
