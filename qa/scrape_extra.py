# -*- coding: utf-8 -*-
import json
import sys
from pathlib import Path
from urllib.parse import quote
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8")
QUERIES = {
    "lesson-14": "Python 元组 集合 推导式 教程",
    "lesson-17": "Python 文件读写 json csv 教程",
    "lesson-21": "Python 常用标准库 教程",
    "lesson-28": "Python 成绩分析 项目 教程",
    "lesson-29": "Python 销售数据分析 项目",
    "lesson-30": "Python 日志分析 项目 教程",
    "lesson-31": "Python 任务管理系统 项目 教程",
}
out = {}
with sync_playwright() as p:
    b = p.chromium.launch(channel="msedge", headless=True)
    page = b.new_page(viewport={"width": 1280, "height": 900})
    for lid, kw in QUERIES.items():
        page.goto("https://search.bilibili.com/all?keyword=" + quote(kw), wait_until="domcontentloaded", timeout=60000)
        page.wait_for_timeout(2500)
        cards = page.eval_on_selector_all(
            ".bili-video-card",
            """els => els.slice(0,10).map(c => {
              const links=[...c.querySelectorAll('a[href*="/video/BV"]')];
              const t=links.map(a=>a.innerText.trim()).find(x=>x.length>4 && !x.includes('\\n'));
              return {title:t||'', href:(links[0]||{}).href||''};
            }).filter(x=>x.title && x.href)""",
        )
        out[lid] = cards
        print(lid, len(cards))
    b.close()
Path(r"C:\Dev\python-academy\qa\video_extra.json").write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
lines=[]
for lid, cards in out.items():
    lines.append(lid)
    for c in cards:
        lines.append(f'  {c["title"]} | {c["href"]}')
Path(r"C:\Dev\python-academy\qa\video_extra_review.txt").write_text("\n".join(lines), encoding="utf-8")
print("done")
