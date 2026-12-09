"use client";

import { useState } from "react";
import { Bug, Keyboard, Lightbulb, Play, TerminalSquare } from "lucide-react";
import { CodeRunner } from "@/components/code-runner";
import { cn } from "@/lib/utils";

const SNIPPETS = [
  {
    label: "你好，Python",
    code: `name = "小葵"\nfor i in range(3):\n    print(f"第 {i + 1} 次：你好，{name}！")`,
  },
  {
    label: "变量与 f-string",
    code: `name = "小葵"\nage = 3\nprint(f"我叫{name}，今年{age}岁。")\nprint("明年我就", age + 1, "岁啦。")`,
  },
  {
    label: "循环求和小能手",
    code: `total = 0\nfor n in range(1, 11):\n    total += n\nprint("1 到 10 的和是：", total)`,
  },
  {
    label: "列表：水果篮",
    code: `fruits = ["苹果", "香蕉"]\nfruits.append("草莓")\nfor fruit in fruits:\n    print("我喜欢吃" + fruit)`,
  },
  {
    label: "字典：成绩单",
    code: `scores = {"语文": 92, "数学": 88, "英语": 95}\nfor subject, score in scores.items():\n    print(f"{subject}：{score} 分")`,
  },
  {
    label: "函数：打个招呼",
    code: `def greet(name):\n    return f"你好，{name}！欢迎来到码上花园。"\n\nprint(greet("小葵"))\nprint(greet("新同学"))`,
  },
  {
    label: "故意写错看看",
    code: `print("我想看看报错长什么样"\nprint("这一行其实也有问题")`,
  },
];

export default function PlaygroundPage() {
  const [active, setActive] = useState(0);
  const [code, setCode] = useState(SNIPPETS[0].code);

  function pick(i: number) {
    setActive(i);
    setCode(SNIPPETS[i].code);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="section-kicker">PLAYGROUND</div>
          <h1 className="section-title">代码游乐场</h1>
          <p className="mt-2 max-w-xl text-sm leading-7 text-[color:var(--ink-soft)]">
            没有题目，没有分数。随便写、随便跑，看看改一个数字会发生什么。Python 就在你的浏览器里。
          </p>
        </div>
        <span className="chip !bg-white/80 !text-[color:var(--pink-deep)]">
          <TerminalSquare size={13} /> 不判分 · 随便玩
        </span>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="anime-card min-w-0 p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {SNIPPETS.map((s, i) => (
              <button
                key={s.label}
                type="button"
                onClick={() => pick(i)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[11px] font-bold transition",
                  active === i
                    ? "bg-[linear-gradient(135deg,#ff9fc5,#a78bfa)] text-white shadow-[0_8px_18px_-10px_rgba(242,103,154,.8)]"
                    : "bg-white/70 text-[color:var(--ink-soft)] hover:bg-white",
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
          <CodeRunner
            initialCode={code}
            height="340px"
            hints={[
              "试试把 print 里的文字换成你自己的名字。",
              "改一个数字，再运行一次，看看结果怎么变。",
              "最后那个「故意写错」的示例，专门用来看报错翻译。",
            ]}
          />
        </div>

        <aside className="min-w-0 space-y-4">
          <div className="anime-card p-5">
            <div className="flex items-center gap-2 text-sm font-black">
              <Keyboard size={16} className="text-[color:var(--pink-deep)]" /> 小操作
            </div>
            <ul className="mt-2.5 space-y-2 text-xs leading-6 text-[color:var(--ink-soft)]">
              <li className="flex gap-2">
                <span className="text-[color:var(--pink-deep)]">▸</span>
                点「运行代码」，或按 Ctrl / ⌘ + Enter。
              </li>
              <li className="flex gap-2">
                <span className="text-[color:var(--pink-deep)]">▸</span>
                第一次运行要等 5~10 秒加载 Python，之后就快了。
              </li>
              <li className="flex gap-2">
                <span className="text-[color:var(--pink-deep)]">▸</span>
                按「重置」回到当前示例的原始代码。
              </li>
            </ul>
          </div>

          <div className="anime-card p-5">
            <div className="flex items-center gap-2 text-sm font-black">
              <Lightbulb size={16} className="text-[#c98a1a]" /> 适合试什么
            </div>
            <ul className="mt-2.5 space-y-2 text-xs leading-6 text-[color:var(--ink-soft)]">
              <li>把 f-string 里的变量换成别的。</li>
              <li>让 range(1, 11) 变成 range(1, 101)。</li>
              <li>在字典里加一门新科目。</li>
              <li>想想怎么让函数返回两行话。</li>
            </ul>
          </div>

          <div className="anime-card p-5">
            <div className="flex items-center gap-2 text-sm font-black">
              <Bug size={16} className="text-[color:var(--pink-deep)]" /> 报错不可怕
            </div>
            <p className="mt-2 text-xs leading-6 text-[color:var(--ink-soft)]">
              每次报错都会给出「类型 + 行号 + 中文解释 + 三条线索」。先读一遍，再改一个地方重新运行。
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-[color:var(--ink-soft)]">
              <Play size={11} /> 学习本来就是不断试错
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
