"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { python } from "@codemirror/lang-python";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView } from "@codemirror/view";
import {
  CheckCircle2,
  ChevronDown,
  Eye,
  Lightbulb,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  TerminalSquare,
  XCircle,
} from "lucide-react";
import type { ExerciseTest, RunResult } from "@/lib/types";
import { runPython, warmupPython } from "@/lib/python-runner";
import { diagnose, type Diagnosis } from "@/lib/diagnose";
import { Markdown } from "@/components/markdown";
import { cn, formatDuration } from "@/lib/utils";

const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[220px] items-center justify-center gap-2 text-xs text-white/50">
      <Loader2 size={14} className="animate-spin" /> 编辑器加载中…
    </div>
  ),
});

function getAiKey() {
  try {
    return window.localStorage.getItem("py-academy-ai-key") || "";
  } catch {
    return "";
  }
}

export function CodeRunner({
  initialCode,
  tests = [],
  solution,
  hints = [],
  onPass,
  lessonTitle,
  exerciseTitle,
  height = "220px",
  className,
}: {
  initialCode: string;
  tests?: ExerciseTest[];
  solution?: string;
  hints?: string[];
  onPass?: () => void;
  lessonTitle?: string;
  exerciseTitle?: string;
  height?: string;
  className?: string;
}) {
  const [code, setCode] = useState(initialCode);
  const [stdinText, setStdinText] = useState("");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);
  const [ai, setAi] = useState<{ loading: boolean; content?: string; error?: string; needKey?: boolean }>({
    loading: false,
  });
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [passed, setPassed] = useState(false);
  const lastPassed = useRef(false);
  const abortRef = useRef(0);

  const extensions = useMemo(() => [python(), EditorView.lineWrapping], []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset editor when the exercise changes
    setCode(initialCode);
    setResult(null);
    setDiagnosis(null);
    setAi({ loading: false });
    setPassed(false);
    setShowHints(false);
    setShowSolution(false);
    setStdinText("");
    lastPassed.current = false;
  }, [initialCode]);

  useEffect(() => {
    warmupPython();
  }, []);

  const allPassed = Boolean(
    result?.ok && tests.length > 0 && result.tests.length === tests.length && result.tests.every((t) => t.pass),
  );

  const needsInput = useMemo(() => /\binput\s*\(/.test(code), [code]);

  const run = useCallback(async () => {
    if (running) return;
    const token = ++abortRef.current;
    setRunning(true);
    setResult(null);
    setDiagnosis(null);
    setAi({ loading: false });

    try {
      const stdin = stdinText ? stdinText.split(/\r?\n/) : [];
      const r = await runPython(code, tests, stdin);
      if (token !== abortRef.current) return;
      setResult(r);
      if (!r.ok) {
        setDiagnosis(diagnose(r.error, r.line));
      } else if (tests.length > 0 && r.tests.every((t) => t.pass)) {
        setPassed(true);
        if (!lastPassed.current) {
          lastPassed.current = true;
          onPass?.();
        }
      }
    } catch (err) {
      if (token !== abortRef.current) return;
      setResult({
        ok: false,
        stdout: "",
        stderr: "",
        tests: [],
        error: err instanceof Error ? err.message : String(err),
      });
    } finally {
      if (token === abortRef.current) setRunning(false);
    }
  }, [code, onPass, running, stdinText, tests]);

  async function askAi() {
    if (!result?.error) return;
    setAi({ loading: true });
    try {
      const res = await fetch("/api/ai/explain", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(getAiKey() ? { "x-api-key": getAiKey() } : {}),
        },
        body: JSON.stringify({
          code,
          error: result.error,
          lessonTitle,
          exerciseTitle,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 503) {
        setAi({ loading: false, needKey: true, error: data.message || "还没有配置 AI 密钥。" });
        return;
      }
      if (!res.ok) {
        setAi({ loading: false, error: data.message || "AI 老师暂时没空，稍后再试。" });
        return;
      }
      setAi({ loading: false, content: data.content });
    } catch {
      setAi({ loading: false, error: "网络连接失败，稍后再试。" });
    }
  }

  function reset() {
    setCode(initialCode);
    setResult(null);
    setDiagnosis(null);
    setAi({ loading: false });
    setPassed(false);
    setStdinText("");
    lastPassed.current = false;
  }

  return (
    <div className={cn("space-y-3", className)}>
      <div className="editor-shell">
        <div className="code-head">
          <span className="flex items-center gap-2">
            <span className="dots">
              <i /> <i /> <i />
            </span>
            <span className="ml-1">main.py</span>
          </span>
          <span className="text-[10px] text-white/40">Ctrl / ⌘ + Enter 运行</span>
        </div>
        <CodeMirror
          value={code}
          height={height}
          theme={oneDark}
          extensions={extensions}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLine: true,
            foldGutter: false,
            autocompletion: true,
            bracketMatching: true,
            closeBrackets: true,
          }}
          onChange={(v) => setCode(v)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
              e.preventDefault();
              void run();
            }
          }}
        />
        {needsInput && (
          <div className="border-t border-white/10 bg-[#1b1526] px-3 py-2">
            <label htmlFor="run-stdin" className="flex flex-wrap items-center gap-2 text-[10px] font-bold text-white/50">
              运行输入
              <span className="font-normal text-white/30">每行一个值，按顺序喂给 input()</span>
            </label>
            <textarea
              id="run-stdin"
              value={stdinText}
              onChange={(e) => setStdinText(e.target.value)}
              rows={2}
              placeholder="例如：小葵"
              className="mt-1.5 w-full resize-y rounded-xl border border-white/10 bg-[#120e19] px-3 py-2 text-xs leading-6 text-white/80 outline-none placeholder:text-white/20 focus:border-[color:var(--pink)]/60"
            />
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 bg-[#1b1526] px-3 py-2">
          <button type="button" className="btn btn-primary !px-4 !py-2 text-xs" onClick={() => void run()} disabled={running}>
            {running ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} fill="currentColor" />}
            {running ? "运行中…" : "运行代码"}
          </button>
          <button type="button" className="btn btn-ghost !px-3 !py-2 text-xs !text-white/65" onClick={reset}>
            <RotateCcw size={14} /> 重置
          </button>
          {hints.length > 0 && (
            <button
              type="button"
              className="btn btn-ghost !px-3 !py-2 text-xs !text-white/65"
              onClick={() => setShowHints((v) => !v)}
            >
              <Lightbulb size={14} /> 提示
              <ChevronDown size={12} className={cn("transition", showHints && "rotate-180")} />
            </button>
          )}
          {solution && (
            <button
              type="button"
              className="btn btn-ghost !px-3 !py-2 text-xs !text-white/65"
              onClick={() => setShowSolution((v) => !v)}
            >
              <Eye size={14} /> 参考答案
            </button>
          )}
          <span className="ml-auto flex items-center gap-1 text-[10px] font-bold text-white/35">
            <TerminalSquare size={12} />
            {running ? "Pyodide 正在执行" : "浏览器内运行"}
          </span>
        </div>
      </div>

      {showHints && hints.length > 0 && (
        <div className="tip-box">
          <div className="mb-1 flex items-center gap-1.5 text-xs font-black">
            <Lightbulb size={14} /> 卡住时看这里（从第一条开始试）
          </div>
          <ol className="ml-1 list-decimal space-y-1 pl-4 text-sm">
            {hints.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ol>
        </div>
      )}

      {showSolution && solution && (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#211a2e]">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 text-[10px] font-bold text-white/45">
            <span>参考答案 · 看懂思路再自己写一遍</span>
            <button type="button" className="text-white/50 hover:text-white" onClick={() => setShowSolution(false)}>
              收起
            </button>
          </div>
          <pre className="overflow-auto p-4 text-sm leading-7 text-[#f1e9ff]">{solution}</pre>
        </div>
      )}

      <div className="terminal">
        <span className="t-label">OUTPUT</span>
        {!result && !running && <span className="text-white/35">点击「运行代码」，结果会出现在这里。</span>}
        {running && (
          <span className="flex items-center gap-2 text-white/60">
            <Loader2 size={13} className="animate-spin" /> Python 引擎首次加载约 5~10 秒，请稍候…
          </span>
        )}
        {result?.stdout && <span>{result.stdout}</span>}
        {result?.stderr && (
          <span>
            <span className="bad">[stderr]</span> {result.stderr}
          </span>
        )}
        {result && !result.ok && !result.stdout && !result.stderr && <span className="bad">程序没有输出。</span>}
        {result?.ok && !result.stdout && !result.stderr && <span className="text-white/35">（没有输出）</span>}
        {result?.ok && result.duration ? (
          <span className="mt-1 block text-[10px] text-white/30">运行耗时 {formatDuration(result.duration)}</span>
        ) : null}
      </div>

      {result?.ok && tests.length > 0 && (
        <div
          className={cn(
            "rounded-2xl border p-3",
            allPassed ? "border-[rgba(111,207,192,.45)] bg-[rgba(217,247,241,.45)]" : "border-[rgba(242,103,154,.3)] bg-white/70",
          )}
        >
          <div className="mb-2 flex flex-wrap items-center gap-2">
            {allPassed ? (
              <span className="flex items-center gap-1.5 text-sm font-black text-[#2f7c6f]">
                <CheckCircle2 size={16} /> 全部测试通过！
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-sm font-black text-[#b53a68]">
                <XCircle size={16} /> 还有测试没通过
              </span>
            )}
            <span className="text-[11px] font-bold text-[color:var(--ink-soft)]">
              {result.tests.filter((t) => t.pass).length}/{tests.length}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {result.tests.map((t) => (
              <span key={t.name} className={cn("test-pill", t.pass ? "pass" : "fail")} title={t.error}>
                {t.pass ? "✓" : "✗"} {t.name}
              </span>
            ))}
          </div>
          {!allPassed && result.tests.some((t) => !t.pass && t.error) && (
            <div className="mt-2 space-y-1 text-xs leading-6 text-[#b53a68]">
              {result.tests
                .filter((t) => !t.pass && t.error)
                .map((t) => (
                  <div key={t.name}>
                    <b>{t.name}：</b>
                    {t.error}
                  </div>
                ))}
            </div>
          )}
        </div>
      )}

      {diagnosis && (
        <div className="rounded-2xl border border-[rgba(242,103,154,.28)] bg-[rgba(255,241,246,.9)] p-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[rgba(242,103,154,.16)] px-2 py-0.5 font-mono text-[11px] font-bold text-[#b53a68]">
              {diagnosis.type}
            </span>
            {diagnosis.line ? (
              <span className="text-[11px] font-bold text-[color:var(--ink-soft)]">第 {diagnosis.line} 行</span>
            ) : null}
            <span className="text-sm font-black text-[#5b2f45]">{diagnosis.title}</span>
          </div>
          <p className="mt-1.5 font-mono text-xs leading-6 text-[#8f3b5f]">{diagnosis.message}</p>
          <ul className="mt-2 space-y-1 text-xs leading-6 text-[color:var(--ink)]">
            {diagnosis.hints.map((h, i) => (
              <li key={i} className="flex gap-1.5">
                <span className="text-[color:var(--pink-deep)]">✦</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-soft !py-1.5 text-xs" onClick={() => void askAi()} disabled={ai.loading}>
              {ai.loading ? <Loader2 size={13} className="animate-spin" /> : <Sparkles size={13} />}
              {ai.loading ? "AI 老师思考中…" : "让 AI 老师讲讲"}
            </button>
            <span className="text-[10px] font-semibold text-[color:var(--ink-soft)]">
              先自己读一遍报错，再来问效果更好
            </span>
          </div>
        </div>
      )}

      {ai.content && (
        <div className="ai-panel">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-black text-[color:var(--pink-deep)]">
            <Sparkles size={14} /> AI 学习助手
          </div>
          <div className="ai-bubble">
            <Markdown>{ai.content}</Markdown>
          </div>
        </div>
      )}

      {ai.needKey && (
        <div className="ai-panel">
          <div className="text-sm font-black">还没有配置 AI 密钥</div>
          <p className="mt-1 text-xs leading-6 text-[color:var(--ink-soft)]">
            {ai.error} 配置后就能让 AI 用你自己的代码讲解错误，也能按你的要求出新题。
          </p>
          <button
            type="button"
            className="btn btn-primary mt-2 !py-1.5 text-xs"
            onClick={() => window.dispatchEvent(new CustomEvent("py-open-ai-settings"))}
          >
            去配置
          </button>
        </div>
      )}

      {ai.error && !ai.needKey && (
        <div className="rounded-2xl border border-[rgba(242,103,154,.28)] bg-white/70 p-3 text-xs text-[#b53a68]">
          {ai.error}
        </div>
      )}

      {passed && allPassed && (
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#2f7c6f]">
          <CheckCircle2 size={14} /> 这道题已记录为通过，刷新页面也不会丢。
        </div>
      )}
    </div>
  );
}
