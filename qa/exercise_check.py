# -*- coding: utf-8 -*-
import sys
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8")
OUT = r"C:\Dev\python-academy\qa"

with sync_playwright() as pw:
    b = pw.chromium.launch(channel="msedge", headless=True)
    page = b.new_context(viewport={"width": 1440, "height": 1000}).new_page()
    page.goto("http://127.0.0.1:3000/learn/hello-python", wait_until="networkidle")
    page.wait_for_timeout(800)
    page.locator("button:has-text('运行代码')").first.click()
    page.wait_for_function(
        "() => { const t=document.querySelector('.terminal'); return t && t.innerText.includes('没有输出') || (t && t.innerText.includes('测试没通过')); }",
        timeout=90000,
    )
    page.wait_for_timeout(500)
    print("TERMINAL:", page.locator(".terminal").first.inner_text())
    print("TESTBOX:", page.locator(".exercise-card").first.inner_text()[-400:])
    page.locator(".exercise-card").first.screenshot(path=OUT + r"\exercise1-fixed.png")

    explain = page.evaluate(
        """fetch('/api/ai/explain', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({code:'print(1)', error:'Traceback (most recent call last):\\n  File "<你的代码>", line 1\\nNameError: name \\'x\\' is not defined', lessonTitle:'第 1 课', exerciseTitle:'练习 1'})}).then(async r => ({status:r.status, body: await r.json().catch(()=>({}))}))"""
    )
    print("EXPLAIN:", explain)
    b.close()
