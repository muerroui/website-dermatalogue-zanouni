import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  
  // Create a mobile context properly
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_6 like Mac OS X)'
  });
  
  const page = await context.newPage();
  await page.goto('http://localhost:3000/fr', { waitUntil: 'networkidle' });
  
  // Take screenshot
  await page.screenshot({ path: './mobile-hero-screenshot.png', fullPage: false });
  
  console.log('✅ Mobile screenshot saved: mobile-hero-screenshot.png');
  
  // Check hero height
  const heroHeight = await page.evaluate(() => {
    const hero = document.querySelector('.home-hero');
    return hero ? hero.offsetHeight : 'NOT FOUND';
  });
  
  console.log('Hero section height:', heroHeight);
  
  // Check image position
  const heroArt = await page.evaluate(() => {
    const art = document.querySelector('.home-hero-art');
    if (!art) return 'NOT FOUND';
    const rect = art.getBoundingClientRect();
    const styles = window.getComputedStyle(art);
    return {
      position: styles.position,
      top: styles.top,
      left: styles.left,
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      zIndex: styles.zIndex
    };
  });
  
  console.log('Hero art styles:', JSON.stringify(heroArt, null, 2));
  
  await browser.close();
})();
