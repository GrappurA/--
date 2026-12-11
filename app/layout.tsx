import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import { university } from "@/data/university";

export const metadata: Metadata = {
  title: university.shortName,
  description: "Студентський застосунок (демо для портфоліо)",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f2f5f5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk">
      <body>
        {/* Phone-width frame: full width on mobile, centered on desktop */}
        <div className="relative mx-auto min-h-dvh w-full max-w-[414px] overflow-x-hidden bg-page shadow-[0_0_40px_rgba(0,0,0,0.08)]">
          {children}
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
