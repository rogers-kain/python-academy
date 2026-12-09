# -*- coding: utf-8 -*-
import json
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8")
OUT = Path(r"C:\Dev\python-academy\qa")
BASE = "http://127.0.0.1:3000"

PAGES = [
    ("/", "mobile-home.png"),
    ("/learn/hello-python", "mobile-lesson.png"),
    ("/playground", "mobile-playground.png"),
    ("/ai-lab", "mobile-ai-lab.png"),
]

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge", headless=True)
    page = browser.new_context(viewport={"width": 390, "height": 844}).new_page()
    report = {"pages": [], "overflow": [], "ai": {}}

    for path, name in PAGES:
        page.goto(BASE + path, wait_until="networkidle")
        page.wait_for_timeout(700)
        info = page.evaluate(
            """() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          title: document.title,
          h1: (document.querySelector('h1') || {}).innerText || ''
        })"""
        )
        page.screenshot(path=str(OUT / name), full_page=False)
        report["pages"].append({"path": path, "name": name, **info})
        if info["scrollWidth"] > info["clientWidth"] + 1:
            report["overflow"].append({"path": path, **info})

    page.goto(BASE + "/ai-lab", wait_until="networkidle")
    page.wait_for_timeout(800)
    report["ai"]["lab_text"] = page.locator("main").inner_text()[:500]
    report["ai"]["ask_visible"] = page.locator("text=先配置").count()
    report["ai"]["status"] = page.evaluate("fetch('/api/ai/status').then(r=>r.json())")
    report["ai"]["explain_status"] = page.evaluate(
        """fetch('/api/ai/explain', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({code:'print(1)', error:'', lessonTitle:'x', exerciseTitle:'y'})}).then(async r => ({status:r.status, body: await r.json().catch(()=>({}))}))"""
    )
    report["ai"]["exercise_status"] = page.evaluate(
        """fetch('/api/ai/exercise', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({topic:'循环', level:'入门', type:'编程小题', count:1})}).then(async r => ({status:r.status, body: await r.json().catch(()=>({}))}))"""
    )

    browser.close()

(OUT / "mobile-report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps(report, ensure_ascii=True, indent=2))
