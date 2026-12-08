import { chromium } from 'playwright'
import fs from 'node:fs'

const BASE = 'http://localhost:5199'
const OUT = 'shots'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({ channel: 'chrome', headless: true })
const errors = []
const results = []

function check(name, condition, detail = '') {
  results.push({ name, pass: Boolean(condition), detail })
}

async function capture(page, selector, file) {
  await page.locator(selector).scrollIntoViewIfNeeded()
  await page.waitForTimeout(900)
  await page.locator(selector).screenshot({ path: `${OUT}/${file}` })
}

/* ------------------------------ Tablet 768 ------------------------------ */
const tablet = await browser.newPage({ viewport: { width: 768, height: 1024 } })
tablet.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`TABLET CONSOLE: ${msg.text()}`)
})
tablet.on('pageerror', (error) => errors.push(`TABLET PAGEERROR: ${error.message}`))
await tablet.goto(BASE, { waitUntil: 'networkidle' })
await tablet.evaluate(() => document.fonts.ready)
await tablet.waitForTimeout(1800)
const tabletOverflow = await tablet.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}))
check(
  'No horizontal overflow at 768',
  tabletOverflow.scrollWidth <= tabletOverflow.clientWidth,
  JSON.stringify(tabletOverflow),
)
await capture(tablet, '#story', 'tablet-intro.png')
await capture(tablet, '#experiences', 'tablet-experiences.png')
await capture(tablet, '#gallery', 'tablet-gallery.png')
await capture(tablet, '#book', 'tablet-booking.png')

/* ----------------------------- Laptop 1024 ------------------------------ */
const laptop = await browser.newPage({ viewport: { width: 1024, height: 768 } })
await laptop.goto(BASE, { waitUntil: 'networkidle' })
await laptop.evaluate(() => document.fonts.ready)
await laptop.waitForTimeout(1800)
const laptopOverflow = await laptop.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}))
check(
  'No horizontal overflow at 1024',
  laptopOverflow.scrollWidth <= laptopOverflow.clientWidth,
  JSON.stringify(laptopOverflow),
)
await capture(laptop, '#gallery', 'laptop-gallery.png')

/* ------------------------------ Desktop 1440 ---------------------------- */
const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } })
desktop.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`DESKTOP CONSOLE: ${msg.text()}`)
})
desktop.on('pageerror', (error) => errors.push(`DESKTOP PAGEERROR: ${error.message}`))
await desktop.goto(BASE, { waitUntil: 'networkidle' })
await desktop.evaluate(() => document.fonts.ready)
await desktop.waitForTimeout(1800)
await capture(desktop, '#story', 'final-intro.png')
await capture(desktop, '#gallery', 'final-gallery.png')
await capture(desktop, '#region', 'final-region.png')
await capture(desktop, 'footer', 'final-footer.png')

/* ---------------------------- Reduced motion ---------------------------- */
const reduced = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  reducedMotion: 'reduce',
})
reduced.on('pageerror', (error) => errors.push(`REDUCED PAGEERROR: ${error.message}`))
await reduced.goto(BASE, { waitUntil: 'networkidle' })
await reduced.evaluate(() => document.fonts.ready)
await reduced.waitForTimeout(1200)
const reducedState = await reduced.evaluate(() => {
  const hero = document.querySelector('.hero')
  const revealed = [...document.querySelectorAll('.js-reveal')]
  const hidden = revealed.filter((el) => Number(getComputedStyle(el).opacity) < 0.9)
  return {
    heroVisible: Number(getComputedStyle(hero).opacity) > 0.9,
    hiddenReveals: hidden.length,
    revealTotal: revealed.length,
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
  }
})
check(
  'Reduced motion leaves content visible',
  reducedState.heroVisible && reducedState.hiddenReveals === 0,
  JSON.stringify(reducedState),
)
await reduced.screenshot({ path: `${OUT}/reduced-hero.png` })

/* ------------------------------ Conclusion ------------------------------ */
console.log(JSON.stringify({ results, errors }, null, 2))
const failed = results.filter((result) => !result.pass)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
if (failed.length) console.log('FAILED:', JSON.stringify(failed, null, 2))
await browser.close()
if (failed.length || errors.length) process.exit(1)
