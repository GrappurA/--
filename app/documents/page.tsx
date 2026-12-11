import PageTitle from "@/components/PageTitle";
import Seal from "@/components/Seal";
import { dormPass, profile } from "@/data/profile";
import { university } from "@/data/university";

export default function DocumentsPage() {
  const fields = [
    { label: "Гуртожиток:", value: `${dormPass.dormNumber} (${dormPass.dormAddress})` },
    { label: "Дійсний до:", value: dormPass.validUntil },
    { label: "Проживає в:", value: dormPass.room },
  ];
  const bandText = `Перепустка дійсна до ${dormPass.validUntil}`;

  return (
    <main className="min-h-dvh bg-page pb-32">
      <PageTitle>Документи</PageTitle>

      <article className="relative mx-4 mt-[10px] min-h-[612px] overflow-hidden rounded-[16px] bg-pass-bg text-pass-ink">
        {/* watermark */}
        <Seal className="pointer-events-none absolute top-[26px] left-[118px] size-[246px] text-pass-seal opacity-60" />

        <div className="relative px-[17px] pt-[30px]">
          <div className="flex items-start justify-between">
            <h2 className="text-[26px] leading-[27px] font-semibold tracking-[-0.2px]">
              Перепустка
              <br />в гуртожиток
            </h2>
            <div className="-mt-[6px] flex size-[60px] shrink-0 items-center justify-center rounded-full bg-pass-badge text-[36px] font-semibold">
              {dormPass.dormNumber}
            </div>
          </div>

          <dl className="mt-[18px] space-y-[18px]">
            {fields.map((f) => (
              <div key={f.label}>
                <dt className="text-[16.5px] leading-[23px] font-medium">{f.label}</dt>
                <dd className="text-[16.5px] leading-[23px] font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-[24px] h-[2px] rounded-full bg-pass-line" />

          <p className="mt-[16px] pl-[4px] text-[17.5px] leading-[24px] tracking-[0.4px]">
            {university.titleLine1}
            <br />
            {university.titleLine2}
          </p>
        </div>

        {/* scrolling band (two copies for a seamless loop) */}
        <div className="marquee-track relative mt-[14px] h-[31px] overflow-hidden bg-pass-band">
          <div className="marquee flex w-max items-center whitespace-nowrap">
            {[0, 1].map((copy) => (
              <span key={copy} className="flex">
                {/* 2 items per copy (~510px) is enough to cover the card width */}
                {[0, 1].map((i) => (
                  <span
                    key={i}
                    className="flex h-[31px] items-center text-[14.5px] font-semibold tracking-[0.2px] text-white"
                  >
                    <span className="px-[16px]">{bandText}</span>
                    <span>•</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        <p className="relative mt-[28px] px-[17px] text-[30px] leading-[29px] tracking-[0.3px]">
          {profile.firstName}
          <br />
          {profile.middleName}
          <br />
          {profile.lastName}
        </p>

        <span className="absolute right-[14px] bottom-[14px] rounded-full border border-pass-band/40 px-2 py-[2px] text-[10px] font-semibold tracking-[1.2px] text-pass-band">
          DEMO
        </span>
      </article>
    </main>
  );
}
