import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 24, ...rest }: P) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    ...rest,
  };
}

/* ---------- bottom nav ---------- */
export const HomeIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 10.2 12 3.8l8 6.4V19a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 19z" />
    <path d="M9.5 20.8v-6.1a2.5 2.5 0 0 1 5 0v6.1" />
  </svg>
);

export const DocumentIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M6.5 2.8h7.2l4.8 4.8v12.2a1.6 1.6 0 0 1-1.6 1.6H6.5a1.6 1.6 0 0 1-1.6-1.6V4.4a1.6 1.6 0 0 1 1.6-1.6z" />
    <path d="M13.5 3v4.8h4.8" />
    <path d="M8.5 12.2h7M8.5 15.2h7M8.5 18.2h7" />
  </svg>
);

export const CalendarIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="4.8" width="17" height="15.8" rx="2" />
    <path d="M3.5 9.6h17M8 2.8v4M16 2.8v4" />
  </svg>
);

export const GridIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
    <path d="M3.5 9.2h17M3.5 14.8h17M9.2 3.5v17M14.8 3.5v17" />
  </svg>
);

export const ProfileIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="10" cy="7.5" r="4" />
    <path d="M3 20.5c0-3.9 3.1-7 7-7 1.3 0 2.5.3 3.5.9" />
    <path
      d="M18 14.2l.5 1.1 1.2-.2.2 1.2 1.1.5-.5 1.1.5 1.1-1.1.5-.2 1.2-1.2-.2-.5 1.1-.5-1.1-1.2.2-.2-1.2-1.1-.5.5-1.1-.5-1.1 1.1-.5.2-1.2 1.2.2z"
      fill="currentColor"
      strokeWidth={0.8}
    />
    <circle cx="18" cy="17.9" r="0.9" fill="#fff" stroke="none" />
  </svg>
);

/* ---------- profile rows ---------- */
export const SupportIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3a9 9 0 1 1-4.6 16.7L3 21l1.3-4.2A9 9 0 0 1 12 3z" />
    <path d="M9.7 9.6a2.4 2.4 0 1 1 3.3 2.2c-.6.3-1 .8-1 1.5v.4" />
    <circle cx="12" cy="16.6" r=".4" fill="currentColor" />
  </svg>
);

export const GlobeIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
  </svg>
);

export const LogoutIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M9.5 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3.5" />
    <path d="M10 12h10.5M17 8.5l3.5 3.5-3.5 3.5" />
  </svg>
);

export const ChevronRight = (p: P) => (
  <svg {...base(p)}>
    <path d="M9 5.5 15.5 12 9 18.5" />
  </svg>
);

/* ---------- schedule ---------- */
export const SearchIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="7.8" />
    <path d="m21 21-4.4-4.4" />
  </svg>
);

export const FilterIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="7" cy="6.5" r="2.8" />
    <circle cx="17" cy="17.5" r="2.8" />
    <path d="M9.8 6.5h11M3.2 17.5h11" />
  </svg>
);

export const LectureIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M2.5 4h19M4 4v10.5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V4" />
    <path d="m8 20.5 4-5 4 5" />
  </svg>
);

export const LabIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M9 3h6M10 3v6.2L4.6 18.6A1.6 1.6 0 0 0 6 21h12a1.6 1.6 0 0 0 1.4-2.4L14 9.2V3" />
    <path d="M7 15h10" />
  </svg>
);

export const GroupIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="8" r="3" />
    <circle cx="5" cy="9.5" r="2.2" />
    <circle cx="19" cy="9.5" r="2.2" />
    <path d="M6.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5zM1.5 18c0-2 1.5-3.6 3.6-3.6M22.5 18c0-2-1.5-3.6-3.6-3.6" />
  </svg>
);

export const PinIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 21.5s-7-6.2-7-11.6a7 7 0 1 1 14 0c0 5.4-7 11.6-7 11.6z" />
    <circle cx="12" cy="9.8" r="2.6" />
  </svg>
);
