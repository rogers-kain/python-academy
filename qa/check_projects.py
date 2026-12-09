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
    page.wait_for_timeout(700)
    body = page.inner_text("body")
    print("HOME_33", "33 节动漫风微课" in body, "| HOME_110", "110" in body, "| SEVEN", "七个阶段" in body)
    page.screenshot(path=r"C:\Dev\python-academy\qa\home-projects.png")

    for slug in ["project-sales-report", "project-log-analyzer", "project-task-manager", "project-text-adventure", "project-web-api"]:
        page.goto(f"{BASE}/learn/{slug}", wait_until="networkidle")
        page.wait_for_timeout(350)
        print(slug, "|", page.locator("h1").inner_text().replace("\n", " "), "| exercises", page.locator(".exercise-card").count())
        if slug == "project-sales-report":
            page.screenshot(path=r"C:\Dev\python-academy\qa\lesson29.png")
        if slug == "project-text-adventure":
            page.screenshot(path=r"C:\Dev\python-academy\qa\lesson32.png")
    print("PAGEERRORS", errs)
    b.close()
