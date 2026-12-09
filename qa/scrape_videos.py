# -*- coding: utf-8 -*-
import json
import sys
from pathlib import Path
from urllib.parse import quote
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8")
OUT = Path(r"C:\Dev\python-academy\qa\video_map.json")

LESSONS = [
    ("lesson-01", "hello-python", "Python print 入门"),
    ("lesson-02", "variables-and-input", "Python 变量 input 输入"),
    ("lesson-03", "numbers", "Python 数字 运算"),
    ("lesson-04", "strings", "Python 字符串"),
    ("lesson-05", "if-else", "Python if else 判断"),
    ("lesson-06", "while-loop", "Python while 循环"),
    ("lesson-07", "for-range", "Python for range 循环"),
    ("lesson-08", "lists", "Python 列表"),
    ("lesson-09", "dicts", "Python 字典"),
    ("lesson-10", "functions", "Python 函数"),
    ("lesson-11", "mini-projects", "Python 入门 小项目 练习"),
    ("lesson-12", "next-steps", "Python 学习路线"),
    ("lesson-13", "strings-advanced", "Python f-string 格式化"),
    ("lesson-14", "tuples-sets-comprehensions", "Python 元组 集合 推导式"),
    ("lesson-15", "functions-advanced", "Python 函数进阶 lambda 排序"),
    ("lesson-16", "classes-objects", "Python 类与对象"),
    ("lesson-17", "files-json-csv", "Python 文件 JSON CSV"),
    ("lesson-18", "exceptions-advanced", "Python 异常处理"),
    ("lesson-19", "iterators-generators", "Python 迭代器 生成器"),
    ("lesson-20", "closures-decorators", "Python 闭包 装饰器"),
    ("lesson-21", "standard-library", "Python 标准库"),
    ("lesson-22", "regular-expressions", "Python 正则表达式"),
    ("lesson-23", "oop-advanced", "Python 继承 多态 魔术方法"),
    ("lesson-24", "data-structures-algorithms", "Python 数据结构 算法"),
    ("lesson-25", "testing-debugging", "Python 单元测试 调试"),
    ("lesson-26", "typing-engineering", "Python 类型注解"),
    ("lesson-27", "async-concurrency", "Python 异步 async await"),
    ("lesson-28", "capstone-grade-report", "Python 综合项目 成绩分析"),
    ("lesson-29", "project-sales-report", "Python 数据分析 CSV 项目"),
    ("lesson-30", "project-log-analyzer", "Python 日志分析 项目"),
    ("lesson-31", "project-task-manager", "Python 任务管理器 项目"),
    ("lesson-32", "project-text-adventure", "Python 文字冒险游戏"),
    ("lesson-33", "project-web-api", "Python Web API FastAPI"),
]

BAD = ("全集", "全套", "合集", "748", "2025最新", "2026最新", "广告", "直播回放")
rows = []
with sync_playwright() as p:
    b = p.chromium.launch(channel="msedge", headless=True)
    page = b.new_page(viewport={"width": 1280, "height": 900})
    for lid, slug, kw in LESSONS:
        url = "https://search.bilibili.com/all?keyword=" + quote(kw)
        page.goto(url, wait_until="domcontentloaded", timeout=60000)
        page.wait_for_timeout(2200)
        items = page.eval_on_selector_all(
            "a[href*='/video/BV']",
            "els => els.map(e => ({href:e.href.split('?')[0], title:e.innerText.trim().replace(/\\s+/g,' ')})).filter(x=>x.title.length>4)",
        )
        seen = set()
        clean = []
        for it in items:
            if it["href"] in seen:
                continue
            seen.add(it["href"])
            if any(bad in it["title"] for bad in BAD):
                continue
            clean.append(it)
        pick = clean[0] if clean else (items[0] if items else None)
        rows.append({"id": lid, "slug": slug, "keyword": kw, "video": pick, "candidates": (clean or items)[:4]})
        print(lid, "OK" if pick else "NONE", pick["href"] if pick else "")
    b.close()
OUT.write_text(json.dumps(rows, ensure_ascii=False, indent=2), encoding="utf-8")
print("wrote", OUT, "count", len(rows), "missing", sum(1 for r in rows if not r["video"]))
