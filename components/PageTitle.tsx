export default function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="px-4 pt-[calc(52px+var(--safe-top))] text-[29px] leading-9 font-semibold tracking-[-0.2px] text-black">
      {children}
    </h1>
  );
}
