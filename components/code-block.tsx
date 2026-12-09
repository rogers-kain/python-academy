"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CodeBlock({ code, output }: { code: string; output?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* 忽略剪贴板权限失败 */
    }
  }

  return (
    <div>
      <div className="code-block">
        <div className="code-head">
          <span className="flex items-center gap-2">
            <span className="dots">
              <i /> <i /> <i />
            </span>
            <span className="ml-1">示例</span>
          </span>
          <button type="button" className="copy-btn flex items-center gap-1" onClick={() => void copy()}>
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? "已复制" : "复制"}
          </button>
        </div>
        <pre>{code}</pre>
      </div>
      {output ? <div className="output-block">输出：{output}</div> : null}
    </div>
  );
}
