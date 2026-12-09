# -*- coding: utf-8 -*-
import json
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

from playwright.sync_api import sync_playwright

OUT = Path(r"C:\Dev\python-academy\qa")
BASE = "http://127.0.0.1:3000"

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge", headless=True)
    page = browser.new_context(viewport={"width": 1440, "height": 1000}).new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))

    page.goto(BASE + "/", wait_until="networkidle")
    hrefs = sorted(set(page.eval_on_selector_all("a[href^='/learn/']", "els => els.map(e => e.getAttribute('href'))")))
    lessons = [h for h in hrefs if h.count("/") == 2]
    result = {"lesson_links": len(lessons), "pages": []}
    for href in lessons:
        resp = page.goto(BASE + href, wait_until="networkidle")
        page.wait_for_timeout(250)
        result["pages"].append(
            {
                "href": href,
                "status": resp.status if resp else None,
                "h1": page.locator("h1").first.inner_text().replace("\n", " "),
                "exercises": page.locator(".exercise-card").count(),
                "has_video_link": page.locator("text=配套视频").count() > 0,
            }
        )

    page.goto(BASE + "/playground", wait_until="networkidle")
    result["playground"] = page.title()
    page.goto(BASE + "/ai-lab", wait_until="networkidle")
    result["ai_lab"] = page.title()
    result["pageerrors"] = errors
    result["ok"] = (
        len(lessons) == 12
        and all(p["status"] == 200 and p["exercises"] >= 3 for p in result["pages"])
        and all(p["has_video_link"] for p in result["pages"])
        and not errors
    )

    (OUT / "final-smoke.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(result, ensure_ascii=True, indent=2))
    browser.close()
