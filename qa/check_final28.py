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
    page.wait_for_timeout(800)
    body = page.inner_text("body")
    print("HOME_28", "28 节动漫风微课" in body, "| HOME_95", "95" in body, "| SIX", "六个阶段" in body)
    page.screenshot(path=r"C:\Dev\python-academy\qa\home-final28.png")

    for slug in ["oop-advanced", "data-structures-algorithms", "testing-debugging", "typing-engineering", "async-concurrency", "capstone-grade-report"]:
        page.goto(f"{BASE}/learn/{slug}", wait_until="networkidle")
        page.wait_for_timeout(400)
        print(slug, "|", page.locator("h1").inner_text().replace("\n", " "), "| exercises", page.locator(".exercise-card").count())
        if slug == "oop-advanced":
            page.screenshot(path=r"C:\Dev\python-academy\qa\lesson23.png")
        if slug == "async-concurrency":
            page.screenshot(path=r"C:\Dev\python-academy\qa\lesson27.png")
    print("PAGEERRORS", errs)
    b.close()
