// Original seal-style watermark for the fictional academy (not a real emblem)
export default function Seal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" aria-hidden>
      <defs>
        <path id="seal-arc-top" d="M 34 120 A 86 86 0 0 1 206 120" />
        <path id="seal-arc-ribbon" d="M 52 176 Q 120 214 188 176" />
      </defs>

      <g stroke="currentColor" strokeWidth="1.6">
        {/* rings */}
        <circle cx="120" cy="120" r="112" />
        <circle cx="120" cy="120" r="72" strokeWidth="1.2" />

        {/* building */}
        <path d="M70 150h100M74 146h92M78 92h84M82 86h76M120 72l34 14H86z" strokeLinejoin="round" />
        {[86, 101, 116, 131, 146].map((x) => (
          <rect key={x} x={x} y={95} width="8" height="49" rx="1" />
        ))}
        <path d="M94 104h7M124 104h7M109 118h7M139 118h7M94 132h7M139 132h7" strokeWidth="1.2" />
        <path d="M113 146v-10a7 7 0 0 1 14 0v10" />
      </g>

      {/* arched name */}
      <text fill="currentColor" fontSize="13" fontWeight="600" letterSpacing="1.5" fontFamily="Georgia, 'Times New Roman', serif">
        <textPath href="#seal-arc-top" startOffset="50%" textAnchor="middle">
          ЗАХІДНА ТЕХНІЧНА АКАДЕМІЯ
        </textPath>
      </text>

      {/* founding year */}
      <text x="120" y="64" fill="currentColor" fontSize="11" letterSpacing="6" textAnchor="middle" fontFamily="Georgia, serif">
        · 1924 ·
      </text>

      {/* ribbon */}
      <path
        d="M40 168l14 6-6 10 14-2c22 14 94 14 116 0l14 2-6-10 14-6-16-2c-22 12-90 12-112 0z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <text fill="currentColor" fontSize="10" letterSpacing="2" fontFamily="Georgia, serif">
        <textPath href="#seal-arc-ribbon" startOffset="50%" textAnchor="middle">
          SCIENTIA ET LABOR
        </textPath>
      </text>
    </svg>
  );
}
