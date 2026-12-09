import Link from "next/link";
import { ArrowLeft, Flower2 } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <div className="text-6xl">🌷</div>
      <h1 className="mt-4 text-2xl font-black">这朵花还没开</h1>
      <p className="mt-2 text-sm leading-7 text-[color:var(--ink-soft)]">
        你要找的页面不存在。可能是链接拼错了，或者课程已经换了位置。
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link href="/" className="btn btn-primary">
          <ArrowLeft size={16} /> 回首页
        </Link>
        <Link href="/learn/hello-python" className="btn btn-soft">
          <Flower2 size={16} /> 去第一课
        </Link>
      </div>
    </div>
  );
}
