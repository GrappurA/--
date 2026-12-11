"use client";

import { useState } from "react";
import LessonCard from "@/components/LessonCard";
import { FilterIcon, SearchIcon } from "@/components/icons";
import { scheduleMonth, todayDate, week } from "@/data/schedule";

const modes = ["Т", "С", "М"] as const;

export default function SchedulePage() {
  const [selected, setSelected] = useState(todayDate);
  const day = week.find((d) => d.date === selected) ?? week[0];

  return (
    <main className="min-h-dvh bg-page pb-32">
      {/* White header block */}
      <header className="bg-white pb-[11px]">
        <div className="flex items-center justify-between px-4 pt-[calc(56px+var(--safe-top))]">
          <h1 className="text-[29px] leading-9 font-semibold tracking-[-0.2px] text-black">Розклад</h1>
          <div className="mr-[6px] flex items-center gap-[27px] text-accent">
            <button aria-label="Пошук">
              <SearchIcon size={23} strokeWidth={2} />
            </button>
            <button aria-label="Фільтри">
              <FilterIcon size={22} strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="mt-[12px] flex items-center justify-between pr-[16px] pl-4">
          <p className="text-[16px] tracking-[0.3px] text-ink">{scheduleMonth}</p>

          {/* Т / С / М toggle — visual only for now, Т is active */}
          <div className="flex h-8 w-[160px] items-center rounded-full bg-chip p-[2px]">
            {modes.map((m, i) => (
              <span
                key={m}
                className={`flex h-[28px] flex-1 items-center justify-center rounded-full text-[15px] ${
                  i === 0 ? "bg-white text-accent shadow-[0_1px_4px_rgba(0,0,0,0.12)]" : "text-ink"
                }`}
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        {/* Week strip */}
        <div className="mt-[11px] grid grid-cols-5">
          {week.map((d) => {
            const active = d.date === selected;
            return (
              <button key={d.date} onClick={() => setSelected(d.date)} className="flex flex-col items-center">
                <span className="text-[14.5px] leading-5 tracking-[0.3px] text-muted">{d.weekday}</span>
                <span
                  className={`mt-[7px] flex size-8 items-center justify-center rounded-full text-[15px] ${
                    active ? "bg-accent text-white" : "text-ink"
                  }`}
                >
                  {d.date}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      <div className="space-y-4 px-4 pt-4">
        {day.lessons.map((l) => (
          <LessonCard key={`${day.date}-${l.pair}`} lesson={l} />
        ))}
        {day.lessons.length === 0 && (
          <p className="pt-10 text-center text-[15px] text-muted">Пар немає</p>
        )}
      </div>
    </main>
  );
}
