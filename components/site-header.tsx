"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- full page navigation is intentional for reliability on weak networks */

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Settings, Sparkles } from "lucide-react";
import { lessons, totalLessons } from "@/lib/lessons";
import { useProgress } from "@/lib/progress";
import { ProgressRing } from "@/components/progress-ring";

const NAV = [
  { href: "/", label: "首页" },
  { href: "/learn", label: "课程" },
  { href: "/videos", label: "视频" },
  { href: "/playground", label: "游乐场" },
  { href: "/ai-lab", label: "AI 出题" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const progress = useProgress();
  const done = progress.completedLessons.length;
  const last = progress.lastLesson ? lessons.find((l) => l.id === progress.lastLesson) : undefined;

  useEffect(() => {
    const open = () => window.dispatchEvent(new CustomEvent("py-open-ai-settings"));
    const handler = (e: KeyboardEvent) => {
      if (e.key === "?" && (e.metaKey || e.ctrlKey)) open();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <header className="site-header">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center gap-3 px-4 sm:px-6">
        <a href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="brand-mark overflow-hidden p-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/mascot-small.webp"
              alt="码上花园学习伙伴"
              className="h-full w-full object-cover"
              style={{ objectPosition: "50% 14%" }}
            />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-black tracking-tight">码上花园</span>
            <span className="block text-[10px] font-bold tracking-[0.14em] text-[color:var(--ink-soft)]">
              PYTHON ACADEMY
            </span>
          </span>
        </a>

        <nav className="ml-3 hidden items-center gap-0.5 md:flex">
          {NAV.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href.split("/").slice(0, 2).join("/"));
            return (
              <a key={item.href} href={item.href} className={`nav-link ${active ? "active" : ""}`}>
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-full border border-white/80 bg-white/70 px-2.5 py-1.5 sm:flex">
            <ProgressRing done={done} total={totalLessons} size={30} stroke={4} showLabel={false} />
            <span className="text-xs font-extrabold text-[color:var(--ink-soft)]">
              {done}/{totalLessons}
            </span>
          </div>
          <a href={last ? `/learn/${last.slug}` : "/learn"} className="btn btn-primary !px-4 !py-2 text-xs">
            <Sparkles size={14} />
            {last ? "继续学习" : "开始学习"}
          </a>
          <button
            type="button"
            className="btn btn-ghost !px-2.5"
            aria-label="AI 设置"
            title="AI 设置"
            onClick={() => window.dispatchEvent(new CustomEvent("py-open-ai-settings"))}
          >
            <Settings size={18} />
          </button>
        </div>
      </div>
      <nav className="flex items-center gap-1 overflow-x-auto border-t border-white/60 px-4 pb-2 md:hidden">
        {NAV.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href.split("/").slice(0, 2).join("/"));
          return (
            <a key={item.href} href={item.href} className={`nav-link !px-3 !py-1.5 text-[12px] ${active ? "active" : ""}`}>
              {item.label}
            </a>
          );
        })}
        <span className="ml-auto shrink-0 text-[10px] font-bold text-[color:var(--ink-soft)]">
          {done}/{totalLessons} 课
        </span>
      </nav>
    </header>
  );
}
