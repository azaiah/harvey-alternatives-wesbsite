// Renders card.html to public/share.jpg (1200x630) and a 2x master. Run: node scripts/share-card/render.mjs
import { createRequire } from 'node:module';
// Playwright is not a site dependency; use a global install (npm i -g playwright).
const { chromium } = createRequire(import.meta.url)('playwright');
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
const here = new URL('.', import.meta.url);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
await page.goto(new URL('card.html', here).href);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
const png = await page.screenshot({ type: 'png' });
await browser.close();
const out = fileURLToPath(new URL('../../public/share.jpg', here));
await sharp(png).resize(1200, 630).jpeg({ quality: 88, mozjpeg: true }).toFile(out);
console.log('wrote', out);
