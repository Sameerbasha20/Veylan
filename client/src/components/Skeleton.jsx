/** Grey placeholder blocks shown while content loads. */
export function Bone({ w, h = 14, r, className = '', style }) {
  return <span className={`skel ${className}`} style={{ width: w, height: h, borderRadius: r, ...style }} aria-hidden="true" />;
}

/** Article / resource cards. */
export function CardsSkeleton({ count = 3 }) {
  return (
    <div className="skel-cards" role="status" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => (
        <div className="skel-card" key={i}>
          <Bone h={180} r={14} w="100%" />
          <Bone w="35%" h={12} style={{ marginTop: 20 }} />
          <Bone w="90%" h={22} style={{ marginTop: 14 }} />
          <Bone w="70%" h={22} style={{ marginTop: 8 }} />
          <Bone w="100%" style={{ marginTop: 18 }} />
          <Bone w="80%" style={{ marginTop: 8 }} />
        </div>
      ))}
    </div>
  );
}

/** Long-form article. */
export function ArticleSkeleton() {
  return (
    <div className="container skel-article" role="status" aria-label="Loading article">
      <Bone w={120} h={12} />
      <Bone w="85%" h={44} style={{ marginTop: 22 }} />
      <Bone w="60%" h={44} style={{ marginTop: 10 }} />
      <Bone w={220} h={14} style={{ marginTop: 26 }} />
      <Bone w="100%" h={380} r={20} style={{ marginTop: 36 }} />
      {Array.from({ length: 6 }, (_, i) => <Bone key={i} w={i % 3 === 2 ? '70%' : '100%'} style={{ marginTop: 16 }} />)}
    </div>
  );
}

/** Whole page, shown while a page's code loads. Shape loosely follows hero + content grid. */
export function PageSkeleton() {
  return (
    <div className="skel-page" role="status" aria-label="Loading page">
      <div className="container">
        <Bone w={140} h={12} />
        <Bone w="70%" h={56} style={{ marginTop: 22 }} />
        <Bone w="45%" h={56} style={{ marginTop: 12 }} />
        <Bone w="52%" h={16} style={{ marginTop: 28 }} />
        <Bone w="40%" h={16} style={{ marginTop: 10 }} />
        <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
          <Bone w={170} h={50} r={999} />
          <Bone w={140} h={50} r={999} />
        </div>
        <div className="skel-grid">
          {Array.from({ length: 3 }, (_, i) => <Bone key={i} h={220} r={18} w="100%" />)}
        </div>
      </div>
    </div>
  );
}

/** Row of logo placeholders. */
export function LogosSkeleton({ count = 6 }) {
  return (
    <ul className="static-row" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => <li key={i}><Bone w={120} h={36} r={8} /></li>)}
    </ul>
  );
}
