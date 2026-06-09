import type { Metadata } from "next";
import "./globals.css";
import { SiteChrome } from "@/components/site-chrome";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "麻辣湯 Tokyo | 日本市場向けレストランブランド",
    template: "%s | 麻辣湯 Tokyo"
  },
  description: "香り高いスープと選べる具材で楽しむ、日本市場向け麻辣湯ブランドの公式サイトです。",
  openGraph: {
    title: "麻辣湯 Tokyo",
    description: "毎日食べたくなる、香り高い麻辣湯をお届けします。",
    url: siteUrl,
    siteName: "麻辣湯 Tokyo",
    locale: "ja_JP",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen antialiased">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
