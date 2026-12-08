import { chromium } from 'playwright'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await page.goto('http://localhost:5199/og-preview.html', { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(700)
await page.screenshot({ path: 'public/og-image.jpg', type: 'jpeg', quality: 90 })
await browser.close()
