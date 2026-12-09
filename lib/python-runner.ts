"use client";

import type { ExerciseTest, RunResult } from "./types";

type Pending = {
  resolve: (r: RunResult) => void;
  reject: (e: Error) => void;
  timer: ReturnType<typeof setTimeout>;
};

let worker: Worker | null = null;
let seq = 0;
const pending = new Map<number, Pending>();
let ready = false;
const readyWaiters = new Set<() => void>();

function ensureWorker() {
  if (worker) return worker;
  worker = new Worker("/pyodide/worker.js?v=20261210", { type: "module" });

  worker.onmessage = (event: MessageEvent) => {
    const data = event.data as
      | { type: "ready" }
      | { type: "status"; stage: string }
      | { type: "done"; id: number; result: RunResult }
      | { type: "error"; id: number; error: string; line?: number };

    if (data.type === "ready") {
      ready = true;
      readyWaiters.forEach((fn) => fn());
      readyWaiters.clear();
      return;
    }
    if (data.type === "status") return;

    const p = pending.get(data.id);
    if (!p) return;
    clearTimeout(p.timer);
    pending.delete(data.id);

    if (data.type === "done") p.resolve(data.result);
    else p.resolve({ ok: false, stdout: "", stderr: "", tests: [], error: data.error, line: data.line });
  };

  worker.onerror = (event) => {
    pending.forEach((p) => {
      clearTimeout(p.timer);
      p.resolve({
        ok: false,
        stdout: "",
        stderr: "",
        tests: [],
        error: `Python 引擎加载失败：${event.message || "未知错误"}`,
      });
    });
    pending.clear();
    worker?.terminate();
    worker = null;
    ready = false;
  };

  return worker;
}

function onReady(cb: () => void) {
  if (ready) cb();
  else readyWaiters.add(cb);
}

export function warmupPython() {
  ensureWorker();
}

export function killPython() {
  worker?.terminate();
  worker = null;
  ready = false;
  pending.forEach((p) => {
    clearTimeout(p.timer);
    p.resolve({ ok: false, stdout: "", stderr: "", tests: [], error: "运行已取消" });
  });
  pending.clear();
}

export function runPython(
  code: string,
  tests: ExerciseTest[] = [],
  stdin: string[] = [],
  timeoutMs = 90_000,
): Promise<RunResult> {
  const w = ensureWorker();
  const id = ++seq;

  return new Promise<RunResult>((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      killPython();
      resolve({
        ok: false,
        stdout: "",
        stderr: "",
        tests: [],
        error: "运行超时（90 秒）。检查一下是不是写了死循环，比如 while True 没有 break。",
      });
    }, timeoutMs);

    pending.set(id, { resolve, reject, timer });
    onReady(() => w.postMessage({ id, code, tests, stdin }));
  });
}

export function isPythonReady() {
  return ready;
}
