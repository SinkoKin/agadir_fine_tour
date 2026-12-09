import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'

const FONT_LINK = `
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
`

const jobs = [
  { src: 'public/brand/logo-horizontal.svg', out: 'public/brand/png/logo-horizontal.png', width: 480 },
  { src: 'public/brand/logo-stacked.svg', out: 'public/brand/png/logo-stacked.png', width: 300 },
  { src: 'public/brand/logo-mark.svg', out: 'public/brand/png/logo-mark.png', width: 300 },
  { src: 'public/brand/logo-monochrome.svg', out: 'public/brand/png/logo-monochrome.png', width: 480 },
  { src: 'public/brand/logo-monochrome-light.svg', out: 'public/brand/png/logo-monochrome-light.png', width: 480 },
]

fs.mkdirSync('public/brand/png', { recursive: true })

const browser = await chromium.launch({ channel: 'chrome', headless: true })

/* ------------------------------- PNG exports ------------------------------ */
for (const job of jobs) {
  const svg = fs.readFileSync(job.src, 'utf8')
  const page = await browser.newPage({
    viewport: { width: job.width + 120, height: 700 },
    deviceScaleFactor: 3,
  })

  await page.setContent(`<!doctype html>
<html>
<head>
<meta charset="utf-8" />
${FONT_LINK}
<style>
  html, body { margin: 0; padding: 0; background: transparent; }
  body { display: flex; align-items: center; justify-content: center; }
  svg { display: block; width: 100% !important; height: auto !important; }
</style>
</head>
<body>
<div id="logo" style="width:${job.width}px">${svg}</div>
</body>
</html>`, { waitUntil: 'networkidle' })

  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(300)

  await page.locator('#logo svg').screenshot({
    path: job.out,
    omitBackground: true,
  })

  const size = await page.locator('#logo svg').evaluate((el) => {
    const rect = el.getBoundingClientRect()
    return { width: Math.round(rect.width), height: Math.round(rect.height) }
  })
  console.log(`${job.out} -> ${size.width * 3}x${size.height * 3}px`)
  await page.close()
}

/* ------------------------------ Brand sheet ------------------------------- */
const horizontal = fs.readFileSync('public/brand/logo-horizontal.svg', 'utf8')
const stacked = fs.readFileSync('public/brand/logo-stacked.svg', 'utf8')
const mark = fs.readFileSync('public/brand/logo-mark.svg', 'utf8')
const monoLight = fs.readFileSync('public/brand/logo-monochrome-light.svg', 'utf8')

const sheet = await browser.newPage({
  viewport: { width: 1400, height: 980 },
  deviceScaleFactor: 1,
})

await sheet.setContent(`<!doctype html>
<html>
<head>
<meta charset="utf-8" />
${FONT_LINK}
<style>
  * { box-sizing: border-box; }
  html, body { margin: 0; width: 1400px; height: 980px; overflow: hidden; }
  body {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    grid-template-rows: 1fr 1fr;
    font-family: 'Manrope', sans-serif;
    background: #f5f0e6;
    color: #202522;
  }
  .cell {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 22px;
    padding: 56px;
  }
  .cell--dark { background: #123c46; color: #f5f0e6; }
  .cell--sand { background: #d7b98c; }
  .cell--charcoal { background: #202522; color: #f5f0e6; }
  .cell svg { max-width: 78%; max-height: 190px; }
  .cell--mark svg { max-height: 170px; }
  .cell--charcoal svg.mark { max-height: 150px; }
  .cell--charcoal svg.lockup { max-height: 70px; max-width: 65%; }
  .label {
    position: absolute;
    left: 32px;
    top: 26px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    opacity: 0.55;
  }
  .note {
    position: absolute;
    right: 32px;
    bottom: 24px;
    font-family: 'Cormorant Garamond', serif;
    font-size: 16px;
    font-style: italic;
    opacity: 0.5;
  }
</style>
</head>
<body>
  <div class="cell">
    <span class="label">Horizontal / primary</span>
    ${horizontal}
    <span class="note">One horizon: sun, dune, Atlantic.</span>
  </div>
  <div class="cell cell--dark">
    <span class="label">Horizontal / on Atlantic</span>
    ${monoLight}
    <span class="note">Beyond the ordinary.</span>
  </div>
  <div class="cell cell--sand cell--mark">
    <span class="label">The mark / stacked</span>
    ${stacked}
  </div>
  <div class="cell cell--charcoal">
    <span class="label">Mark / monochrome</span>
    ${mark.replace('<svg ', '<svg class="mark" ')}
    ${monoLight.replace('<svg ', '<svg class="lockup" ')}
  </div>
</body>
</html>`, { waitUntil: 'networkidle' })

await sheet.evaluate(() => document.fonts.ready)
await sheet.waitForTimeout(400)
await sheet.screenshot({ path: 'docs/brand/logo-sheet.png' })
console.log('docs/brand/logo-sheet.png')
await sheet.close()

await browser.close()
