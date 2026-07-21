export default function VisitBadge({ url }) {
  // Deterministic per-URL id keeps SVG textPath refs unique and hydration-safe.
  const pathId = `visit-${url.replace(/[^a-z0-9]/gi, "")}`;
  return (
    <a
      className="visit-badge"
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Visit live site"
    >
      <svg className="visit-badge__ring" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path
            id={pathId}
            d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
          />
        </defs>
        <text>
          <textPath href={`#${pathId}`} startOffset="0">
            VISIT LIVE SITE • VISIT LIVE SITE •
          </textPath>
        </text>
      </svg>
      <span className="visit-badge__arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
