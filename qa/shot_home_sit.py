# -*- coding: utf-8 -*-
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch(channel="msedge", headless=True)
    page = b.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
    page.goto("http://127.0.0.1:3000", wait_until="networkidle")
    page.wait_for_timeout(1200)
    page.screenshot(path=r"C:\Dev\python-academy\qa\home-sit.png")
    img = page.locator("img[src*='hero-sit']").first
    print("IMG", img.get_attribute("src"), img.evaluate("e => e.naturalWidth"))
    b.close()
