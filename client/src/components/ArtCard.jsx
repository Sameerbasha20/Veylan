import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

/** White card with a brand "art" header (navy to blue, grid and ring), like the home page deck. */
export default function ArtCard({ to, tone = 0, icon, num, title, text, items, cta, className = '' }) {
  return (
    <Link to={to} className={`art-card tone-${tone % 6} ${className}`}>
      <div className="art-card-top">
        <span className="art" aria-hidden="true" />
        <span className="art-card-icon"><Icon name={icon} size={24} stroke={1.7} /></span>
        {num && <span className="art-card-num">{num}</span>}
      </div>
      <div className="art-card-body">
        <h3>{title}</h3>
        {text && <p>{text}</p>}
        {items && (
          <ul>
            {items.map((h) => (
              <li key={h}><Icon name="check" size={15} stroke={2.4} /> {h}</li>
            ))}
          </ul>
        )}
        <span className="card-link">{cta || 'Learn more'} <Icon name="arrow" size={16} /></span>
      </div>
    </Link>
  );
}
