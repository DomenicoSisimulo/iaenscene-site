import asyncio
import json
from playwright.async_api import async_playwright

OUTPUT_DIR = "/home/csfeir/Documents/TEDX/TEDXXEULIST/audit"
URL = "https://tedximtparis.com"

async def take_audit_screenshots():
    async with async_playwright() as p:
        # Use the installed chromium browser (snap) since playwright's bundled shell version doesn't match
        import os
        chromium_path = None
        for candidate in [
            "/home/csfeir/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome",
            "/snap/bin/chromium",
            "/usr/bin/chromium-browser",
        ]:
            if os.path.exists(candidate):
                chromium_path = candidate
                break

        browser = await p.chromium.launch(
            headless=True,
            executable_path=chromium_path,
            args=["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"]
        )
        context = await browser.new_context(
            viewport={"width": 1440, "height": 900},
            device_scale_factor=1
        )
        page = await context.new_page()

        print(f"Navigating to {URL}")
        await page.goto(URL, wait_until="networkidle", timeout=30000)
        await page.wait_for_timeout(2000)

        # Get total page height
        page_height = await page.evaluate("document.documentElement.scrollHeight")
        print(f"Total page height: {page_height}px")

        # Screenshot 1: Hero (top of page)
        await page.evaluate("window.scrollTo(0, 0)")
        await page.wait_for_timeout(600)
        await page.screenshot(path=f"{OUTPUT_DIR}/tedx_audit_01_hero.png", full_page=False)
        print("Screenshot 1: tedx_audit_01_hero.png captured (scroll=0)")

        # Screenshot 2: Scroll 800px
        await page.evaluate("window.scrollTo(0, 800)")
        await page.wait_for_timeout(600)
        await page.screenshot(path=f"{OUTPUT_DIR}/tedx_audit_02_scroll800.png", full_page=False)
        print("Screenshot 2: tedx_audit_02_scroll800.png captured (scroll=800)")

        # Screenshot 3: Scroll 1600px
        await page.evaluate("window.scrollTo(0, 1600)")
        await page.wait_for_timeout(600)
        await page.screenshot(path=f"{OUTPUT_DIR}/tedx_audit_03_scroll1600.png", full_page=False)
        print("Screenshot 3: tedx_audit_03_scroll1600.png captured (scroll=1600)")

        # Screenshot 4: Scroll 2400px
        await page.evaluate("window.scrollTo(0, 2400)")
        await page.wait_for_timeout(600)
        await page.screenshot(path=f"{OUTPUT_DIR}/tedx_audit_04_scroll2400.png", full_page=False)
        print("Screenshot 4: tedx_audit_04_scroll2400.png captured (scroll=2400)")

        # Screenshot 5: Scroll 3200px
        await page.evaluate("window.scrollTo(0, 3200)")
        await page.wait_for_timeout(600)
        await page.screenshot(path=f"{OUTPUT_DIR}/tedx_audit_05_scroll3200.png", full_page=False)
        print("Screenshot 5: tedx_audit_05_scroll3200.png captured (scroll=3200)")

        # Screenshot 6: Scroll 4000px
        await page.evaluate("window.scrollTo(0, 4000)")
        await page.wait_for_timeout(600)
        await page.screenshot(path=f"{OUTPUT_DIR}/tedx_audit_06_scroll4000.png", full_page=False)
        print("Screenshot 6: tedx_audit_06_scroll4000.png captured (scroll=4000)")

        # Screenshot 7: Scroll 4800px
        await page.evaluate("window.scrollTo(0, 4800)")
        await page.wait_for_timeout(600)
        await page.screenshot(path=f"{OUTPUT_DIR}/tedx_audit_07_scroll4800.png", full_page=False)
        print("Screenshot 7: tedx_audit_07_scroll4800.png captured (scroll=4800)")

        # Screenshot 8: Bottom of page
        await page.evaluate(f"window.scrollTo(0, {page_height})")
        await page.wait_for_timeout(600)
        await page.screenshot(path=f"{OUTPUT_DIR}/tedx_audit_08_bottom.png", full_page=False)
        print("Screenshot 8: tedx_audit_08_bottom.png captured (bottom)")

        # Full page composite
        await page.evaluate("window.scrollTo(0, 0)")
        await page.wait_for_timeout(600)
        await page.screenshot(path=f"{OUTPUT_DIR}/tedx_audit_00_fullpage.png", full_page=True)
        print("Full page: tedx_audit_00_fullpage.png captured")

        # --- DOM INTROSPECTION ---
        dom_info = await page.evaluate("""
        () => {
            const results = [];
            const selectors = [
                'header', 'nav', 'footer',
                'section', 'main',
                '[class*="hero"]', '[class*="Hero"]',
                '[class*="partner"]', '[class*="Partner"]',
                '[class*="sponsor"]', '[class*="Sponsor"]',
                '[class*="newsletter"]', '[class*="Newsletter"]',
                '[class*="experience"]', '[class*="Experience"]',
                '[class*="speaker"]', '[class*="Speaker"]',
                '[class*="schedule"]', '[class*="Schedule"]',
                '[class*="cta"]', '[class*="CTA"]'
            ];
            const seen = new Set();
            selectors.forEach(sel => {
                document.querySelectorAll(sel).forEach(el => {
                    if (seen.has(el)) return;
                    seen.add(el);
                    const rect = el.getBoundingClientRect();
                    const style = window.getComputedStyle(el);
                    const scrollTop = window.scrollY;
                    const absTop = rect.top + scrollTop;
                    if (rect.height < 30) return;
                    results.push({
                        tag: el.tagName.toLowerCase(),
                        className: (el.className || '').toString().substring(0, 120),
                        id: el.id || '',
                        bgColor: style.backgroundColor,
                        color: style.color,
                        fontSize: style.fontSize,
                        fontFamily: style.fontFamily.substring(0, 60),
                        top: Math.round(absTop),
                        height: Math.round(rect.height),
                        text: (el.innerText || '').substring(0, 200).replace(/\\n/g, ' ')
                    });
                });
            });
            results.sort((a, b) => a.top - b.top);
            return results;
        }
        """)

        print("\n=== DOM SECTION INFO ===")
        for s in dom_info:
            print(f"[{s['tag']}#{s.get('id','')}] .{s['className'][:60]}")
            print(f"  bg={s['bgColor']} color={s['color']} font={s['fontSize']} top={s['top']} h={s['height']}")
            if s['text']:
                print(f"  text: {s['text'][:120]}")

        # Get all button colors
        button_info = await page.evaluate("""
        () => {
            const buttons = [];
            document.querySelectorAll('button, a[class*="btn"], a[class*="cta"], a[class*="button"]').forEach(el => {
                const style = window.getComputedStyle(el);
                buttons.push({
                    tag: el.tagName.toLowerCase(),
                    className: (el.className || '').toString().substring(0, 80),
                    text: (el.innerText || '').substring(0, 50),
                    bgColor: style.backgroundColor,
                    color: style.color,
                    borderColor: style.borderColor,
                    fontSize: style.fontSize,
                    fontWeight: style.fontWeight
                });
            });
            return buttons;
        }
        """)

        print("\n=== BUTTON / CTA INFO ===")
        for b in button_info:
            if b['text'].strip():
                print(f"[{b['tag']}] \"{b['text']}\" bg={b['bgColor']} color={b['color']} border={b['borderColor']} font={b['fontSize']}/{b['fontWeight']}")

        # Body background
        body_info = await page.evaluate("""
        () => {
            const style = window.getComputedStyle(document.body);
            return {
                bg: style.backgroundColor,
                color: style.color,
                fontFamily: style.fontFamily
            };
        }
        """)
        print(f"\n=== BODY ===")
        print(f"bg={body_info['bg']} color={body_info['color']} font={body_info['fontFamily']}")

        # Meta info
        title = await page.title()
        print(f"\n=== PAGE TITLE ===\n{title}")

        await browser.close()
        print(f"\nDone. All screenshots saved to {OUTPUT_DIR}/")

asyncio.run(take_audit_screenshots())
