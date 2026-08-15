#!/usr/bin/env python3
"""
Visual audit of https://tedximtparis.com
Session: 20260815-123656-tedximtparis-audit
"""
import os
from playwright.sync_api import sync_playwright

SCREENSHOTS_DIR = "/home/csfeir/Documents/TEDX/TEDXXEULIST/screenshots"
CHROMIUM_PATH = "/home/csfeir/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome"
URL = "https://tedximtparis.com"

os.makedirs(SCREENSHOTS_DIR, exist_ok=True)

def save(page, filename, label):
    path = os.path.join(SCREENSHOTS_DIR, filename)
    page.screenshot(path=path, clip={"x": 0, "y": 0, "width": 1440, "height": 900})
    print(f"[ok] {label} -> {path}")
    return path

with sync_playwright() as p:
    browser = p.chromium.launch(
        headless=True,
        executable_path=CHROMIUM_PATH,
    )
    context = browser.new_context(viewport={"width": 1440, "height": 900})
    page = context.new_page()

    # Step 1 — navigate
    print(f"[step] navigate to {URL}")
    page.goto(URL, wait_until="networkidle", timeout=30000)

    # Step 2 — wait 3s for JS / fonts / images
    print("[step] wait 3s for page to fully load")
    page.wait_for_timeout(3000)

    # Step 3 — above the fold
    save(page, "01-above-fold.png", "01 above-the-fold")

    # Step 4 — scroll ~800px → partners
    print("[step] scroll 800px (partners)")
    page.evaluate("window.scrollBy(0, 800)")
    page.wait_for_timeout(1000)
    save(page, "02-partners.png", "02 partners")

    # Step 5 — scroll another ~800px → newsletter
    print("[step] scroll 800px (newsletter)")
    page.evaluate("window.scrollBy(0, 800)")
    page.wait_for_timeout(1000)
    save(page, "03-newsletter.png", "03 newsletter")

    # Step 6 — scroll another ~800px → testimonials
    print("[step] scroll 800px (testimonials/experience)")
    page.evaluate("window.scrollBy(0, 800)")
    page.wait_for_timeout(1000)
    save(page, "04-testimonials.png", "04 testimonials")

    # Step 7 — scroll to very bottom → footer
    print("[step] scroll to bottom (footer)")
    page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
    page.wait_for_timeout(1000)
    save(page, "05-footer.png", "05 footer")

    # Extra: full page height for reference
    height = page.evaluate("document.body.scrollHeight")
    print(f"[info] total page height: {height}px")

    context.close()
    browser.close()

print("[done] all screenshots captured")
