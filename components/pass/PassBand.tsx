// Scrolling green band. Two identical copies make the loop seamless;
// the GPU-layer classes (.marquee / .marquee-track) prevent flicker on iOS.
export default function PassBand({ text }: { text: string }) {
  return (
    <div className="marquee-track relative h-[25px] overflow-hidden bg-pass-band">
      <div className="marquee flex w-max items-center whitespace-nowrap">
        {[0, 1].map((copy) => (
          <span key={copy} className="flex">
            {/* 2 items per copy (~440px) is enough to cover the card width */}
            {[0, 1].map((i) => (
              <span
                key={i}
                className="flex h-[25px] items-center text-[12px] font-semibold tracking-[0.1px] text-white"
              >
                <span className="px-[15px]">•</span>
                <span>{text}</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
