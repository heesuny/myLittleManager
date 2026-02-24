import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = {
  title: "My Little Manager | 다둥이 비서",
  description: "학교/학원 공지를 AI가 5남매별 준비물과 일정으로 정리해 주는 앱",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "다둥이 비서",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0ff" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1625" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body
        className={`${notoSansKR.variable} font-sans antialiased`}
        style={{ fontFamily: "var(--font-noto-sans-kr), sans-serif" }}
      >
        <div className="max-w-[480px] mx-auto min-h-screen pb-20 relative">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
            <div className="px-5 py-4 flex items-center gap-3">
              <span className="text-2xl">👨‍👩‍👧‍👦</span>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-foreground">
                  다둥이 비서
                </h1>
                <p className="text-[11px] text-muted-foreground -mt-0.5">
                  My Little Manager
                </p>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="px-4 py-4">{children}</main>
        </div>

        {/* Bottom Navigation */}
        <BottomNav />
      </body>
    </html>
  );
}
