// Regenerates assets/mih-ugc-packages-rate-card.pdf from this folder's HTML/CSS.
// Usage: node packages-ratecard-source/render.js   (run from the repo root)
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const sourceUrl = 'file://' + path.join(__dirname, 'index.html');
  await page.goto(sourceUrl, { waitUntil: 'networkidle' });

  const heightPx = await page.evaluate(() => document.querySelector('.page').getBoundingClientRect().height);
  const heightIn = (heightPx / 96) + 0.1;

  const outPath = path.join(__dirname, '..', 'assets', 'mih-ugc-packages-rate-card.pdf');
  await page.pdf({
    path: outPath,
    printBackground: true,
    width: '8.5in',
    height: `${heightIn}in`,
  });

  await browser.close();
  console.log('Wrote', outPath);
})();
