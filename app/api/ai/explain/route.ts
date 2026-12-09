import { NextResponse } from "next/server";
import { AiError, MissingKeyError, keyFromRequest } from "@/lib/ai";

const SYSTEM = `你是一位给零基础中文学习者讲 Python 的老师，语气温柔、具体、不说空话。
学生刚运行了一段代码，出错了。请只针对这段代码和这条报错讲解，不要泛泛罗列知识。

请严格用下面四段 Markdown 输出，不要加别的小标题：

### 哪里错了
用一两句话点出出错的行和原因。

### 为什么
解释 Python 是怎么理解这段代码的，用初学者能懂的比喻也可以。

### 怎么改
给出最小改动的方向；不要直接把完整答案贴出来，最多给 1~2 行关键代码。

### 自己检查
给一个 30 秒内能做的自检动作，比如「把第 3 行打印出来看看」。

限制：总共不超过 350 个汉字；不要使用 emoji 以外的特殊符号；如果学生代码和报错明显不匹配，先说明这一点。`;

export async function POST(req: Request) {
  let body: {
    code?: string;
    error?: string;
    lessonTitle?: string;
    exerciseTitle?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "请求格式不对。" }, { status: 400 });
  }

  const code = (body.code || "").trim();
  const error = (body.error || "").trim();
  if (!code || !error) {
    return NextResponse.json({ message: "缺少代码或报错内容。" }, { status: 400 });
  }
  if (code.length > 8000 || error.length > 5000) {
    return NextResponse.json({ message: "代码或报错太长了，先精简一下。" }, { status: 400 });
  }

  const key = keyFromRequest(req);
  if (!key) {
    return NextResponse.json(
      { message: "还没有填 AI 密钥。点右上角齿轮，填你自己的 DeepSeek Key。" },
      { status: 503 },
    );
  }

  const context = [
    body.lessonTitle ? `课程：${body.lessonTitle}` : "",
    body.exerciseTitle ? `练习：${body.exerciseTitle}` : "",
  ]
    .filter(Boolean)
    .join("；");

  const user = `【${context || "Python 练习"}】

学生写的代码：
\`\`\`python
${code.slice(0, 6000)}
\`\`\`

运行后的报错：
\`\`\`text
${error.slice(0, 4000)}
\`\`\`

请按四段式讲解。`;

  try {
    const res = await fetch(
      `${(process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com").replace(/\/+$/, "")}/chat/completions`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: process.env.DEEPSEEK_MODEL || "deepseek-chat",
          messages: [
            { role: "system", content: SYSTEM },
            { role: "user", content: user },
          ],
          temperature: 0.35,
          max_tokens: 800,
          stream: false,
        }),
        signal: AbortSignal.timeout(70_000),
      },
    );

    if (!res.ok) {
      if (res.status === 401) {
        return NextResponse.json({ message: "AI 密钥无效或已过期，请在设置里换一个。" }, { status: 401 });
      }
      if (res.status === 429) {
        return NextResponse.json({ message: "AI 服务今天有点忙（限流），过一会儿再试。" }, { status: 429 });
      }
      return NextResponse.json({ message: `AI 服务返回错误（${res.status}）。` }, { status: 502 });
    }

    const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const content = data.choices?.[0]?.message?.content?.trim();
    if (!content) {
      return NextResponse.json({ message: "AI 没有返回内容，再试一次吧。" }, { status: 502 });
    }
    return NextResponse.json({ content });
  } catch (err) {
    if (err instanceof MissingKeyError) {
      return NextResponse.json({ message: "还没有配置 AI 密钥。" }, { status: 503 });
    }
    if (err instanceof AiError) {
      return NextResponse.json({ message: err.message }, { status: err.status });
    }
    return NextResponse.json({ message: "AI 老师暂时没空，稍后再试。" }, { status: 502 });
  }
}
