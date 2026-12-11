import type { ServiceIcon as Kind } from "@/data/services";

// Green → teal gradient line icons, drawn for this project
export default function ServiceIcon({ kind, id }: { kind: Kind; id: string }) {
  const grad = `svc-grad-${id}`;
  const stroke = `url(#${grad})`;

  return (
    <svg width="32" height="34" viewBox="0 0 32 34" fill="none">
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#a6d04a" />
          <stop offset="1" stopColor="#14a8cf" />
        </linearGradient>
      </defs>

      {kind !== "union" && (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* building outline */}
          <path d="M6 18v12.5a1.5 1.5 0 0 0 1.5 1.5h19a1.5 1.5 0 0 0 1.5-1.5V3.5A1.5 1.5 0 0 0 26.5 2H14" />
          {/* door */}
          <path d="M12 32v-7.5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2V32M17 22.5V32" />
          {/* windows */}
          <path d="M23.5 7.5h.01M23.5 12h.01M23.5 16.5h.01" strokeWidth="2.6" />
        </g>
      )}

      {kind === "dorm-applicants" && (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="7.5" cy="8.5" r="6.2" />
          <path d="M6.3 6.6 8 5.3v6.4" />
        </g>
      )}

      {kind === "dorm-students" && (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1.5 10.5h12M10 7l3.5 3.5L10 14" />
          <path d="M19 7.5h.01M19 12h.01" strokeWidth="2.6" />
        </g>
      )}

      {kind === "union" && (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* generic shield with a ribbon */}
          <path d="M6 3h20v13.5c0 6.5-4.4 11.6-10 14.5-5.6-2.9-10-8-10-14.5z" />
          <path d="M11 3v9.5a5 5 0 0 0 10 0V3" />
          <path d="M3 22.5c4 3 8.5-1 13-1s9 4 13 1" />
        </g>
      )}
    </svg>
  );
}
