/* eslint-disable @next/next/no-html-link-for-pages -- full page navigation is intentional for reliability on weak networks */
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { LessonCard } from "@/components/lesson-card";
import { phases, totalExercises, totalLessons } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "全部课程 · 码上花园",
  description: `${totalLessons} 节动漫风 Python 微课，按阶段挑选，随时开始。`,
};

export default function LearnIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6">
      <nav className="mb-4 flex items-center gap-1.5 text-xs font-bold text-[color:var(--ink-soft)]">
        <a href="/" className="hover:text-[color:var(--pink-deep)]">
          首页
        </a>
        <span className="opacity-40">/</span>
        <span className="text-[color:var(--ink)]">全部课程</span>
      </nav>

      <section className="anime-card relative overflow-hidden p-6 md:p-8">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,159,197,.35),transparent_70%)]" />
        <div className="section-kicker">ALL LESSONS</div>
        <h1 className="section-title mt-1">全部课程</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[color:var(--ink-soft)]">
          {totalLessons} 节微课、{totalExercises} 道可判分练习，分成 {phases.length} 个阶段。
          不用按顺序死磕，想补哪块就点哪节。
        </p>
        <a href="/learn/hello-python" className="btn btn-primary mt-5 !px-5 !py-2.5 text-xs">
          <ArrowLeft size={14} /> 从第一课开始
        </a>
      </section>

      {phases.map((phase, i) => (
        <section key={phase.name} className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="section-kicker">PHASE 0{i + 1}</div>
              <h2 className="mt-1 text-2xl font-black">{phase.name}</h2>
              <p className="mt-1 text-xs leading-6 text-[color:var(--ink-soft)]">{phase.desc}</p>
            </div>
            <span className="chip !text-[10px]">{phase.lessons.length} 节</span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {phase.lessons.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} index={lesson.order - 1} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
