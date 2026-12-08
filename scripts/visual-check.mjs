import { chromium } from 'playwright'
import fs from 'node:fs'

const BASE = 'http://localhost:5199'
const OUT = 'shots'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({ channel: 'chrome', headless: true })

async function prepare(page) {
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(1800)
}

const errors = []
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`CONSOLE: ${msg.text()}`)
})
page.on('pageerror', (error) => errors.push(`PAGEERROR: ${error.message}`))

await prepare(page)
await page.screenshot({ path: `${OUT}/desktop-hero.png` })

const sections = [
  ['story', 'intro'],
  ['experiences', 'experiences'],
  ['featured', 'featured'],
  ['region', 'region'],
  ['why', 'why'],
  ['gallery', 'gallery'],
  ['how-to-book', 'steps'],
  ['book', 'booking'],
  ['faq', 'faq'],
  ['final', 'final'],
]

for (const [id, name] of sections) {
  await page.locator(`#${id}`).scrollIntoViewIfNeeded()
  await page.waitForTimeout(1100)
  await page.locator(`#${id}`).screenshot({ path: `${OUT}/desktop-${name}.png` })
}

await page.locator('footer').scrollIntoViewIfNeeded()
await page.waitForTimeout(900)
await page.locator('footer').screenshot({ path: `${OUT}/desktop-footer.png` })

const imageReport = await page.evaluate(() =>
  [...document.images].map((image) => ({
    src: image.currentSrc || image.src,
    ok: image.complete && image.naturalWidth > 0,
    width: image.naturalWidth,
    height: image.naturalHeight,
  })),
)
const size = await page.evaluate(() => ({
  scrollHeight: document.documentElement.scrollHeight,
  innerHeight: window.innerHeight,
  fonts: document.fonts.status,
  overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
}))

console.log(
  JSON.stringify(
    {
      size,
      brokenImages: imageReport.filter((image) => !image.ok),
      imageCount: imageReport.length,
      errors,
    },
    null,
    2,
  ),
)

await browser.close()
