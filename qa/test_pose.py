# -*- coding: utf-8 -*-
from playwright.sync_api import sync_playwright

errors = []
with sync_playwright() as p:
    b = p.chromium.launch(channel="msedge", headless=True)
    page = b.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
    page.on("console", lambda m: errors.append(f"console:{m.type}:{m.text}") if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(f"pageerror:{e}"))
    page.goto("http://127.0.0.1:3000", wait_until="networkidle")
    page.wait_for_timeout(1000)
    btn = page.locator(".hero-pose")
    img = page.locator(".hero-pose-img")
    print("BEFORE", img.get_attribute("src"), "|", btn.get_attribute("aria-label"), "|", page.locator(".hero-pose-hint").inner_text())
    btn.click()
    page.wait_for_timeout(700)
    print("AFTER1", img.get_attribute("src"), "|", btn.get_attribute("aria-label"), "|", page.locator(".hero-pose-hint").inner_text(), "| natural", img.evaluate("e => e.naturalWidth"))
    page.screenshot(path=r"C:\Dev\python-academy\qa\home-pose-stand.png")
    btn.click()
    page.wait_for_timeout(700)
    print("AFTER2", img.get_attribute("src"), "|", btn.get_attribute("aria-label"))
    print("ERRORS", errors)
    b.close()
