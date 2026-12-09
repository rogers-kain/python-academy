import type { Metadata } from "next";
import "./globals.css";
import { Sakura } from "@/components/sakura";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AiSettings } from "@/components/ai-settings";

export const metadata: Metadata = {
  title: "码上花园 · Python 动漫学堂",
  description:
    "零基础 Python 学习网站：33 节动漫风微课、浏览器内真运行、看得懂的中文报错、AI 讲错与 AI 出题。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Sakura />
        <SiteHeader />
        <main className="relative z-10 flex-1">{children}</main>
        <SiteFooter />
        <AiSettings />
      </body>
    </html>
  );
}
