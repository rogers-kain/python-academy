# -*- coding: utf-8 -*-
import sys

sys.stdout.reconfigure(encoding="utf-8")

from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch(channel="msedge", headless=True)
    page = b.new_context(viewport={"width": 1280, "height": 900}).new_page()
    page.goto("http://127.0.0.1:3000/", wait_until="networkidle")
    page.locator("button[aria-label='AI 设置']").first.click()
    page.wait_for_timeout(300)
    page.locator("input").first.fill("sk-test-local")
    page.locator("button:has-text('保存设置')").click()
    page.wait_for_timeout(400)
    stored = page.evaluate("localStorage.getItem('py-academy-ai-key')")
    modal = page.locator(".modal-card").count()
    page.goto("http://127.0.0.1:3000/ai-lab", wait_until="networkidle")
    page.wait_for_timeout(800)
    prompt = page.locator("text=先配置").count()
    print({"stored": stored, "modal_after_save": modal, "prompt_after_save": prompt})
    page.evaluate("localStorage.removeItem('py-academy-ai-key')")
    b.close()
