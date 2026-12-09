const DEFAULT_BASE = "https://api.deepseek.com";
const DEFAULT_MODEL = "deepseek-chat";

export class MissingKeyError extends Error {
  constructor() {
    super("missing-key");
  }
}

export class AiError extends Error {
  status: number;
  constructor(message: string, status = 502) {
    super(message);
    this.status = status;
  }
}

export function keyFromRequest(req: Request): string {
  return req.headers.get("x-api-key")?.trim() || "";
}

type Message = { role: "system" | "user" | "assistant"; content: string };

export function withKey(req: Request): string {
  const key = keyFromRequest(req);
  if (!key) throw new MissingKeyError();
  return key;
}

/** chat 使用显式传入的密钥（用户可在页面设置里填，不必配置服务器环境变量）。 */
export async function chatWithKey(
  key: string,
  messages: Message[],
  opts: { temperature?: number; maxTokens?: number; json?: boolean } = {},
): Promise<string> {
  const base = (process.env.DEEPSEEK_BASE_URL || DEFAULT_BASE).replace(/\/+$/, "");
  const model = process.env.DEEPSEEK_MODEL || DEFAULT_MODEL;

  let res: Response;
  try {
    res = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: opts.temperature ?? 0.4,
        max_tokens: opts.maxTokens ?? 900,
        stream: false,
        ...(opts.json ? { response_format: { type: "json_object" } } : {}),
      }),
      signal: AbortSignal.timeout(70_000),
    });
  } catch {
    throw new AiError("连接 AI 服务失败，请检查网络后再试。", 502);
  }

  if (!res.ok) {
    if (res.status === 401) throw new AiError("AI 密钥无效或已过期，请在设置里换一个。", 401);
    if (res.status === 429) throw new AiError("AI 服务今天有点忙（限流），过一会儿再试。", 429);
    throw new AiError(`AI 服务返回了错误（${res.status}）。`, 502);
  }

  const data = (await res.json().catch(() => null)) as {
    choices?: Array<{ message?: { content?: string } }>;
  } | null;
  const content = data?.choices?.[0]?.message?.content?.trim();
  if (!content) throw new AiError("AI 这次没有返回内容，再试一次吧。", 502);
  return content;
}
