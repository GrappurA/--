import PageTitle from "@/components/PageTitle";
import ServiceIcon from "@/components/ServiceIcon";
import { services } from "@/data/services";

export default function ServicesPage() {
  return (
    <main className="min-h-dvh bg-page pb-32">
      <PageTitle>Сервіси</PageTitle>

      <div className="mt-5 grid grid-cols-2 gap-3 px-4">
        {services.map((s) => (
          <button
            key={s.id}
            className="flex h-[115px] flex-col rounded-[16px] bg-white pt-[17px] pr-[10px] pl-[12px] text-left shadow-[0_2px_10px_rgba(4,49,77,0.05)] active:opacity-80"
          >
            <ServiceIcon kind={s.icon} id={s.id} />
            <span className="flex flex-1 items-center pb-[6px] text-[15.5px] leading-[16px] tracking-[-0.1px] text-indigo">
              {s.title}
            </span>
          </button>
        ))}
      </div>
    </main>
  );
}
