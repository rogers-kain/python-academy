"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, Loader2, RefreshCw, Settings, Sparkles, Wand2 } from "lucide-react";
import type { Exercise, ExerciseTest } from "@/lib/types";
import { runPython } from "@/lib/python-runner";
import { Markdown } from "@/components/markdown";
import { CodeRunner } from "@/components/code-runner";
import { cn } from "@/lib/utils";

type AiExercise = Omit<Exercise, "id">;
type Level = "入门" | "基础" | "进阶";
type Kind = "编程小题" | "输出预测" | "填空练习";

const LEVELS: Level[] = ["入门", "基础", "进阶"];
const KINDS: Kind[] = ["编程小题", "输出预测", "填空练习"];
const IDEAS = ["变量与 f-string", "if 判断", "for 循环", "列表操作", "字典统计", "函数返回值"];

function localKey() {
  try {
    return window.localStorage.getItem("py-academy-ai-key") || "";
  } catch {
    return "";
  }
}

export default function AiLabPage() {
  const [topic, setTopic] = useState("列表与循环");
  const [level, setLevel] = useState<Level>("入门");
  const [kind, setKind] = useState<Kind>("编程小题");
  const [count, setCount] = useState(2);
  const [hasLocalKey, setHasLocalKey] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [items, setItems] = useState<Array<AiExercise & { id: string }>>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads browser storage once on mount
    setHasLocalKey(Boolean(localKey()));
    const onKey = () => setHasLocalKey(Boolean(localKey()));
    window.addEventListener("py-ai-key-changed", onKey);
    return () => window.removeEventListener("py-ai-key-changed", onKey);
  }, []);

  const ready = hasLocalKey;

  async function generate() {
    if (loading) return;
    setLoading(true);
    setError(null);
    setWarning(null);
    setItems([]);
    setStage("AI 正在出题…");

    try {
      const res = await fetch("/api/ai/exercise", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(localKey() ? { "x-api-key": localKey() } : {}),
        },
        body: JSON.stringify({ topic, level, type: kind, count }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 503) {
        setError(data.message || "还没有配置 AI 密钥。");
        return;
      }
      if (!res.ok) {
        setError(data.message || "出题失败，再试一次吧。");
        return;
      }

      const raw = (data.exercises || []) as AiExercise[];
      setStage("用参考答案自检题目…");
      const valid: Array<AiExercise & { id: string }> = [];
      let dropped = 0;

      for (let i = 0; i < raw.length; i++) {
        const ex = raw[i];
        const tests: ExerciseTest[] = (ex.tests || []).map((t) => ({ ...t, kind: t.kind || "python" }));
        const check = await runPython(ex.solution, tests);
        const pass = check.ok && tests.length > 0 && check.tests.length === tests.length && check.tests.every((t) => t.pass);
        if (pass) {
          valid.push({ ...ex, tests, id: `ai-${Date.now()}-${i}` });
        } else {
          dropped += 1;
        }
      }

      setItems(valid);
      if (dropped > 0) {
        setWarning(`${dropped} 道题没有通过参考答案自检，已自动隐藏。可以再生成一次。`);
      }
      if (valid.length === 0) {
        setError("这次生成的题都没能通过自检，再生成一次试试。");
      }
    } catch {
      setError("网络连接失败，稍后再试。");
    } finally {
      setLoading(false);
      setStage("");
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="section-kicker">AI EXERCISE LAB</div>
          <h1 className="section-title">让 AI 按你的要求出题</h1>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[color:var(--ink-soft)]">
            说出想练的知识点，AI 出题 → 参考答案自动跑测试 → 通过的题才显示。每道题都能直接运行，卡住有提示。
          </p>
        </div>
        <span className="chip !bg-white/80 !text-[color:var(--pink-deep)]">
          <Wand2 size={13} /> AI 生成 · 自动自检
        </span>
      </div>

      {!ready && (
        <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-[rgba(242,103,154,.25)] bg-white/80 p-4">
          <Sparkles size={18} className="text-[color:var(--pink-deep)]" />
          <div className="min-w-0 flex-1">
            <div className="text-sm font-black">先配置一个 AI 密钥</div>
            <div className="text-xs text-[color:var(--ink-soft)]">
              AI 出题与讲错必须使用你自己的 DeepSeek Key；它只保存在当前浏览器，本站不提供公共 Key。
            </div>
          </div>
          <button
            type="button"
            className="btn btn-primary !py-2 text-xs"
            onClick={() => window.dispatchEvent(new CustomEvent("py-open-ai-settings"))}
          >
            <Settings size={14} /> 去设置
          </button>
        </div>
      )}

      <div className="mt-6 grid gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div className="anime-card h-fit p-5">
          <div className="flex items-center gap-2 text-sm font-black">
            <Sparkles size={16} className="text-[color:var(--pink-deep)]" /> 出题要求
          </div>

          <label className="mt-4 block text-[10px] font-black tracking-[0.14em] text-[color:var(--ink-soft)]">
            想练什么
          </label>
          <input
            className="input-soft mt-1.5"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            maxLength={80}
            placeholder="例如：列表推导式、if 判断、字典统计"
          />
          <div className="mt-2 flex flex-wrap gap-1">
            {IDEAS.map((idea) => (
              <button
                key={idea}
                type="button"
                className="rounded-full bg-white/70 px-2 py-1 text-[10px] font-bold text-[color:var(--ink-soft)] hover:bg-white"
                onClick={() => setTopic(idea)}
              >
                {idea}
              </button>
            ))}
          </div>

          <label className="mt-4 block text-[10px] font-black tracking-[0.14em] text-[color:var(--ink-soft)]">
            难度
          </label>
          <div className="mt-1.5 grid grid-cols-3 gap-1.5">
            {LEVELS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLevel(l)}
                className={cn(
                  "rounded-xl border px-2 py-2 text-xs font-bold transition",
                  level === l
                    ? "border-[rgba(242,103,154,.45)] bg-[rgba(255,217,232,.55)] text-[color:var(--pink-deep)]"
                    : "border-white/80 bg-white/60 text-[color:var(--ink-soft)] hover:bg-white",
                )}
              >
                {l}
              </button>
            ))}
          </div>

          <label className="mt-4 block text-[10px] font-black tracking-[0.14em] text-[color:var(--ink-soft)]">
            题型
          </label>
          <div className="mt-1.5 space-y-1.5">
            {KINDS.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setKind(k)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-bold transition",
                  kind === k
                    ? "border-[rgba(167,139,250,.45)] bg-[rgba(235,227,255,.6)] text-[#6b4fb8]"
                    : "border-white/80 bg-white/60 text-[color:var(--ink-soft)] hover:bg-white",
                )}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                {k}
              </button>
            ))}
          </div>

          <label className="mt-4 block text-[10px] font-black tracking-[0.14em] text-[color:var(--ink-soft)]">
            题数
          </label>
          <div className="mt-1.5 flex gap-1.5">
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setCount(n)}
                className={cn(
                  "flex-1 rounded-xl border px-2 py-2 text-xs font-bold transition",
                  count === n
                    ? "border-[rgba(111,207,192,.5)] bg-[rgba(217,247,241,.6)] text-[#2f7c6f]"
                    : "border-white/80 bg-white/60 text-[color:var(--ink-soft)] hover:bg-white",
                )}
              >
                {n} 道
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-primary mt-5 w-full"
            onClick={() => void generate()}
            disabled={loading}
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Wand2 size={16} />}
            {loading ? stage || "生成中…" : "开始出题"}
          </button>

          <p className="mt-2 text-center text-[10px] leading-5 text-[color:var(--ink-soft)]">
            调用 DeepSeek，每次约几分钱。生成后会在本地跑一遍参考答案。
          </p>
        </div>

        <div className="min-w-0">
          {error && (
            <div className="mb-4 flex items-start gap-2 rounded-2xl border border-[rgba(242,103,154,.3)] bg-white/85 p-4 text-sm text-[#b53a68]">
              <AlertTriangle size={18} className="mt-0.5 shrink-0" />
              <div>
                <div className="font-black">{error}</div>
                <button
                  type="button"
                  className="mt-1 text-xs font-bold underline"
                  onClick={() => void generate()}
                >
                  再试一次
                </button>
              </div>
            </div>
          )}

          {warning && (
            <div className="mb-4 flex items-start gap-2 rounded-2xl border border-[rgba(255,200,87,.5)] bg-[rgba(255,249,235,.95)] p-3.5 text-xs leading-6 text-[#8a5a1f]">
              <AlertTriangle size={15} className="mt-0.5 shrink-0" /> {warning}
            </div>
          )}

          {loading && (
            <div className="anime-card flex flex-col items-center justify-center gap-3 p-10 text-center">
              <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-[rgba(255,159,197,.25)]" />
                <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[linear-gradient(135deg,#ffe1ec,#e7dcff)]">
                  <Wand2 size={24} className="text-[color:var(--pink-deep)]" />
                </span>
              </div>
              <div className="text-sm font-black">{stage || "AI 正在出题…"}</div>
              <div className="text-xs text-[color:var(--ink-soft)]">
                第一次跑自检需要加载 Python 引擎，约 5~10 秒。
              </div>
            </div>
          )}

          {!loading && items.length === 0 && !error && (
            <div className="anime-card flex min-h-[360px] flex-col items-center justify-center p-8 text-center">
              <div className="text-5xl">🌸</div>
              <div className="mt-3 text-lg font-black">这里会出现为你定制的题</div>
              <p className="mt-1.5 max-w-sm text-sm leading-7 text-[color:var(--ink-soft)]">
                左侧选一个知识点和难度，点「开始出题」。AI 会避开 input()、文件读写这些浏览器里跑不了的东西。
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                {["变量", "if", "循环", "列表", "字典", "函数"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className="chip hover:!bg-white"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!loading && items.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-[color:var(--ink-soft)]">
                  为你生成了 {items.length} 道「{topic}」· {level} · {kind}
                </div>
                <button
                  type="button"
                  className="btn btn-ghost !px-2 !py-1 text-xs"
                  onClick={() => void generate()}
                >
                  <RefreshCw size={13} /> 换一批
                </button>
              </div>

              {items.map((ex, i) => (
                <article key={ex.id} className="exercise-card">
                  <div className="exercise-head">
                    <div className="flex items-start gap-3">
                      <span className="exercise-num">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <h3 className="text-base font-black">{ex.title}</h3>
                        <div className="mt-1.5">
                          <Markdown className="!text-sm">{ex.prompt}</Markdown>
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-[rgba(167,139,250,.15)] px-2.5 py-1 text-[10px] font-black text-[#6b4fb8]">
                      AI 生成
                    </span>
                  </div>
                  <div className="mt-4">
                    <CodeRunner
                      initialCode={ex.starter}
                      tests={ex.tests}
                      solution={ex.solution}
                      hints={ex.hints}
                      lessonTitle="AI 出题实验室"
                      exerciseTitle={ex.title}
                      height="220px"
                    />
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
