/** Plain card wrapper. The 3D tilt and glare were removed for a calmer look; kept so callers don't change. */
export default function TiltCard({ className = '', children, max, ...rest }) {
  return <div className={`plain-card ${className}`} {...rest}>{children}</div>;
}
