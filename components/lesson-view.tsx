"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- full page navigation is intentional for reliability on weak networks */

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Flower2,
  GraduationCap,
  ListChecks,
  Menu,
  PlayCircle,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import type { Lesson } from "@/lib/types";
import { phases, totalLessons } from "@/lib/lessons";
import { getLessonVideos } from "@/lib/lesson-videos";
import { markLessonComplete, useProgress } from "@/lib/progress";
import { Markdown } from "@/components/markdown";
import { CodeBlock } from "@/components/code-block";
import { ExerciseCard } from "@/components/exercise-card";
import { ProgressRing } from "@/components/progress-ring";
import { cn } from "@/lib/utils";

function burst() {
  void import("canvas-confetti").then((m) => {
    const confetti = m.default;
    confetti({
      particleCount: 110,
      spread: 75,
      origin: { y: 0.7 },
      colors: ["#ff9fc5", "#a78bfa", "#6fcfc0", "#ffc857"],
      scalar: 0.9,
    });
  });
}

export function LessonView({
  lesson,
  prev,
  next,
}: {
  lesson: Lesson;
  prev?: Lesson;
  next?: Lesson;
}) {
  const progress = useProgress();
  const completed = progress.completedLessons.includes(lesson.id);
  const passedCount = (progress.passed[lesson.id] || []).length;
  const allPassed = lesson.exercises.length > 0 && passedCount >= lesson.exercises.length;
  const videos = getLessonVideos(lesson.id);
  const fired = useRef(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    if (allPassed && !completed && !fired.current) {
      fired.current = true;
      markLessonComplete(lesson.id);
      burst();
    }
  }, [allPassed, completed, lesson.id]);

  function complete() {
    if (!completed) {
      markLessonComplete(lesson.id);
      burst();
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6">
      <nav className="mb-4 flex items-center gap-1.5 text-xs font-bold text-[color:var(--ink-soft)]">
        <a href="/" className="hover:text-[color:var(--pink-deep)]">
          首页
        </a>
        <span className="opacity-40">/</span>
        <a href="/learn" className="hover:text-[color:var(--pink-deep)]">
          全部课程
        </a>
        <span className="opacity-40">/</span>
        <span className="text-[color:var(--ink)]">第 {lesson.order} 课</span>
      </nav>

      <button
        type="button"
        className="lesson-nav-toggle"
        onClick={() => setNavOpen(true)}
        aria-expanded={navOpen}
        aria-controls="lesson-nav"
      >
        <Menu size={16} /> 课程目录
        <span className="ml-auto text-[10px] font-bold opacity-70">
          第 {lesson.order} / {totalLessons} 课
        </span>
      </button>

      {navOpen ? (
        <button
          type="button"
          className="lesson-nav-backdrop"
          aria-label="关闭课程目录"
          onClick={() => setNavOpen(false)}
        />
      ) : null}

      <div className="lesson-layout">
        <aside id="lesson-nav" className={cn("lesson-sidebar order-2 lg:order-1", navOpen && "open")}>
          <button
            type="button"
            className="lesson-nav-close"
            aria-label="关闭课程目录"
            onClick={() => setNavOpen(false)}
          >
            <X size={18} />
          </button>
          <div className="mb-4 flex items-center gap-3 rounded-2xl bg-white/70 p-3">
            <ProgressRing done={progress.completedLessons.length} total={totalLessons} size={54} stroke={6} />
            <div>
              <div className="text-xs font-black">学习进度</div>
              <div className="mt-0.5 text-[10px] font-semibold text-[color:var(--ink-soft)]">
                已完成 {progress.completedLessons.length} / {totalLessons} 课
              </div>
            </div>
          </div>

          {phases.map((phase) => (
            <div key={phase.name} className="mb-3">
              <div className="px-2 pb-1.5 text-[10px] font-black tracking-[0.14em] text-[color:var(--ink-soft)]/60">
                {phase.name}
              </div>
              <div className="space-y-0.5">
                {phase.lessons.map((l) => {
                  const done = progress.completedLessons.includes(l.id);
                  return (
                    <a
                      key={l.id}
                      href={`/learn/${l.slug}`}
                      onClick={() => setNavOpen(false)}
                      className={cn("side-link", l.slug === lesson.slug && "active", done && "done")}
                    >
                      <span className="num">{done ? "✓" : l.order}</span>
                      <span className="truncate">{l.title}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="mt-3 rounded-2xl bg-[linear-gradient(135deg,rgba(255,225,236,.7),rgba(235,227,255,.7))] p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-black">
              <Sparkles size={13} className="text-[color:var(--pink-deep)]" /> 学习建议
            </div>
            <p className="mt-1 text-[10px] leading-5 text-[color:var(--ink-soft)]">
              先读示例，再改一改运行；练习卡住了就点「提示」，别急着看答案。
            </p>
          </div>

          <div className="mt-3 rounded-2xl border border-white/80 bg-white/60 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-black">
                <Video size={13} className="text-[color:var(--pink-deep)]" /> 配套视频
              </div>
              {videos.length > 1 ? (
                <span className="rounded-full bg-[color:var(--pink)]/12 px-1.5 py-0.5 text-[9px] font-black text-[color:var(--pink-deep)]">
                  {videos.length} 条
                </span>
              ) : null}
            </div>

            {videos.length ? (
              <div className="mt-2 space-y-1.5">
                {videos.map((video, i) => (
                  <a
                    key={video.bvid}
                    href={video.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group block rounded-xl border border-white/80 bg-white/55 px-2.5 py-2 transition hover:border-[color:var(--pink)]/50 hover:bg-white/85"
                  >
                    <span className="flex items-start gap-1.5">
                      <PlayCircle size={12} className="mt-0.5 shrink-0 text-[color:var(--pink-deep)]" />
                      <span className="min-w-0 flex-1">
                        <span className="line-clamp-2 text-[10px] font-bold leading-4">
                          {video.title}
                        </span>
                        <span className="mt-0.5 block text-[9px] text-[color:var(--ink-soft)]/65">
                          {i === 0 ? "主视频" : "补充"} · {video.author} · {video.duration}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={11}
                        className="mt-0.5 shrink-0 text-[color:var(--ink-soft)]/40 transition group-hover:text-[color:var(--pink-deep)]"
                      />
                    </span>
                  </a>
                ))}
              </div>
            ) : (
              <a
                href={`https://search.bilibili.com/all?keyword=${encodeURIComponent(`Python ${lesson.title}`)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-[10px] font-black text-[color:var(--pink-deep)] hover:underline"
              >
                去 B 站找这节课 <ArrowRight size={11} />
              </a>
            )}

            <a
              href="/videos"
              className="mt-2 inline-flex items-center gap-1 text-[9px] font-black text-[color:var(--ink-soft)] hover:text-[color:var(--pink-deep)]"
            >
              看全部 33 课视频 <ArrowRight size={10} />
            </a>
            <p className="mt-1 text-[9px] text-[color:var(--ink-soft)]/55">外链 B 站，非本站托管</p>
          </div>
        </aside>

        <div className="order-1 min-w-0 space-y-5 lg:order-2">
          <header className="anime-card overflow-hidden p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip !bg-white/80">
                    <GraduationCap size={13} /> 第 {lesson.order} 课
                  </span>
                  <span className="chip !bg-white/80">{lesson.level}</span>
                  <span className="chip !bg-white/80">
                    <Clock3 size={12} /> {lesson.minutes} 分钟
                  </span>
                  <span className="chip !bg-white/80">
                    <ListChecks size={12} /> {lesson.exercises.length} 道练习
                  </span>
                  {videos[0] ? (
                    <a
                      href={videos[0].url}
                      target="_blank"
                      rel="noreferrer"
                      className="chip !bg-white/80 transition hover:!bg-white hover:text-[color:var(--pink-deep)]"
                      title={videos[0].title}
                    >
                      <PlayCircle size={12} /> 看视频 · {videos[0].duration}
                    </a>
                  ) : null}
                </div>
                <h1 className="mt-3 flex items-start gap-2 text-2xl font-black leading-tight sm:text-3xl">
                  <span>{lesson.emoji}</span>
                  <span>{lesson.title}</span>
                </h1>
                <p className="mt-2 text-sm leading-7 text-[color:var(--ink-soft)]">{lesson.subtitle}</p>
              </div>
              <div className="rounded-2xl bg-[linear-gradient(135deg,#fff0f6,#f1eaff)] px-4 py-3 text-center">
                <div className="text-[10px] font-black tracking-wider text-[color:var(--ink-soft)]">练习通过</div>
                <div className="mt-0.5 text-xl font-black">
                  {passedCount}
                  <span className="text-xs font-bold text-[color:var(--ink-soft)]">/{lesson.exercises.length}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-white/80 bg-white/60 p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-black text-[color:var(--pink-deep)]">
                <Flower2 size={13} /> 学完这一课，你会
              </div>
              <ul className="mt-1.5 grid gap-1 text-xs leading-6 text-[color:var(--ink-soft)] sm:grid-cols-2">
                {lesson.objectives.map((o) => (
                  <li key={o} className="flex gap-1.5">
                    <span className="text-[color:var(--mint)]">✦</span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </header>

          {lesson.sections.map((section, i) => (
            <section key={i} className="section-block">
              {section.heading ? (
                <h3 className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-lg bg-[rgba(255,217,232,.7)] text-[11px] font-black text-[color:var(--pink-deep)]">
                    {i + 1}
                  </span>
                  {section.heading}
                </h3>
              ) : null}
              <Markdown>{section.body}</Markdown>
              {section.code ? <CodeBlock code={section.code} output={section.output} /> : null}
              {section.tip ? (
                <div className="tip-box">
                  <b>小贴士 · </b>
                  {section.tip}
                </div>
              ) : null}
              {section.warn ? (
                <div className="warn-box">
                  <b>常见坑 · </b>
                  {section.warn}
                </div>
              ) : null}
            </section>
          ))}

          <section>
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="section-kicker">PRACTICE</div>
                <h2 className="text-xl font-black">动手练习</h2>
              </div>
              <span className="text-xs font-bold text-[color:var(--ink-soft)]">
                每题都有隐藏测试，跑通即记录
              </span>
            </div>
            <div className="space-y-4">
              {lesson.exercises.map((ex, i) => (
                <ExerciseCard
                  key={ex.id}
                  lessonId={lesson.id}
                  lessonTitle={`${lesson.emoji} ${lesson.title}`}
                  exercise={ex}
                  index={i}
                  initialPassed={(progress.passed[lesson.id] || []).includes(ex.id)}
                />
              ))}
            </div>
          </section>

          <section className="anime-card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-sm font-black">
                {completed ? "这一课已经完成，做得漂亮！" : allPassed ? "练习全部通过，收下这一课吧！" : "练完再标记完成，进度会留在本机"}
              </div>
              <div className="mt-1 text-xs text-[color:var(--ink-soft)]">
                {completed
                  ? "继续下一课，或者回首页看看花园长成什么样了。"
                  : "完成后会解锁下一课进度，也会保存到浏览器。"}
              </div>
            </div>
            <button
              type="button"
              className={cn("btn !px-5 !py-2.5 text-sm", completed ? "btn-soft" : "btn-primary")}
              onClick={complete}
              disabled={completed}
            >
              {completed ? (
                <>
                  <CheckCircle2 size={16} /> 已完成
                </>
              ) : (
                <>
                  <CheckCircle2 size={16} /> 标记本课完成
                </>
              )}
            </button>
          </section>

          <nav className="grid gap-3 sm:grid-cols-2">
            {prev ? (
              <a href={`/learn/${prev.slug}`} className="anime-card group flex items-center gap-3 p-4">
                <ArrowLeft size={18} className="text-[color:var(--pink-deep)]" />
                <div>
                  <div className="text-[10px] font-bold text-[color:var(--ink-soft)]">上一课</div>
                  <div className="text-sm font-black group-hover:underline">{prev.title}</div>
                </div>
              </a>
            ) : (
              <div className="rounded-2xl border border-dashed border-[color:var(--line)] p-4 text-xs text-[color:var(--ink-soft)]">
                这是第一课，从这里开始 🌱
              </div>
            )}
            {next ? (
              <a href={`/learn/${next.slug}`} className="anime-card group flex items-center justify-end gap-3 p-4 text-right">
                <div>
                  <div className="text-[10px] font-bold text-[color:var(--ink-soft)]">下一课</div>
                  <div className="text-sm font-black group-hover:underline">{next.title}</div>
                </div>
                <ArrowRight size={18} className="text-[color:var(--pink-deep)]" />
              </a>
            ) : (
              <a href="/ai-lab" className="anime-card group flex items-center justify-end gap-3 p-4 text-right">
                <div>
                  <div className="text-[10px] font-bold text-[color:var(--ink-soft)]">全部课程完成</div>
                  <div className="text-sm font-black group-hover:underline">去 AI 出题挑战一下</div>
                </div>
                <Sparkles size={18} className="text-[color:var(--pink-deep)]" />
              </a>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
}
