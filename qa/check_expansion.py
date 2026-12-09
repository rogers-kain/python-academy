# -*- coding: utf-8 -*-
import sys
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8")

with sync_playwright() as p:
    b = p.chromium.launch(channel="msedge", headless=True)
    page = b.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
    errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))
    page.goto("http://127.0.0.1:3000", wait_until="networkidle")
    page.wait_for_timeout(1000)
    body = page.inner_text("body")
    print("HOME_HAS_16", "16 节动漫风微课" in body, "| HAS_59", "59" in body)
    print("PHASES", page.locator(".anime-card").count())
    page.screenshot(path=r"C:\Dev\python-academy\qa\home-expanded.png")

    for slug in ["strings-advanced", "tuples-sets-comprehensions", "functions-advanced", "classes-objects"]:
        page.goto(f"http://127.0.0.1:3000/learn/{slug}", wait_until="networkidle")
        page.wait_for_timeout(700)
        print(slug, page.locator("h1").inner_text(), "| exercises", page.locator(".exercise-card").count())
        if slug == "strings-advanced":
            page.screenshot(path=r"C:\Dev\python-academy\qa\lesson13.png")
    print("PAGEERRORS", errs)
    b.close()
