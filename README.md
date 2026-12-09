# 码上花园 · Python 动漫学堂

一个为「零基础到能写出小作品」设计的 Python 学习网站。33 节微课、110 道可判分练习，Python 直接在浏览器里运行，不需要安装任何东西。

## 快速开始

```powershell
cd C:\Dev\python-academy
pnpm install
pnpm dev        # 开发模式 http://localhost:3000
# 或
pnpm build
pnpm start      # 生产模式 http://localhost:3000
```

## 让别人访问

- **同一 WiFi / 局域网**：`pnpm start` 默认监听 0.0.0.0，别人打开 `http://<你的局域网 IP>:3000` 即可（本机当前是 `http://192.168.1.11:3000`）。
- **公网临时链接**：用 Cloudflare 快速隧道，不需要账号：

```powershell
C:\Dev\bin\cloudflared.exe tunnel --url http://127.0.0.1:3000
```

命令会打印一个 `https://*.trycloudflare.com` 地址。这个地址在隧道进程退出后会变，适合临时分享；要固定域名，需要 Cloudflare 命名隧道或部署到 Vercel/Netlify。

> 每个访问者的学习进度存在自己的浏览器里，互不干扰；AI 功能由访问者自己填 key，站点不保存。

## 功能

- **33 节微课**：从 `print` 到函数、列表、字典，再到字符串进阶、集合推导式、函数进阶、类、文件/JSON/CSV、异常、生成器、装饰器、标准库、正则、面向对象进阶、算法、测试、类型注解、异步，最后是五个真实项目。
- **5 个真实项目**：销售数据分析、日志分析器、命令行任务管理器、文字冒险小游戏、Web API 设计，每个都拆成可运行的小练习。
- **代码真的能跑**：CodeMirror 编辑器 + Pyodide，浏览器内执行 Python，支持 `Ctrl/⌘ + Enter`。
- **练习自动判分**：每道题有隐藏测试（`python` 断言或 `stdout` 精确比对），全部通过才标记完成。
- **报错翻译成中文**：把 `NameError` / `IndentationError` / `SyntaxError` 等翻译成「错在哪、为什么、怎么改」，并标出行号。
- **AI 讲错**：把代码 + 报错发给 AI，得到针对你这段代码的讲解。
- **AI 出题**：按主题/难度/题型生成练习，先用参考答案自检，没过自检的题自动隐藏。
- **进度保存在本机**：`localStorage`，无需登录；进度环、课程完成状态、练习通过数都会保留。
- **配套视频**：每课侧栏给出精选 B 站外链（33 课共 37 条），另有 `/videos` 视频专区；站内不搬运、不托管视频，看完仍要回来自己敲。

## AI 配置（用户自填）

不配置也能学完所有课程、跑所有练习；只有「AI 讲错」「AI 出题」需要 AI 通道。

AI Key 由**访问者自己填**：点右上角 ⚙️，粘贴 DeepSeek API Key。它只存在当前浏览器的 `localStorage`，请求经本站的 `/api/ai/*` 转发给 DeepSeek；本站不提供公共 Key，也不从服务端环境变量读取。

> 换设备、换浏览器、清缓存后都要重新填。真实 key 不要写进仓库、不要提交。

## 项目结构

```
app/
  page.tsx                 首页（动漫风 hero + 课程地图）
  learn/[slug]/page.tsx    课程页（正文 + 练习 + 侧栏进度）
  playground/page.tsx      代码游乐场（7 个示例，不判分）
  ai-lab/page.tsx          AI 出题实验室
  api/ai/explain/route.ts  AI 讲错
  api/ai/exercise/route.ts AI 出题（含格式校验）
components/                CodeRunner、课程卡、练习卡、吉祥物、樱花等
lib/
  lessons/                 33 节课文与练习数据
  diagnose.ts              报错 → 中文解释规则
  python-runner.ts         共享 Pyodide worker 封装
  progress.ts              localStorage 进度
public/pyodide/            Pyodide 静态资源与 worker.js
qa/                        Playwright 验收脚本与截图
```

## 验收

```powershell
# 先启动站点（pnpm start），再跑
python qa\check_site.py
python qa\mobile_check.py
python qa\final_smoke.py
```

截图输出到 `qa/`，检查项包括：页面可访问、12 张课程卡、图片加载、代码运行、移动端无横向溢出。

## 技术栈

Next.js 16.5.1（App Router / Turbopack）· TypeScript · Tailwind CSS v4 · CodeMirror 6 · Pyodide 314 · react-markdown · lucide-react · canvas-confetti。

## 部署说明

本项目的 AI 讲错/出题是 Next.js Route Handler（`/api/ai/*`），需要 Node 运行时。

- **GitHub 仓库**：可以托管源码、做版本管理。
- **GitHub Pages**：只能托管静态文件，无法运行 `/api/ai/*`；AI 功能会失效。若要保留 AI，请部署到 Vercel / Netlify 等支持 Next.js 的平台，或在自己的服务器上 `pnpm start`。
- **Vercel**：导入本仓库即可，构建命令 `pnpm build`，无需配置任何 AI 环境变量；访问者自己在页面里填 Key。
