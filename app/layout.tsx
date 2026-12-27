import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import InstallPrompt from "@/components/InstallPrompt";

export const metadata: Metadata = {
  title: "上松ゆっくり塾｜道具箱",
  description:
    "単語、用語、過去問演習、記述の添削。長野高校から歩いて3分の小さな個別指導塾で、実際に使っている学習道具をそのまま置いておきます。",
  applicationName: "上松ゆっくり塾｜道具箱",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "ゆっくり塾",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/icons/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "上松ゆっくり塾｜道具箱",
    description:
      "長野高校から歩いて3分の小さな塾で、実際に使っている学習道具をそのまま置いておきます。",
    type: "website",
    locale: "ja_JP",
  },
};

export const viewport: Viewport = {
  themeColor: "#1F3A5F",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        {children}
        <InstallPrompt />
        <Analytics />
      </body>
    </html>
  );
}
