import { parseBody } from '../content/insights.js';
import Icon from './Icon.jsx';
import { Reveal, Stagger, StaggerItem } from './motion.jsx';

/** Renders article text written in the admin editor format. `animated` adds scroll reveals (off in the admin preview). */
export default function ArticleBody({ text, animated = true }) {
  const blocks = parseBody(text);
  return blocks.map(([type, content], i) => {
    if (type === 'h') return animated ? <Reveal as="h2" key={i}>{content}</Reveal> : <h2 key={i}>{content}</h2>;
    if (type === 'ul') {
      const items = content.map((li, j) => {
        const inner = <><span className="check"><Icon name="check" size={14} stroke={2.6} /></span>{li}</>;
        return animated ? <StaggerItem as="li" key={j}>{inner}</StaggerItem> : <li key={j}>{inner}</li>;
      });
      return animated ? <Stagger as="ul" key={i} gap={0.06}>{items}</Stagger> : <ul key={i}>{items}</ul>;
    }
    return animated ? <Reveal as="p" key={i}>{content}</Reveal> : <p key={i}>{content}</p>;
  });
}
