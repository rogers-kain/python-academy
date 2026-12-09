# -*- coding: utf-8 -*-
"""本地页面验收：首页 / 课程页 / 游乐场 / AI 设置 / 移动端。"""
import json
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

from playwright.sync_api import sync_playwright

OUT = Path(r"C:\Dev\python-academy\qa")
OUT.mkdir(exist_ok=True)
BASE = "http://127.0.0.1:3000"

report = {"console": [], "pageerrors": [], "checks": {}, "shots": []}


def shot(page, name, full=False):
    p = OUT / name
    page.screenshot(path=str(p), full_page=full)
    report["shots"].append(str(p))


with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge", headless=True)
    ctx = browser.new_context(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
    page = ctx.new_page()
    page.on("console", lambda m: report["console"].append(f"{m.type}: {m.text}") if m.type == "error" else None)
    page.on("pageerror", lambda e: report["pageerrors"].append(str(e)))

    # 首页
    page.goto(BASE + "/", wait_until="networkidle")
    page.wait_for_timeout(1000)
    shot(page, "home.png", full=True)
    shot(page, "home-viewport.png")
    report["checks"]["home_title"] = page.title()
    report["checks"]["home_h1"] = page.locator("h1").first.inner_text()
    report["checks"]["images"] = page.evaluate(
        "Array.from(document.images).map(i=>({name:i.src.split('/').pop(),w:i.naturalWidth,h:i.naturalHeight}))"
    )
    report["checks"]["home_overflow"] = page.evaluate(
        "({scroll:document.documentElement.scrollWidth, client:document.documentElement.clientWidth})"
    )
    report["checks"]["lesson_cards"] = page.locator(".lesson-card").count()

    # 课程页
    page.goto(BASE + "/learn/hello-python", wait_until="networkidle")
    page.wait_for_timeout(1500)
    shot(page, "lesson.png", full=True)
    shot(page, "lesson-viewport.png")
    report["checks"]["lesson_h1"] = page.locator("h1").first.inner_text()
    report["checks"]["editor_loaded"] = page.locator(".cm-editor").count()
    report["checks"]["exercises"] = page.locator(".exercise-card").count()
    page.locator("button:has-text('运行代码')").first.click()
    try:
        page.wait_for_function(
            "() => (document.querySelector('.terminal')?.innerText || '').includes('没有输出')",
            timeout=90000,
        )
        report["checks"]["lesson_empty_hint"] = True
    except Exception as e:
        report["checks"]["lesson_empty_hint"] = f"wait: {e}"
    page.wait_for_timeout(500)
    shot(page, "lesson-run.png", full=True)
    report["checks"]["lesson_terminal"] = page.locator(".terminal").first.inner_text()[:500]
    report["checks"]["lesson_test_text"] = page.locator(".exercise-card").first.inner_text()[-320:]

    # 游乐场
    page.goto(BASE + "/playground", wait_until="networkidle")
    page.wait_for_timeout(600)
    shot(page, "playground.png", full=True)
    page.locator("button:has-text('运行代码')").first.click()
    try:
        page.wait_for_function(
            "() => (document.querySelector('.terminal')?.innerText || '').includes('第 1 次')",
            timeout=90000,
        )
        report["checks"]["playground_ran"] = True
    except Exception as e:
        report["checks"]["playground_ran"] = False
        report["checks"]["playground_error"] = str(e)
    page.wait_for_timeout(500)
    shot(page, "playground-run.png", full=True)
    report["checks"]["playground_terminal"] = page.locator(".terminal").first.inner_text()[:500]

    # AI 设置弹窗
    page.locator("button[aria-label='AI 设置']").first.click()
    page.wait_for_timeout(500)
    shot(page, "ai-settings.png")
    report["checks"]["ai_modal"] = page.locator(".modal-card").count()
    page.keyboard.press("Escape")

    # 移动端
    for path, name in [
        ("/", "home-mobile.png"),
        ("/learn/hello-python", "mobile-lesson.png"),
        ("/playground", "mobile-playground.png"),
        ("/ai-lab", "mobile-ai-lab.png"),
    ]:
        mobile = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1)
        mp = mobile.new_page()
        mp.on("pageerror", lambda e: report["pageerrors"].append(f"mobile: {e}"))
        mp.goto(BASE + path, wait_until="networkidle")
        mp.wait_for_timeout(800)
        mp.screenshot(path=str(OUT / name), full_page=False)
        report["shots"].append(str(OUT / name))
        info = mp.evaluate(
            "({scroll:document.documentElement.scrollWidth, client:document.documentElement.clientWidth})"
        )
        report["checks"][f"mobile{path}"] = info
        mobile.close()

    browser.close()

report["checks"]["console_errors"] = report["console"]
Path(OUT / "report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps(report, ensure_ascii=True, indent=2))
