const puppeteer = require('puppeteer');
const fs = require('fs');

const OUT = '/home/csfeir/Documents/TEDX/TEDXXEULIST/audit';

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('https://www.tedxmontmartre.com/', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));

  const results = {};

  // 1. CSS Custom Properties
  results.cssCustomProperties = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    const props = {};
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          if (rule.selectorText === ':root') {
            for (let i = 0; i < rule.style.length; i++) {
              const p = rule.style[i];
              props[p] = rule.style.getPropertyValue(p).trim();
            }
          }
        }
      } catch(e) {}
    }
    return props;
  });

  // 2. Navbar exact styles
  results.navbar = await page.evaluate(() => {
    const nav = document.querySelector('nav, header, [class*="nav"], [class*="header"]');
    if (!nav) return 'no nav found';
    const cs = getComputedStyle(nav);
    return {
      tag: nav.tagName,
      class: nav.className,
      backgroundColor: cs.backgroundColor,
      height: cs.height,
      padding: cs.padding,
      boxShadow: cs.boxShadow,
      borderBottom: cs.borderBottom,
      position: cs.position,
      zIndex: cs.zIndex,
      width: cs.width,
      maxWidth: cs.maxWidth
    };
  });

  // 3. Background colors across sections
  results.sectionColors = await page.evaluate(() => {
    const sections = document.querySelectorAll('section, main > div, [class*="section"], footer, header, nav');
    const colors = [];
    sections.forEach(el => {
      const bg = getComputedStyle(el).backgroundColor;
      const color = getComputedStyle(el).color;
      const className = el.className || '';
      colors.push({tag: el.tagName, class: className.substring(0, 80), bg, color});
    });
    return colors;
  });

  // 4. All fonts
  results.fonts = await page.evaluate(() => {
    const elements = document.querySelectorAll('h1, h2, h3, p, a, button, [class*="btn"], [class*="title"], [class*="heading"]');
    const fonts = [];
    elements.forEach(el => {
      const cs = getComputedStyle(el);
      fonts.push({
        tag: el.tagName,
        class: el.className ? el.className.substring(0, 50) : '',
        fontFamily: cs.fontFamily,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        lineHeight: cs.lineHeight,
        color: cs.color,
        letterSpacing: cs.letterSpacing,
        textTransform: cs.textTransform,
        text: el.textContent.substring(0, 40).trim()
      });
    });
    return fonts.slice(0, 60);
  });

  // 5. Button styles
  results.buttons = await page.evaluate(() => {
    const btns = document.querySelectorAll('button, a[class*="btn"], a[class*="button"], [class*="cta"], input[type="submit"]');
    const btnStyles = [];
    btns.forEach(el => {
      const cs = getComputedStyle(el);
      btnStyles.push({
        tag: el.tagName,
        class: el.className ? el.className.substring(0, 80) : '',
        text: el.textContent.trim().substring(0, 40),
        backgroundColor: cs.backgroundColor,
        color: cs.color,
        border: cs.border,
        borderRadius: cs.borderRadius,
        padding: cs.padding,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        letterSpacing: cs.letterSpacing,
        textTransform: cs.textTransform,
        lineHeight: cs.lineHeight
      });
    });
    return btnStyles;
  });

  // 6. Hero section details
  results.hero = await page.evaluate(() => {
    const hero = document.querySelector('[class*="hero"], [class*="Hero"], [class*="banner"], main > section:first-child');
    if (!hero) return 'no hero found';
    const cs = getComputedStyle(hero);
    const rect = hero.getBoundingClientRect();
    const headings = hero.querySelectorAll('h1, h2, h3, p, a');
    const heroContent = [];
    headings.forEach(el => {
      const ecs = getComputedStyle(el);
      heroContent.push({
        tag: el.tagName, text: el.textContent.trim().substring(0, 60),
        fontSize: ecs.fontSize, fontFamily: ecs.fontFamily, fontWeight: ecs.fontWeight,
        color: ecs.color, lineHeight: ecs.lineHeight
      });
    });
    return {
      class: hero.className,
      backgroundColor: cs.backgroundColor,
      backgroundImage: cs.backgroundImage.substring(0, 200),
      height: cs.height, minHeight: cs.minHeight,
      padding: cs.padding, display: cs.display,
      flexDirection: cs.flexDirection, alignItems: cs.alignItems,
      justifyContent: cs.justifyContent, textAlign: cs.textAlign,
      rectHeight: rect.height, rectWidth: rect.width,
      backgroundSize: cs.backgroundSize, backgroundPosition: cs.backgroundPosition,
      content: heroContent
    };
  });

  // 7. Footer styles
  results.footer = await page.evaluate(() => {
    const footer = document.querySelector('footer, [class*="footer"], [class*="Footer"]');
    if (!footer) return 'no footer found';
    const cs = getComputedStyle(footer);
    return {
      class: footer.className,
      backgroundColor: cs.backgroundColor,
      color: cs.color,
      padding: cs.padding,
      display: cs.display
    };
  });

  // 8. Card styles
  results.cards = await page.evaluate(() => {
    const cards = document.querySelectorAll('[class*="card"], [class*="Card"], [class*="speaker"], [class*="Speaker"], [class*="item"]');
    const cardStyles = [];
    cards.forEach(el => {
      const cs = getComputedStyle(el);
      cardStyles.push({
        class: el.className ? el.className.substring(0, 80) : '',
        backgroundColor: cs.backgroundColor,
        borderRadius: cs.borderRadius,
        boxShadow: cs.boxShadow,
        border: cs.border,
        padding: cs.padding,
        width: cs.width,
        maxWidth: cs.maxWidth,
        height: cs.height
      });
    });
    return cardStyles.slice(0, 15);
  });

  // 9. Google Fonts / external font links
  results.fontLinks = await page.evaluate(() => {
    const links = Array.from(document.querySelectorAll('link[href*="font"], link[href*="Font"], link[href*="google"]'));
    const inlineStyles = Array.from(document.querySelectorAll('style')).map(s => s.textContent.substring(0, 1000));
    const scripts = Array.from(document.querySelectorAll('script')).map(s => s.textContent.substring(0, 200)).filter(t => t.includes('font') || t.includes('Font'));
    return {
      fontLinks: links.map(l => l.href),
      fontScripts: scripts.slice(0, 5),
      inlineStylesCount: inlineStyles.length
    };
  });

  // 10. Full page structure
  results.pageStructure = await page.evaluate(() => {
    const sections = document.querySelectorAll('section, [class*="section"], main > div, footer, header, nav');
    const structure = [];
    sections.forEach((el, i) => {
      const h = el.querySelector('h1, h2, h3, h4');
      const rect = el.getBoundingClientRect();
      structure.push({
        index: i,
        tag: el.tagName,
        class: el.className ? el.className.substring(0, 80) : '',
        id: el.id,
        heading: h ? h.textContent.trim().substring(0, 60) : 'no heading',
        height: Math.round(rect.height),
        offsetTop: Math.round(el.offsetTop),
        backgroundColor: getComputedStyle(el).backgroundColor
      });
    });
    return structure;
  });

  // 11. Meta tags
  results.meta = await page.evaluate(() => ({
    title: document.title,
    metaDescription: document.querySelector('meta[name="description"]')?.content,
    ogImage: document.querySelector('meta[property="og:image"]')?.content,
    ogTitle: document.querySelector('meta[property="og:title"]')?.content,
    canonical: document.querySelector('link[rel="canonical"]')?.href,
    lang: document.documentElement.lang
  }));

  // 12. All unique colors from stylesheet
  results.allColors = await page.evaluate(() => {
    const colors = new Set();
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          if (rule.style) {
            ['backgroundColor','color','borderColor','outlineColor','fill','stroke'].forEach(prop => {
              const val = rule.style[prop];
              if (val && val !== '' && val !== 'initial' && val !== 'inherit') colors.add(val);
            });
          }
        }
      } catch(e) {}
    }
    return Array.from(colors);
  });

  // 13. Partner card details
  results.partnerCards = await page.evaluate(() => {
    const items = document.querySelectorAll('.section--partners__link');
    return Array.from(items).map(el => {
      const cs = getComputedStyle(el);
      return {
        class: el.className,
        backgroundColor: cs.backgroundColor,
        borderRadius: cs.borderRadius,
        boxShadow: cs.boxShadow,
        padding: cs.padding,
        minHeight: cs.minHeight,
        display: cs.display
      };
    });
  });

  // 14. Newsletter section
  results.newsletter = await page.evaluate(() => {
    const nl = document.querySelector('.newsletter');
    if (!nl) return null;
    const cs = getComputedStyle(nl);
    return {
      backgroundColor: cs.backgroundColor,
      backgroundImage: cs.backgroundImage,
      borderRadius: cs.borderRadius,
      padding: cs.padding,
      marginBottom: cs.marginBottom
    };
  });

  // 15. Key figures section
  results.keyFigures = await page.evaluate(() => {
    const kf = document.querySelector('.section--key-figures');
    if (!kf) return null;
    const titles = kf.querySelectorAll('.section--key-figures__title, .section--key-figures__paragraph');
    return {
      items: Array.from(titles).map(el => ({
        class: el.className,
        text: el.textContent.trim(),
        fontSize: getComputedStyle(el).fontSize,
        color: getComputedStyle(el).color,
        fontWeight: getComputedStyle(el).fontWeight
      }))
    };
  });

  await browser.close();

  // Write results
  fs.writeFileSync(OUT + '/css-extraction.json', JSON.stringify(results, null, 2));
  console.log('CSS extraction complete. File written to:', OUT + '/css-extraction.json');
  console.log('Keys:', Object.keys(results).join(', '));
})().catch(e => {
  console.error('ERROR:', e.message);
  process.exit(1);
});
