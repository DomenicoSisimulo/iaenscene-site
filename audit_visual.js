const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const SID = '20260815-123656-tedximtparis-audit';
  const screenshotsDir = '/home/csfeir/Documents/TEDX/TEDXXEULIST/screenshots';

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  console.log('[step] navigate to https://tedximtparis.com');
  await page.goto('https://tedximtparis.com', { waitUntil: 'networkidle', timeout: 30000 });

  console.log('[step] wait 3s for JS/images/fonts');
  await page.waitForTimeout(3000);

  // 01 - above the fold
  console.log('[step] screenshot 01-above-fold.png');
  await page.screenshot({
    path: path.join(screenshotsDir, '01-above-fold.png'),
    clip: { x: 0, y: 0, width: 1440, height: 900 },
  });
  console.log('[ok] 01-above-fold.png saved');

  // scroll ~800px → partners
  console.log('[step] scroll 800px');
  await page.evaluate(() => window.scrollBy(0, 800));
  await page.waitForTimeout(1000);
  console.log('[step] screenshot 02-partners.png');
  await page.screenshot({
    path: path.join(screenshotsDir, '02-partners.png'),
    clip: { x: 0, y: 0, width: 1440, height: 900 },
  });
  console.log('[ok] 02-partners.png saved');

  // scroll another ~800px → newsletter
  console.log('[step] scroll 800px');
  await page.evaluate(() => window.scrollBy(0, 800));
  await page.waitForTimeout(1000);
  console.log('[step] screenshot 03-newsletter.png');
  await page.screenshot({
    path: path.join(screenshotsDir, '03-newsletter.png'),
    clip: { x: 0, y: 0, width: 1440, height: 900 },
  });
  console.log('[ok] 03-newsletter.png saved');

  // scroll another ~800px → testimonials/experience
  console.log('[step] scroll 800px');
  await page.evaluate(() => window.scrollBy(0, 800));
  await page.waitForTimeout(1000);
  console.log('[step] screenshot 04-testimonials.png');
  await page.screenshot({
    path: path.join(screenshotsDir, '04-testimonials.png'),
    clip: { x: 0, y: 0, width: 1440, height: 900 },
  });
  console.log('[ok] 04-testimonials.png saved');

  // scroll to very bottom → footer
  console.log('[step] scroll to bottom');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1000);
  console.log('[step] screenshot 05-footer.png');
  await page.screenshot({
    path: path.join(screenshotsDir, '05-footer.png'),
    clip: { x: 0, y: 0, width: 1440, height: 900 },
  });
  console.log('[ok] 05-footer.png saved');

  // Also grab full-page height info
  const pageHeight = await page.evaluate(() => document.body.scrollHeight);
  console.log('[info] total page height:', pageHeight, 'px');

  await context.close();
  await browser.close();
  console.log('[done] all screenshots saved');
})();
