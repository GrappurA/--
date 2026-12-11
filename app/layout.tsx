import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import { university } from "@/data/university";
import { basePath } from "@/lib/basePath";

export const metadata: Metadata = {
  title: university.shortName,
  description: "Студентський застосунок (демо для портфоліо)",
  // Home-screen web app on iOS: no Safari UI, content draws under the status bar
  appleWebApp: {
    capable: true,
    title: university.shortName,
    statusBarStyle: "black-translucent",
  },
  icons: {
    apple: `${basePath}/icons/apple-touch-icon.png`,
  },
  // Legacy tag still read by older iOS versions (Next only emits the standard one)
  other: { "apple-mobile-web-app-capable": "yes" },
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
