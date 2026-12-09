import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2 text-sm font-bold">
          <span className="text-lg">🌸</span>
          <span>码上花园 · 把 Python 种成一片花园</span>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[color:var(--ink-soft)]">
          <Link href="/learn/hello-python" className="hover:text-[color:var(--pink-deep)]">
            开始学习
          </Link>
          <Link href="/playground" className="hover:text-[color:var(--pink-deep)]">
            代码游乐场
          </Link>
          <Link href="/ai-lab" className="hover:text-[color:var(--pink-deep)]">
            AI 出题
          </Link>
          <span>Made with 🐍 &amp; 🌸</span>
        </div>
      </div>
    </footer>
  );
}
