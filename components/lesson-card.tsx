"use client";

import { ArrowUpRight, CheckCircle2, Clock3 } from "lucide-react";
import type { Lesson } from "@/lib/types";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export function LessonCard({ lesson, index }: { lesson: Lesson; index: number }) {
  const progress = useProgress();
  const passed = (progress.passed[lesson.id] || []).length;
  const total = lesson.exercises.length;
  const done = progress.completedLessons.includes(lesson.id) || (total > 0 && passed >= total);
  const pct = total > 0 ? Math.round((passed / total) * 100) : 0;

  return (
    <a href={`/learn/${lesson.slug}`} className={cn("lesson-card group", done && "done")}>
      <div className="flex items-start justify-between gap-2">
        <span className="lesson-emoji">{lesson.emoji}</span>
        <span className="text-[10px] font-black tracking-[0.16em] text-[color:var(--ink-soft)]/60">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="mt-1">
        <h3 className="flex items-center gap-1 text-[15px] font-black leading-snug">
          {lesson.title}
          <ArrowUpRight
            size={14}
            className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
          />
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-5 text-[color:var(--ink-soft)]">{lesson.subtitle}</p>
      </div>
      <div className="mt-auto flex items-center gap-2 pt-1 text-[10px] font-bold text-[color:var(--ink-soft)]">
        <span className="chip !px-1.5 !py-0.5 !text-[9px]">{lesson.level}</span>
        <span className="flex items-center gap-0.5">
          <Clock3 size={11} /> {lesson.minutes} 分钟
        </span>
        <span className="ml-auto flex items-center gap-0.5">
          {done ? <CheckCircle2 size={12} className="text-[#2f7c6f]" /> : null}
          {passed}/{total}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-[rgba(120,90,140,.1)]">
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,#ff9fc5,#a78bfa,#6fcfc0)] transition-[width] duration-500"
          style={{ width: `${Math.max(pct, done ? 100 : 0)}%` }}
        />
      </div>
    </a>
  );
}
