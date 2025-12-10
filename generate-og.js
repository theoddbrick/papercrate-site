import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1200, height: 630 });
  await page.goto('http://127.0.0.1:8888/og-generator.html', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'public/og-image-new.png', type: 'png' });
  
  await browser.close();
  console.log('OG image generated successfully!');
})();


