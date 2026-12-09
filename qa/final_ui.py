# -*- coding: utf-8 -*-
import sys
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8")
BASE = "http://127.0.0.1:3000"

with sync_playwright() as p:
    b = p.chromium.launch(channel="msedge", headless=True)
    page = b.new_page(viewport={"width": 1440, "height": 1000})
    errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))
    page.goto(BASE, wait_until="networkidle")
    page.wait_for_timeout(600)
    print("PHASE_CARDS", page.locator(".phase-card").count())
    cards = page.locator("section").filter(has_text="六个阶段")
    if cards.count():
        cards.first.scroll_into_view_if_needed()
        page.wait_for_timeout(300)
        page.screenshot(path=r"C:\Dev\python-academy\qa\home-phases28.png")

    for slug, idx in [("oop-advanced", 0), ("async-concurrency", 0)]:
        page.goto(f"{BASE}/learn/{slug}", wait_until="networkidle")
        page.wait_for_timeout(500)
        page.locator("button:has-text('运行代码')").nth(idx).click()
        try:
            page.wait_for_function(
                "() => { const t = document.querySelector('.terminal'); return t && t.innerText.trim().length > 1; }",
                timeout=90000,
            )
        except Exception as e:
            print("WAIT", slug, e)
        page.wait_for_timeout(1500)
        print(slug, "TERMINAL", page.locator(".terminal").first.inner_text()[:120].replace("\n", " | "))
        print(slug, "CARD", page.locator(".exercise-card").first.inner_text()[:220].replace("\n", " | "))
        page.screenshot(path=rf"C:\Dev\python-academy\qa\run-{slug}.png")
    print("PAGEERRORS", errs)
    b.close()
