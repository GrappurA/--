import PageTitle from "@/components/PageTitle";
import { ChevronRight, GlobeIcon, LogoutIcon, SupportIcon } from "@/components/icons";
import { initials, profile } from "@/data/profile";
import { university } from "@/data/university";

const cardShadow = "shadow-[0_2px_10px_rgba(4,49,77,0.05)]";

export default function ProfilePage() {
  const info = [
    { label: "Інститут", value: profile.institute },
    { label: "Група", value: profile.group },
    { label: "Форма", value: profile.studyForm },
  ];

  return (
    <main className="min-h-dvh bg-page pb-32">
      <PageTitle>Профіль</PageTitle>

      {/* Identity card */}
      <section className={`mx-4 mt-6 rounded-[16px] bg-white px-4 pt-4 pb-[16px] ${cardShadow}`}>
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-line text-[35px] font-normal tracking-[0.5px] text-indigo">
          {initials}
        </div>
        <p className="mt-[16px] text-center text-[23px] leading-[28px] font-medium tracking-[0.1px] text-indigo">
          {profile.firstName} {profile.lastName}
        </p>
        <p className="mt-[1px] text-center text-[15.5px] leading-6 tracking-[0.1px] text-navy">
          {profile.email}
        </p>

        <div className="mt-[9px] h-px bg-page" />

        <dl className="mt-[13px] grid grid-cols-3 text-center">
          {info.map((i) => (
            <div key={i.label}>
              <dt className="text-[11.5px] leading-4 font-medium tracking-[0.5px] text-muted uppercase">
                {i.label}
              </dt>
              <dd className="mt-[5px] text-[15.5px] leading-6 tracking-[0.1px] text-navy">{i.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Settings rows */}
      <section className={`mx-4 mt-4 overflow-hidden rounded-[16px] bg-white ${cardShadow}`}>
        <Row icon={<SupportIcon size={21} />} label="Підтримка в Діскорд" />
        <div className="h-px bg-line" />
        <Row icon={<GlobeIcon size={21} />} label="Мова" value={profile.language} />
      </section>

      <section className={`mx-4 mt-4 overflow-hidden rounded-[16px] bg-white ${cardShadow}`}>
        <Row icon={<LogoutIcon size={21} />} label="Вийти" />
      </section>

      <p className="mt-[17px] text-center text-[12px] leading-4 text-version">{university.appVersion}</p>
    </main>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value?: string }) {
  return (
    <button className="flex h-12 w-full items-center pr-[17px] pl-[12px] text-left active:bg-page">
      <span className="text-navy">{icon}</span>
      <span className="ml-[10px] flex-1 text-[15.5px] leading-6 tracking-[0.1px] text-navy">{label}</span>
      {value && <span className="mr-[11px] text-[15.5px] tracking-[0.1px] text-muted">{value}</span>}
      <ChevronRight size={18} className="text-faint" strokeWidth={2} />
    </button>
  );
}
