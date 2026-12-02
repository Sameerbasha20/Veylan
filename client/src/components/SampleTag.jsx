import { SHOW_SAMPLE_BADGE } from '../content/site.js';

/** Small "Sample" label on placeholder content. Turn off with SHOW_SAMPLE_BADGE in content/site.js. */
export default function SampleTag({ children = 'Sample', className = '' }) {
  if (!SHOW_SAMPLE_BADGE) return null;
  return <span className={`sample-tag ${className}`}>{children}</span>;
}
