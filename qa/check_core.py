# -*- coding: utf-8 -*-
import sys
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8")

with sync_playwright() as p:
    b = p.chromium.launch(channel="msedge", headless=True)
    page = b.new_page(viewport={"width": 1440, "height": 1000})
    errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))
    page.goto("http://127.0.0.1:3000", wait_until="networkidle")
    page.wait_for_timeout(800)
    body = page.inner_text("body")
    print("HOME_22", "22 节动漫风微课" in body, "| HOME_77", "77" in body)
    page.screenshot(path=r"C:\Dev\python-academy\qa\home-core.png")

    for slug in ["files-json-csv", "exceptions-advanced", "iterators-generators", "closures-decorators", "standard-library", "regular-expressions"]:
        page.goto(f"http://127.0.0.1:3000/learn/{slug}", wait_until="networkidle")
        page.wait_for_timeout(500)
        print(slug, "|", page.locator("h1").inner_text(), "| exercises", page.locator(".exercise-card").count())
        if slug == "files-json-csv":
            page.screenshot(path=r"C:\Dev\python-academy\qa\lesson17.png")
    print("PAGEERRORS", errs)
    b.close()
