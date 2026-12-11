"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type MouseEvent, type PointerEvent } from "react";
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

const hasModifier = (e: MouseEvent | PointerEvent) =>
  e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;

export default function BottomNav() {
  const router = useRouter();
  // Static export uses trailing slashes ("/schedule/"), so normalize before matching
  const pathname = usePathname().replace(/\/$/, "") || "/";

  // Optimistic highlight: the tapped tab lights up at once. It's tied to the path it was
  // tapped from, so it goes stale by itself once the URL changes (no effect needed).
  const [tapped, setTapped] = useState<{ href: string; from: string } | null>(null);
  const activeHref = tapped && tapped.from === pathname ? tapped.href : pathname;

  // Navigate on finger-down instead of waiting for the click (fires on finger-up).
  // Routes are static and already prefetched, so the switch is instant.
  const go = (e: PointerEvent, href: string) => {
    if (hasModifier(e) || href === activeHref) return;
    setTapped({ href, from: pathname });
    router.push(href);
  };

  // The pointer already navigated; keep the <Link> for keyboard (detail 0) and modifier clicks.
  const skipClick = (e: MouseEvent) => {
    if (e.detail !== 0 && !hasModifier(e)) e.preventDefault();
  };

  return (
    <nav className="fixed bottom-[var(--safe-bottom)] left-1/2 z-50 flex h-[60px] w-[calc(min(100vw,414px)-42px)] -translate-x-1/2 touch-manipulation items-center rounded-full bg-white px-[5px] shadow-[0_4px_24px_rgba(4,49,77,0.12)] select-none">
      {tabs.map(({ href, label, Icon }) => {
        const active =
          activeHref === href || (href !== "/" && activeHref.startsWith(`${href}/`));
        return (
          <Link
            key={href}
            href={href}
            onPointerDown={(e) => go(e, href)}
            onClick={skipClick}
            className={`flex h-[51px] flex-1 flex-col items-center justify-center gap-[3px] rounded-[26px] ${active ? "bg-page text-accent" : "text-muted"
              }`}
          >
            <Icon size={23} />
            <span
              className={`text-[10px] leading-none tracking-[0.1px] ${active ? "font-medium text-accent" : "text-faint"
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
