import Seal from "@/components/Seal";
import PassBand from "@/components/pass/PassBand";
import PassFields from "@/components/pass/PassFields";
import { dormPass, profile } from "@/data/profile";
import { university } from "@/data/university";
import { basePath } from "@/lib/basePath";

// Dorm pass card. Positions measured from reference/pass_v2_full.jpg (card 382×~461).
// The top-right group (badge, seal, photo) is absolutely placed so it keeps its
// relation to the title: the title's tail overlaps the seal's left edge, the photo
// covers its right third, and the badge sits above the photo.
export default function PassCard() {
  const fields = [
    { label: "Гуртожиток:", value: `${dormPass.dormNumber}, ${dormPass.dormAddress}` },
    { label: "Кімната:", value: dormPass.room },
    { label: "Дійсний до:", value: dormPass.validUntil },
  ];

  return (
    <article className="grain relative mx-4 mt-[10px] overflow-hidden rounded-[16px] bg-pass-bg pb-[24px] text-pass-ink shadow-[0_2px_10px_rgba(4,49,77,0.05)]">
      <Seal className="pointer-events-none absolute top-[30px] right-[66px] size-[208px] text-pass-seal opacity-55" />

      <div className="absolute top-[26px] right-[20px] flex size-[62px] items-center justify-center rounded-full bg-pass-badge text-[44px] leading-none font-normal">
        {dormPass.dormNumber}
      </div>

      <div className="absolute top-[100px] right-[21px] h-[136px] w-[102px] overflow-hidden rounded-[4px] border border-pass-line bg-white">
        {/* Plain <img>: static export, and the frame fixes the size */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${basePath}${dormPass.photo}`} alt="" className="size-full object-contain p-[12px]" />
      </div>

      <h2 className="relative pt-[26px] pl-[28px] text-[24px] leading-[25px] font-medium">
        Перепустка
        <br />в гуртожиток
      </h2>

      <div className="relative mt-[19px] pl-[24px]">
        <PassFields fields={fields} />
      </div>

      <div className="relative mt-[43px] mr-[21px] ml-[24px] h-[1.5px] bg-pass-line" />

      <p className="relative mt-[13px] pl-[22px] text-[14px] leading-[15px] tracking-[0.2px] text-pass-soft">
        {university.titleLine1}
        <span className="ml-[6px] font-light">›</span>
        <br />
        {university.titleLine2}
      </p>

      <div className="mt-[18px]">
        <PassBand text={`Перепустка дійсна до ${dormPass.validUntil}`} />
      </div>

      <p className="relative mt-[12px] pl-[20px] text-[24px] leading-[27.5px]">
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
  );
}
