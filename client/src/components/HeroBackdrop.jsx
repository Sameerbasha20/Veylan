/** The home page's hero background (aurora glow, rings and grid), reused on every dark hero. */
export default function HeroBackdrop() {
  return (
    <div className="hx-bg" aria-hidden="true">
      <span className="aurora a1" />
      <span className="aurora a2" />
      <span className="hx-rings" />
      <span className="hx-grid" />
    </div>
  );
}
