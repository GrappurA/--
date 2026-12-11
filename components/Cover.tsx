import type { CoverVariant } from "@/data/news";

// Placeholder cover art drawn in SVG (no photos needed)
const palettes: Record<CoverVariant, { bg: [string, string]; ink: string; accent: string }> = {
  conference: { bg: ["#fbf6ea", "#efe3c8"], ink: "#2b2a28", accent: "#c9a85a" },
  hackathon: { bg: ["#0d1b3d", "#1f4fa3"], ink: "#ffffff", accent: "#5ee0ff" },
  career: { bg: ["#e9f7ff", "#bfe6fb"], ink: "#064e74", accent: "#00a1e4" },
  sport: { bg: ["#fff3e3", "#ffd19a"], ink: "#5a2d00", accent: "#f08a1c" },
  library: { bg: ["#eef4e6", "#cfe3b4"], ink: "#2f4417", accent: "#7ea83a" },
};

export default function Cover({
  variant,
  title,
  date,
  className = "",
}: {
  variant: CoverVariant;
  title?: string;
  date?: string;
  className?: string;
}) {
  const p = palettes[variant];
  const gid = `cover-${variant}`;

  return (
    <svg viewBox="0 0 356 208" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.bg[0]} />
          <stop offset="1" stopColor={p.bg[1]} />
        </linearGradient>
      </defs>
      <rect width="356" height="208" fill={`url(#${gid})`} />

      {/* decorative shapes */}
      <circle cx="320" cy="30" r="70" fill={p.accent} opacity="0.15" />
      <circle cx="20" cy="200" r="55" fill={p.accent} opacity="0.12" />
      {variant === "hackathon" && (
        <g stroke={p.accent} strokeWidth="1" opacity="0.35">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M${i * 44} 0v208M0 ${i * 26}h356`} />
          ))}
        </g>
      )}
      {variant === "conference" && (
        <g stroke={p.accent} strokeWidth="1.2" opacity="0.6">
          <path d="M40 40h276M40 168h276" />
        </g>
      )}

      {/* simple building illustration (used when there is no title) */}
      {!title && (
        <g fill={p.ink} opacity="0.85">
          <path d="M98 150h160v8H98zM106 142h144v8H106zM112 96h132v6H112zM178 62l70 30H108z" opacity="0.9" />
          {[120, 146, 172, 198, 224].map((x) => (
            <rect key={x} x={x} y={104} width="12" height="38" rx="2" opacity="0.75" />
          ))}
        </g>
      )}

      {title && (
        <>
          {splitTitle(title).map((line, i, all) => (
            <text
              key={i}
              x="178"
              y={(all.length === 1 ? 100 : 86) + i * 28}
              textAnchor="middle"
              fill={p.ink}
              fontSize="22"
              fontWeight="700"
              fontFamily="Georgia, serif"
              letterSpacing="0.5"
            >
              {line}
            </text>
          ))}
          <rect x="108" y="132" width="140" height="28" rx="14" fill={p.accent} opacity="0.9" />
          <text x="178" y="151" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600" fontFamily="system-ui">
            {date}
          </text>
        </>
      )}
    </svg>
  );
}

// Break long titles into two lines at the space nearest the middle
function splitTitle(t: string): string[] {
  if (t.length <= 18) return [t];
  const mid = t.length / 2;
  let best = -1;
  for (let i = 0; i < t.length; i++) {
    if (t[i] === " " && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  }
  return best < 0 ? [t] : [t.slice(0, best), t.slice(best + 1)];
}
