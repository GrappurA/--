import Cover from "@/components/Cover";
import EventCarousel from "@/components/EventCarousel";
import { ChevronRight } from "@/components/icons";
import { events, news } from "@/data/news";
import { university } from "@/data/university";

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-page-home pb-32">
      <h1 className="px-4 pt-[calc(57px+var(--safe-top))] text-[21.5px] leading-[26px] font-semibold text-indigo">
        {university.titleLine1}
        <br />
        {university.titleLine2}
      </h1>

      <SectionHeader title="Найближчі події" link="Всі події" className="mt-[34px]" />
      <div className="mt-[21px]">
        <EventCarousel events={events} />
      </div>

      <SectionHeader title="Новини" link="Всі новини" className="mt-[34px]" />
      <div className="mt-[21px] space-y-4 px-[21px]">
        {news.map((n) => (
          <article
            key={n.id}
            className="overflow-hidden rounded-[16px] bg-white shadow-[0_2px_10px_rgba(4,49,77,0.06)]"
          >
            <Cover variant={n.cover} className="block h-[176px] w-full" />
            <div className="px-3 pt-[12px] pb-[14px]">
              <p className="text-[12px] leading-4 font-medium tracking-[0.4px] text-muted">
                {n.date} • {n.category}
              </p>
              <h3 className="mt-[6px] text-[18.5px] leading-6 text-subject">{n.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

function SectionHeader({ title, link, className }: { title: string; link: string; className?: string }) {
  return (
    <div className={`flex items-center justify-between pr-[18px] pl-4 ${className}`}>
      <h2 className="text-[24px] leading-[30px] text-navy">{title}</h2>
      <button className="flex items-center gap-[10px] text-[15.5px] text-accent">
        {link}
        <ChevronRight size={16} strokeWidth={2.2} />
      </button>
    </div>
  );
}
