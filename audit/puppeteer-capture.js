const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const OUT = '/home/csfeir/Documents/TEDX/TEDXXEULIST/audit/screenshots';

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  console.log('Navigating to tedxmontmartre.com...');
  await page.goto('https://www.tedxmontmartre.com/', {
    waitUntil: 'networkidle2',
    timeout: 30000
  });

  // Wait for fonts and video poster
  await new Promise(r => setTimeout(r, 2000));

  // Get full page height
  const pageHeight = await page.evaluate(() => document.body.scrollHeight);
  console.log('Page height:', pageHeight);

  // Screenshot 1: Top (0px) — Navbar + Hero
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: path.join(OUT, '01-top-navbar-hero.png'), clip: { x: 0, y: 0, width: 1440, height: 900 } });
  console.log('Screenshot 1: top done');

  // Screenshot 2: 25% scroll
  const s25 = Math.floor(pageHeight * 0.25);
  await page.evaluate((y) => window.scrollTo(0, y), s25);
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: path.join(OUT, '02-scroll-25pct.png'), clip: { x: 0, y: s25, width: 1440, height: 900 } });
  console.log('Screenshot 2: 25% done at y=', s25);

  // Screenshot 3: 50% scroll
  const s50 = Math.floor(pageHeight * 0.5);
  await page.evaluate((y) => window.scrollTo(0, y), s50);
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: path.join(OUT, '03-scroll-50pct.png'), clip: { x: 0, y: s50, width: 1440, height: 900 } });
  console.log('Screenshot 3: 50% done at y=', s50);

  // Screenshot 4: 75% scroll
  const s75 = Math.floor(pageHeight * 0.75);
  await page.evaluate((y) => window.scrollTo(0, y), s75);
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: path.join(OUT, '04-scroll-75pct.png'), clip: { x: 0, y: s75, width: 1440, height: 900 } });
  console.log('Screenshot 4: 75% done at y=', s75);

  // Screenshot 5: Bottom
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: path.join(OUT, '05-bottom-footer.png'), clip: { x: 0, y: pageHeight - 900, width: 1440, height: 900 } });
  console.log('Screenshot 5: bottom done');

  // Screenshot 6: Full page (all-in-one)
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: path.join(OUT, '06-full-page.png'), fullPage: true });
  console.log('Screenshot 6: full page done');

  // Screenshot 7: Mobile viewport (390px)
  await page.setViewport({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(OUT, '07-mobile-top.png'), clip: { x: 0, y: 0, width: 390, height: 844 } });
  console.log('Screenshot 7: mobile top done');

  const mobileHeight = await page.evaluate(() => document.body.scrollHeight);
  await page.screenshot({ path: path.join(OUT, '08-mobile-full.png'), fullPage: true });
  console.log('Screenshot 8: mobile full done, height:', mobileHeight);

  await browser.close();
  console.log('All screenshots complete!');
  console.log('Page height (desktop):', pageHeight, 'Mobile height:', mobileHeight);
})().catch(e => {
  console.error('ERROR:', e.message);
  process.exit(1);
});
