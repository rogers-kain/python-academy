/* eslint-disable @next/next/no-html-link-for-pages -- full page navigation is intentional for reliability on weak networks */
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Clock3,
  Flower2,
  Play,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Wand2,
} from "lucide-react";
import { lessons, phases, totalExercises, totalLessons } from "@/lib/lessons";
import { LessonCard } from "@/components/lesson-card";
import { HeroPose } from "@/components/hero-pose";

const FEATURES = [
  {
    icon: Play,
    title: "每一行代码都真的跑",
    body: "浏览器里直接运行 Python，不用装环境。改一行、跑一下、马上看到结果，学习像玩游戏一样有反馈。",
    tone: "pink",
  },
  {
    icon: ShieldCheck,
    title: "报错有人翻译成人话",
    body: "语法错、缩进错、拼写错、除以零……先告诉你「错在哪、为什么、怎么改」，再给你自己动手的机会。",
    tone: "mint",
  },
  {
    icon: Brain,
    title: "AI 老师按你的代码讲",
    body: "卡住时让 AI 结合你写的代码讲解，还能按你的要求现场出题。不是通用答案，是只属于你的练习。",
    tone: "lav",
  },
];

const AI_CASES = [
  {
    icon: Wand2,
    title: "AI 讲错",
    desc: "把你真实写出的报错、代码和题目一起交给 AI，得到一段能看懂的中文讲解。",
    sample: "你的第 3 行 print 少了右括号，Python 从第 4 行才开始报错——它其实在找那个括号。",
  },
  {
    icon: Sparkles,
    title: "AI 出题",
    desc: "指定主题、难度和题型，AI 按课程的知识边界出题，并自动跑参考答案验证。",
    sample: "主题：列表推导式 · 难度：入门 · 题型：填空与输出预测，共 3 题。",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:pt-16">
      <section className="hero-grid">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip !border-[rgba(242,103,154,.22)] !bg-white/80 !text-[color:var(--pink-deep)]">
              <Flower2 size={13} /> 零基础 · 从第一行开始
            </span>
            <span className="chip">
              <TerminalSquare size={13} /> 浏览器内真运行
            </span>
          </div>

          <h1 className="hero-title mt-5">
            把 Python
            <br />
            <span className="gradient-text">种成一片花园</span>
          </h1>

          <p className="hero-sub mt-5 max-w-xl">
            {totalLessons} 节动漫风微课，每节都能动手运行、自动判分。报错会被翻译成中文，
            AI 老师会看着你的代码讲。不用装软件，打开浏览器就开始。
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="/learn/hello-python" className="btn btn-primary !px-6 !py-3">
              <Play size={17} fill="currentColor" /> 从第一课开始
            </a>
            <a href="/playground" className="btn btn-soft !px-5 !py-3">
              <TerminalSquare size={17} /> 先随便跑跑
            </a>
          </div>

          <div className="mt-8 grid max-w-lg grid-cols-3 gap-2.5">
            {[
              { v: String(totalLessons), l: "节微课" },
              { v: `${totalExercises}+`, l: "道可判分练习" },
              { v: "0", l: "安装步骤" },
            ].map((s) => (
              <div key={s.l} className="stat-card">
                <div className="text-2xl font-black tracking-tight">{s.v}</div>
                <div className="mt-0.5 text-[11px] font-bold text-[color:var(--ink-soft)]">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="hero-visual aspect-[4/3]">
            <HeroPose />
            <div className="hero-note left-4 top-4 flex items-center gap-1.5">
              <Sparkles size={13} className="text-[color:var(--pink-deep)]" /> 今日份的 Python
            </div>
            <div className="hero-note bottom-4 right-4 flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-[#2f7c6f]" /> 第 1 课 · 已就绪
            </div>
          </div>

          <div className="absolute -bottom-7 -left-3 flex items-center gap-2.5 rounded-3xl border border-white/90 bg-white/90 py-2 pl-2 pr-4 shadow-[0_20px_45px_-25px_rgba(120,60,110,.6)] backdrop-blur">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/mascot.webp"
              alt="学习伙伴小葵"
              className="h-14 w-14 rounded-2xl object-cover"
              style={{ objectPosition: "50% 12%" }}
            />
            <div className="leading-tight">
              <div className="text-xs font-black">小葵 · 你的学习伙伴</div>
              <div className="mt-0.5 text-[10px] font-semibold text-[color:var(--ink-soft)]">
                写错也没关系，我陪你改 🌸
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="section-kicker">WHY IT WORKS</div>
            <h2 className="section-title">为什么在这里，真的学得会</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[color:var(--ink-soft)]">
            看视频容易「眼睛会了手不会」。这里每一步都要你亲手跑一遍，错一次就懂一点。
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="feature-card">
              <span
                className="mb-3 grid h-11 w-11 place-items-center rounded-2xl"
                style={{
                  background:
                    f.tone === "pink"
                      ? "linear-gradient(135deg,#ffe1ec,#ffd0e2)"
                      : f.tone === "mint"
                        ? "linear-gradient(135deg,#d9f7f1,#c8f2e8)"
                        : "linear-gradient(135deg,#ebe3ff,#ddd2ff)",
                  color: f.tone === "mint" ? "#2f7c6f" : f.tone === "lav" ? "#6b4fb8" : "#b53a68",
                }}
              >
                <f.icon size={21} />
              </span>
              <h3 className="text-base font-black">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-7 text-[color:var(--ink-soft)]">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="section-kicker">LEARNING PATH</div>
            <h2 className="section-title">七个阶段，从打招呼到做出作品</h2>
          </div>
          <a href="/learn" className="btn btn-ghost !text-xs">
            查看全部课程 <ArrowRight size={14} />
          </a>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase, i) => (
            <div key={phase.name} className="anime-card p-5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black tracking-[0.18em] text-[color:var(--pink-deep)]">
                  PHASE 0{i + 1}
                </span>
                <span className="text-lg">{["🌱", "🌿", "🌸", "🌳", "⭐", "🚀", "🏗️"][i] ?? "🌸"}</span>
              </div>
              <h3 className="mt-2 text-lg font-black">{phase.name}</h3>
              <p className="mt-1 text-xs leading-6 text-[color:var(--ink-soft)]">{phase.desc}</p>
              <div className="mt-4 space-y-1.5">
                {phase.lessons.map((l) => (
                  <a
                    key={l.id}
                    href={`/learn/${l.slug}`}
                    className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-xs font-semibold transition hover:bg-white/70"
                  >
                    <span className="grid h-5 w-5 place-items-center rounded-md bg-white/80 text-[10px] font-black text-[color:var(--ink-soft)]">
                      {l.order}
                    </span>
                    <span className="truncate">{l.title}</span>
                    <span className="ml-auto text-[10px] font-bold text-[color:var(--ink-soft)]/60">
                      {l.minutes}′
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="section-kicker">THE MAP</div>
            <h2 className="section-title">{totalLessons} 课地图</h2>
            <p className="mt-2 text-sm text-[color:var(--ink-soft)]">
              建议顺序学；每课 15~30 分钟，学完直接在小练习里验证。
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-[color:var(--ink-soft)]">
            <BookOpen size={15} /> 共 {totalExercises} 道练习
            <span className="mx-1 text-[color:var(--ink-soft)]/30">·</span>
            <Clock3 size={15} /> 约 5 小时
          </div>
        </div>

        <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson, i) => (
            <LessonCard key={lesson.id} lesson={lesson} index={i} />
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="section-kicker">AI STUDY BUDDY</div>
        <h2 className="section-title">两个 AI 小帮手，不是替你写作业</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {AI_CASES.map((c) => (
            <div key={c.title} className="anime-card overflow-hidden p-5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[linear-gradient(135deg,#ffe1ec,#e7dcff)] text-[color:var(--pink-deep)]">
                  <c.icon size={19} />
                </span>
                <h3 className="text-base font-black">{c.title}</h3>
                {c.title === "AI 出题" ? (
                  <a href="/ai-lab" className="ml-auto text-xs font-bold text-[color:var(--pink-deep)] hover:underline">
                    去试试 →
                  </a>
                ) : null}
              </div>
              <p className="mt-2.5 text-sm leading-7 text-[color:var(--ink-soft)]">{c.desc}</p>
              <div className="mt-3 rounded-2xl bg-[color:var(--mint-soft)]/55 p-3 text-xs leading-6 text-[#2f6d64]">
                <span className="font-black">示例 · </span>
                {c.sample}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="relative overflow-hidden rounded-[34px] border border-white/90 bg-[linear-gradient(120deg,rgba(255,225,236,.9),rgba(235,227,255,.9),rgba(217,247,241,.9))] p-8 text-center shadow-[0_30px_80px_-45px_rgba(120,60,110,.55)] sm:p-12">
          <div className="pointer-events-none absolute -right-6 -top-8 text-[120px] opacity-20">🌸</div>
          <div className="pointer-events-none absolute -bottom-10 -left-4 text-[110px] opacity-15">🐍</div>
          <h2 className="text-2xl font-black sm:text-3xl">今天，先跑通你的第一行代码</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-[color:var(--ink-soft)]">
            不需要准备什么。点开第一课，写下 print(&quot;你好，Python&quot;)，然后运行。
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="/learn/hello-python" className="btn btn-primary !px-7 !py-3">
              开始第 1 课 <ArrowRight size={17} />
            </a>
            <a href="/ai-lab" className="btn btn-soft !px-5 !py-3">
              <Sparkles size={16} /> 让 AI 出几道题
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
