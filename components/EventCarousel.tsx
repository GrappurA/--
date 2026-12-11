"use client";

import { useRef, useState } from "react";
import Cover from "./Cover";
import type { EventItem } from "@/data/news";

const CARD_W = 356;
const GAP = 16;

export default function EventCarousel({ events }: { events: EventItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / (CARD_W + GAP)));
  };

  return (
    <div>
      <div
        ref={ref}
        onScroll={onScroll}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-[21px] px-[21px] pb-1"
      >
        {events.map((e) => (
          <article
            key={e.id}
            className="w-[356px] shrink-0 snap-start overflow-hidden rounded-[16px] bg-white shadow-[0_2px_10px_rgba(4,49,77,0.06)]"
          >
            <Cover variant={e.cover} title={e.coverTitle} date={e.coverDate} className="block h-[208px] w-full" />
            <h3 className="line-clamp-3 px-3 pt-[14px] pb-[13px] text-[18.5px] leading-6 text-subject">
              {e.title}
            </h3>
          </article>
        ))}
      </div>

      <div className="mt-[11px] flex justify-center gap-6">
        {events.map((e, i) => (
          <span key={e.id} className={`size-2 rounded-full ${i === index ? "bg-accent" : "bg-line"}`} />
        ))}
      </div>
    </div>
  );
}
