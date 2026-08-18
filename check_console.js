const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  page.on('requestfailed', request =>
    console.log('REQUEST FAILED:', request.url(), request.failure().errorText)
  );

  console.log("Navigating to http://localhost:3001 ...");
  try {
    await page.goto('http://localhost:3001', { waitUntil: 'networkidle2', timeout: 10000 });
  } catch(e) {
    console.log("Failed 3001, trying 3002...");
    try {
      await page.goto('http://localhost:3002', { waitUntil: 'networkidle2', timeout: 10000 });
    } catch (e2) {
      console.log("Failed 3002 as well:", e2.message);
    }
  }

  await new Promise(r => setTimeout(r, 2000));
  await browser.close();
})();
