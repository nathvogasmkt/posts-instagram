// Uso: node ferramentas/render.js <arte.html> <saida.jpg>
// Gera a arte 1080x1350 em JPG a partir do HTML (que usa ferramentas/base.css).
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [src, out] = process.argv.slice(2);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.resolve(src));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, type: 'jpeg', quality: 92 });
  await browser.close();
})();
