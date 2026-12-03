/** Statement paragraph (the word-by-word scroll highlight was removed). */
export default function ScrubText({ text, className = '' }) {
  return <p className={`scrub-text ${className}`}>{text}</p>;
}
