import { NextResponse } from "next/server";
import { z } from "zod";
import { AiError, chatWithKey, keyFromRequest } from "@/lib/ai";

const BodySchema = z.object({
  topic: z.string().trim().min(1, "写一个想练的主题").max(80, "主题太长啦"),
  level: z.enum(["入门", "基础", "进阶"]).default("入门"),
  type: z.enum(["编程小题", "输出预测", "填空练习"]).default("编程小题"),
  count: z.number().int().min(1).max(3).default(2),
});

const TestSchema = z
  .object({
    name: z.string().min(1).max(80),
    kind: z.enum(["python", "stdout"]).default("python"),
    code: z.string().max(4000).optional(),
    expect: z.string().max(2000).optional(),
  })
  .refine((t) => (t.kind === "stdout" ? Boolean(t.expect?.trim()) : Boolean(t.code?.trim())), {
    message: "测试缺少代码或期望输出",
  });

const ExerciseSchema = z.object({
  title: z.string().min(1).max(80),
  prompt: z.string().min(1).max(1600),
  starter: z.string().min(1).max(4000),
  solution: z.string().min(1).max(4000),
  tests: z.array(TestSchema).min(1).max(4),
  hints: z.array(z.string().max(300)).max(4).default([]),
});

const RootSchema = z.object({ exercises: z.array(ExerciseSchema).min(1).max(3) });

const SYSTEM = `你是一位 Python 出题老师，服务对象是零基础中文学习者。
你必须只输出一个 JSON 对象，不要 markdown 代码围栏，不要解释，不要多余文字。

JSON 结构必须是：
{
  "exercises": [
    {
      "title": "题目名（不超过 20 字）",
      "prompt": "中文题干，支持 Markdown；写清输入输出要求",
      "starter": "编辑器初始代码，含 TODO 注释，不含答案",
      "solution": "能直接运行的完整参考答案",
      "tests": [
        { "name": "测试名", "kind": "python", "code": "assert 表达式" }
      ],
      "hints": ["由浅入深的提示，不要直接给答案"]
    }
  ]
}

硬性要求：
1. 只使用 Python 3 标准库；禁止 input()、文件读写、网络请求、第三方库。
2. solution 必须完整可运行，且运行后全部 tests 通过。
3. kind="python" 的测试代码只写断言，不写 print；kind="stdout" 时给 expect 精确输出。
4. 每道题 1~3 个测试；starter 与 solution 的变量名要一致。
5. 题目要小：一道题只考一个知识点，5~15 行代码能完成。
6. hints 给 1~3 条，中文，启发式，不直接贴答案。
7. prompt 里不要出现「输入」要求用户手输，直接给固定数据或让用户改代码里的变量。`;

export async function POST(req: Request) {
  const key = keyFromRequest(req);
  if (!key) {
    return NextResponse.json(
      { message: "还没有填 AI 密钥。点右上角齿轮，填你自己的 DeepSeek Key。" },
      { status: 503 },
    );
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ message: "请求格式不对。" }, { status: 400 });
  }

  const parsed = BodySchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || "参数不对。" },
      { status: 400 },
    );
  }

  const { topic, level, type, count } = parsed.data;

  const typeRule =
    type === "输出预测"
      ? `题型：输出预测。starter 里已经写好一段会运行的代码，题干问「这段代码会输出什么」；solution 是同样的代码（便于学习者对照），tests 用 kind="stdout" 加精确 expect。`
      : type === "填空练习"
        ? `题型：填空。starter 中把关键位置写成 ____ 并配 TODO 注释；solution 补全；tests 用 kind="python" 断言补全后的行为。`
        : `题型：编程小题。题干给出明确任务与示例；starter 给骨架和 TODO；solution 完整实现；tests 用 kind="python" 断言函数返回值或变量。`;

  const user = `请出 ${count} 道题。
主题：${topic}
难度：${level}（入门=刚学变量/print/if；基础=循环/列表/字典/函数；进阶=组合运用与简单算法）
${typeRule}

只输出 JSON。`;

  try {
    const content = await chatWithKey(
      key,
      [
        { role: "system", content: SYSTEM },
        { role: "user", content: user },
      ],
      { temperature: 0.85, maxTokens: 2600, json: true },
    );

    const cleaned = content
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    let json: unknown;
    try {
      json = JSON.parse(cleaned);
    } catch {
      return NextResponse.json({ message: "AI 出的题格式不对，再生成一次试试。" }, { status: 502 });
    }

    const validated = RootSchema.safeParse(json);
    if (!validated.success) {
      return NextResponse.json(
        { message: "AI 出的题没有通过格式检查，再生成一次试试。" },
        { status: 502 },
      );
    }

    return NextResponse.json({ exercises: validated.data.exercises.slice(0, count) });
  } catch (err) {
    if (err instanceof AiError) {
      return NextResponse.json({ message: err.message }, { status: err.status });
    }
    return NextResponse.json({ message: "AI 老师暂时没空，稍后再试。" }, { status: 502 });
  }
}
