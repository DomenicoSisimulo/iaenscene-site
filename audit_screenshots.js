const { chromium } = require('playwright');
const path = require('path');

const OUTPUT_DIR = '/home/csfeir/Documents/TEDX/TEDXXEULIST/audit';
const URL = 'https://tedximtparis.com';

async function takeAuditScreenshots() {
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1
  });

  const page = await context.newPage();

  console.log('Navigating to', URL);
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 });

  // Wait a bit for any animations
  await page.waitForTimeout(2000);

  // Get total page height
  const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  console.log('Total page height:', pageHeight);

  // Screenshot 1: Hero (top)
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'tedx_audit_01_hero.png'), fullPage: false });
  console.log('Screenshot 1: Hero captured');

  // Screenshot 2: Scroll 800px
  await page.evaluate(() => window.scrollTo(0, 800));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'tedx_audit_02_scroll800.png'), fullPage: false });
  console.log('Screenshot 2: Scroll 800px captured');

  // Screenshot 3: Scroll 1600px
  await page.evaluate(() => window.scrollTo(0, 1600));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'tedx_audit_03_scroll1600.png'), fullPage: false });
  console.log('Screenshot 3: Scroll 1600px captured');

  // Screenshot 4: Scroll 2400px
  await page.evaluate(() => window.scrollTo(0, 2400));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'tedx_audit_04_scroll2400.png'), fullPage: false });
  console.log('Screenshot 4: Scroll 2400px captured');

  // Screenshot 5: Scroll 3200px
  await page.evaluate(() => window.scrollTo(0, 3200));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'tedx_audit_05_scroll3200.png'), fullPage: false });
  console.log('Screenshot 5: Scroll 3200px captured');

  // Screenshot 6: Scroll 4000px
  await page.evaluate(() => window.scrollTo(0, 4000));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'tedx_audit_06_scroll4000.png'), fullPage: false });
  console.log('Screenshot 6: Scroll 4000px captured');

  // Screenshot 7: Scroll 4800px
  await page.evaluate(() => window.scrollTo(0, 4800));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'tedx_audit_07_scroll4800.png'), fullPage: false });
  console.log('Screenshot 7: Scroll 4800px captured');

  // Screenshot 8: Bottom of page
  await page.evaluate((h) => window.scrollTo(0, h), pageHeight);
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'tedx_audit_08_bottom.png'), fullPage: false });
  console.log('Screenshot 8: Bottom captured');

  // Also capture full page composite
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'tedx_audit_00_fullpage.png'), fullPage: true });
  console.log('Full page screenshot captured');

  // Gather DOM info for the report
  const domInfo = await page.evaluate(() => {
    const sections = [];
    // Get all major sections
    document.querySelectorAll('section, header, footer, nav, [class*="section"], [class*="hero"], [class*="partner"], [class*="sponsor"], [class*="newsletter"], [class*="experience"], [class*="speaker"]').forEach(el => {
      const rect = el.getBoundingClientRect();
      const style = window.getComputedStyle(el);
      const tag = el.tagName.toLowerCase();
      const className = el.className ? el.className.toString().substring(0, 100) : '';
      const bgColor = style.backgroundColor;
      const color = style.color;
      const text = el.innerText ? el.innerText.substring(0, 200) : '';
      sections.push({ tag, className, bgColor, color, text, top: rect.top + window.scrollY, height: rect.height });
    });
    return sections;
  });

  console.log('\n--- DOM SECTION INFO ---');
  domInfo.forEach(s => {
    if (s.height > 50) {
      console.log(`[${s.tag}] class="${s.className.substring(0,60)}" bg="${s.bgColor}" color="${s.color}" top=${Math.round(s.top)} h=${Math.round(s.height)}`);
      if (s.text) console.log(`  text: ${s.text.substring(0,100).replace(/\n/g,' ')}`);
    }
  });

  // Also get the nav/header info
  const navInfo = await page.evaluate(() => {
    const nav = document.querySelector('nav, header');
    if (!nav) return null;
    const style = window.getComputedStyle(nav);
    return {
      tag: nav.tagName,
      className: nav.className,
      bgColor: style.backgroundColor,
      color: style.color,
      innerHTML: nav.innerText.substring(0, 300)
    };
  });
  console.log('\n--- NAV INFO ---');
  console.log(JSON.stringify(navInfo, null, 2));

  // Get body background color
  const bodyBg = await page.evaluate(() => {
    return window.getComputedStyle(document.body).backgroundColor;
  });
  console.log('\n--- BODY BG ---', bodyBg);

  await browser.close();
  console.log('\nDone. All screenshots saved to', OUTPUT_DIR);
}

takeAuditScreenshots().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
