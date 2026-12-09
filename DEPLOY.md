# 部署到 GitHub / Vercel

## 先说结论

- **GitHub 仓库**：放源码，没问题。
- **GitHub Pages**：只能托管静态文件，**跑不了** `/api/ai/*`，AI 讲错/出题会失效。
- 要保留 AI（访问者自填 Key），请部署到 **Vercel / Netlify / 自己的 Node 服务器**；本项目不需要配置任何 AI 服务端环境变量。

## 1. 推送到 GitHub

先在 GitHub 建一个空仓库（不要勾 README），例如：

```text
https://github.com/rogers-kain/python-academy
```

然后在本机执行：

```powershell
cd C:\Dev\python-academy
git remote add origin https://github.com/rogers-kain/python-academy.git
git push -u origin main
```

如果提示登录，用 GitHub 账号授权即可；不要把任何 Key 写进仓库。

## 2. 部署到 Vercel（推荐，AI 可用）

1. 打开 <https://vercel.com/new>，用 GitHub 登录。
2. 选择 `python-academy` 仓库，Framework 会自动识别为 Next.js。
3. Build Command：`pnpm build`；Output 保持默认。
4. 不需要添加环境变量；访问者在页面右上角 ⚙️ 自己填 DeepSeek Key。
5. Deploy 完成后，把 `https://<项目>.vercel.app` 发给别人即可。

## 3. 如果坚持 GitHub Pages

需要改成静态导出，并移除/改写 `/api/ai/*`；AI 功能将不可用（浏览器直连 DeepSeek 会被 CORS 拒绝）。不推荐作为正式版本。

## 4. 自建服务器

```powershell
pnpm install
pnpm build
pnpm start   # 默认 0.0.0.0:3000
```

用 Nginx/Caddy 反代到 3000，再配 HTTPS。AI 仍然由访问者自己填 Key，服务端不保存。
