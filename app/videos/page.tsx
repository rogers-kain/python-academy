import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, PlayCircle, Video } from "lucide-react";
import { phases } from "@/lib/lessons";
import { getLessonVideos } from "@/lib/lesson-videos";

export const metadata: Metadata = {
  title: "视频专区 · 码上花园",
  description: "33 节 Python 微课的精选 B 站外链视频，按阶段整理。",
};

export default function VideosPage() {
  const total = phases.reduce(
    (sum, phase) => sum + phase.lessons.reduce((n, l) => n + getLessonVideos(l.id).length, 0),
    0,
  );

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6">
      <header className="anime-card overflow-hidden p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="chip !bg-white/80">
              <Video size={13} /> VIDEO LIBRARY
            </span>
            <h1 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
              视频专区：<span className="text-gradient">每课都配好了</span>
            </h1>
            <p className="mt-3 text-sm leading-7 text-[color:var(--ink-soft)]">
              33 节课，{total} 条精选 B 站外链。先看视频建立直觉，再回课程里自己敲一遍。
              视频版权归原 UP 主所有，本站只做外链整理，不搬运、不托管。
            </p>
          </div>
          <div className="flex gap-2">
            <Link href="/learn/hello-python" className="btn btn-primary">
              <PlayCircle size={16} /> 从第 1 课开始
            </Link>
            <Link href="/playground" className="btn btn-ghost">
              先随便跑跑
            </Link>
          </div>
        </div>
      </header>

      <div className="mt-8 space-y-8">
        {phases.map((phase, pi) => {
          const withVideos = phase.lessons.filter((l) => getLessonVideos(l.id).length > 0);
          if (!withVideos.length) return null;
          return (
            <section key={phase.name}>
              <div className="mb-3 flex items-end justify-between gap-3">
                <div>
                  <div className="text-[10px] font-black tracking-[0.18em] text-[color:var(--pink-deep)]">
                    PHASE 0{pi + 1}
                  </div>
                  <h2 className="mt-1 text-xl font-black">{phase.name}</h2>
                  <p className="mt-1 text-xs text-[color:var(--ink-soft)]">{phase.desc}</p>
                </div>
                <span className="text-[11px] font-bold text-[color:var(--ink-soft)]/70">
                  {withVideos.length} 课 · {withVideos.reduce((n, l) => n + getLessonVideos(l.id).length, 0)} 条
                </span>
              </div>

              <div className="grid gap-3 lg:grid-cols-2">
                {withVideos.map((lesson) => {
                  const videos = getLessonVideos(lesson.id);
                  return (
                    <article key={lesson.id} className="anime-card p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-[10px] font-black text-[color:var(--pink-deep)]">
                            <span className="rounded-full bg-[color:var(--pink)]/15 px-2 py-0.5">
                              第 {lesson.order} 课
                            </span>
                            <span className="text-[color:var(--ink-soft)]/60">{lesson.emoji} {lesson.level}</span>
                          </div>
                          <Link
                            href={`/learn/${lesson.slug}`}
                            className="mt-1.5 block truncate text-[15px] font-black hover:text-[color:var(--pink-deep)]"
                          >
                            {lesson.title}
                          </Link>
                        </div>
                        <Link
                          href={`/learn/${lesson.slug}`}
                          className="shrink-0 rounded-full border border-white/80 bg-white/70 px-2.5 py-1 text-[10px] font-black text-[color:var(--ink-soft)] hover:text-[color:var(--pink-deep)]"
                        >
                          去上课
                        </Link>
                      </div>

                      <div className="mt-3 space-y-2">
                        {videos.map((video, i) => (
                          <a
                            key={video.bvid}
                            href={video.url}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-start gap-2.5 rounded-xl border border-white/80 bg-white/55 px-3 py-2.5 transition hover:border-[color:var(--pink)]/50 hover:bg-white/85"
                          >
                            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[color:var(--pink)]/15 text-[color:var(--pink-deep)]">
                              <PlayCircle size={13} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex items-center gap-1.5">
                                <span className="line-clamp-2 text-[12px] font-bold leading-5">{video.title}</span>
                                {i === 0 && videos.length > 1 ? (
                                  <span className="shrink-0 rounded-full bg-[color:var(--mint)]/20 px-1.5 py-0.5 text-[9px] font-black text-[color:var(--ink-soft)]">
                                    主
                                  </span>
                                ) : null}
                              </span>
                              <span className="mt-0.5 block text-[10px] text-[color:var(--ink-soft)]/70">
                                {video.author} · {video.duration}
                              </span>
                            </span>
                            <ArrowUpRight
                              size={13}
                              className="mt-1 shrink-0 text-[color:var(--ink-soft)]/45 transition group-hover:text-[color:var(--pink-deep)]"
                            />
                          </a>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <p className="mt-10 text-center text-[11px] leading-6 text-[color:var(--ink-soft)]/60">
        视频来自哔哩哔哩，链接会跳到原站；如果某个视频失效，可以在 B 站按课程标题搜索最新版本。
      </p>
    </div>
  );
}
