import { chromium } from 'playwright'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: 1400, height: 980 }, deviceScaleFactor: 1 })
await page.goto('http://localhost:5199/brand-preview.html', { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(500)
await page.screenshot({ path: 'docs/brand/logo-sheet.png' })
await browser.close()
