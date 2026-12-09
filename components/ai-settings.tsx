"use client";

import { useEffect, useState } from "react";
import { KeyRound, X, Sparkles, ShieldCheck } from "lucide-react";

export function AiSettings() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      setValue(window.localStorage.getItem("py-academy-ai-key") || "");
      setSaved(Boolean(window.localStorage.getItem("py-academy-ai-key")));
      setOpen(true);
    };
    window.addEventListener("py-open-ai-settings", onOpen);
    return () => window.removeEventListener("py-open-ai-settings", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function save() {
    const key = value.trim();
    if (key) window.localStorage.setItem("py-academy-ai-key", key);
    else window.localStorage.removeItem("py-academy-ai-key");
    setSaved(Boolean(key));
    window.dispatchEvent(new CustomEvent("py-ai-key-changed"));
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="AI 设置" onClick={() => setOpen(false)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[linear-gradient(135deg,#ffe1ec,#e7dcff)] text-[color:var(--pink-deep)]">
                <Sparkles size={20} />
              </span>
              <h2 className="text-lg font-black">AI 学习助手设置</h2>
            </div>
            <p className="mt-2 text-sm leading-7 text-[color:var(--ink-soft)]">
              AI 讲错和 AI 出题需要你自己的 DeepSeek API Key。它只保存在当前浏览器，每次请求经本站转发，不写日志；换设备或换浏览器要重新填。
            </p>
          </div>
          <button type="button" className="btn btn-ghost !p-2" onClick={() => setOpen(false)} aria-label="关闭">
            <X size={18} />
          </button>
        </div>

        <label className="mt-5 block text-xs font-extrabold tracking-wide text-[color:var(--ink-soft)]">
          API KEY
        </label>
        <div className="relative mt-1.5">
          <KeyRound size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--ink-soft)]" />
          <input
            className="input-soft !pl-9"
            type="password"
            placeholder="sk-..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
        </div>

        <div className="mt-3 flex items-start gap-2 rounded-2xl bg-[color:var(--mint-soft)]/60 p-3 text-xs leading-6 text-[#2f6d64]">
          <ShieldCheck size={16} className="mt-0.5 shrink-0" />
          <span>
本站不提供公共 Key，AI 功能必须自己填；不填只影响 AI，课程、运行和判题都照常可用。
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-[color:var(--ink-soft)]">
            {saved ? "当前已保存本地密钥" : "当前未保存本地密钥"}
          </span>
          <div className="flex gap-2">
            <button type="button" className="btn btn-soft !py-2 text-xs" onClick={() => setOpen(false)}>
              取消
            </button>
            <button type="button" className="btn btn-primary !py-2 text-xs" onClick={save}>
              保存设置
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
