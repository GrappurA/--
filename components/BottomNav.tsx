"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarIcon,
  DocumentIcon,
  GridIcon,
  HomeIcon,
  ProfileIcon,
} from "./icons";

const tabs = [
  { href: "/", label: "Головна", Icon: HomeIcon },
  { href: "/documents", label: "Документи", Icon: DocumentIcon },
  { href: "/schedule", label: "Розклад", Icon: CalendarIcon },
  { href: "/services", label: "Сервіси", Icon: GridIcon },
  { href: "/profile", label: "Профіль", Icon: ProfileIcon },
];

export default function BottomNav() {
  // Static export uses trailing slashes ("/schedule/"), so normalize before matching
  const pathname = usePathname().replace(/\/$/, "") || "/";

  return (
    <nav className="fixed bottom-[var(--safe-bottom)] left-1/2 z-50 flex h-[60px] w-[calc(min(100vw,414px)-42px)] -translate-x-1/2 items-center rounded-full bg-white px-[5px] shadow-[0_4px_24px_rgba(4,49,77,0.12)]">
      {tabs.map(({ href, label, Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex h-[51px] flex-1 flex-col items-center justify-center gap-[3px] rounded-[26px] transition-colors ${
              active ? "bg-page text-accent" : "text-muted"
            }`}
          >
            <Icon size={23} />
            <span
              className={`text-[10px] leading-none tracking-[0.1px] ${
                active ? "font-medium text-accent" : "text-faint"
              }`}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
