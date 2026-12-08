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

/* ------------------------------ Mobile flow ------------------------------ */
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
mobile.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`MOBILE CONSOLE: ${msg.text()}`)
})
mobile.on('pageerror', (error) => errors.push(`MOBILE PAGEERROR: ${error.message}`))

await mobile.goto(BASE, { waitUntil: 'networkidle' })
await mobile.evaluate(() => document.fonts.ready)
await mobile.waitForTimeout(2200)
await mobile.screenshot({ path: `${OUT}/mobile-hero.png` })

const overflow = await mobile.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}))
check('No horizontal overflow on mobile', overflow.scrollWidth <= overflow.clientWidth, JSON.stringify(overflow))

// Mobile menu
await mobile.getByRole('button', { name: 'Open menu' }).click()
await mobile.waitForTimeout(650)
await mobile.screenshot({ path: `${OUT}/mobile-menu.png` })
check(
  'Mobile menu opens',
  (await mobile.locator('#mobile-menu').getAttribute('aria-hidden')) === 'false',
)
await mobile.locator('#mobile-menu a', { hasText: 'Experiences' }).click()
await mobile.waitForTimeout(1500)
check(
  'Mobile menu closes after navigation',
  (await mobile.locator('#mobile-menu').getAttribute('aria-hidden')) === 'true',
)
await mobile.screenshot({ path: `${OUT}/mobile-experiences.png` })

// Filtering
const desert = mobile.getByRole('button', { name: /Desert/ })
await desert.click()
await mobile.waitForTimeout(800)
const desertCards = await mobile.locator('.activity-card').count()
check('Desert filter shows 2 cards', desertCards === 2, `found ${desertCards}`)
await mobile.locator('#experiences').scrollIntoViewIfNeeded()
await mobile.waitForTimeout(800)
await mobile.screenshot({ path: `${OUT}/mobile-filtered.png` })

// Card modal
await mobile.locator('.activity-card__title button').first().click()
await mobile.waitForTimeout(700)
check('Activity dialog opens', await mobile.getByRole('dialog').isVisible())
await mobile.screenshot({ path: `${OUT}/mobile-modal.png` })
await mobile.keyboard.press('Escape')
await mobile.waitForTimeout(400)
check('Escape closes activity dialog', (await mobile.getByRole('dialog').count()) === 0)

// Book flow
await mobile.getByRole('button', { name: /^Book Camel Ride$/ }).click()
await mobile.waitForTimeout(1800)
const selectedActivity = await mobile.locator('#booking-activity').inputValue()
check('Book preselects activity', selectedActivity === 'camel-ride', selectedActivity)

// Validation
await mobile.getByRole('button', { name: /Prepare my WhatsApp request/ }).click()
await mobile.waitForTimeout(500)
const errorCount = await mobile.locator('.field__error').count()
check('Form validation blocks empty submit', errorCount >= 3, `errors: ${errorCount}`)
const focusedId = await mobile.evaluate(() => document.activeElement?.id)
check('Validation focuses first invalid field', focusedId === 'booking-date', focusedId)

// Fill and submit
await mobile.locator('#booking-date').fill('2026-12-20')
await mobile.locator('#booking-time').selectOption('Sunset / golden hour')
await mobile.locator('#booking-adults').fill('2')
await mobile.locator('#booking-children').fill('1')
await mobile.locator('#booking-name').fill('Test Guest')
await mobile.locator('#booking-hotel').fill('Test Hotel, Agadir')
await mobile.locator('#booking-message').fill('One child aged 8, vegetarian.')

const popupPromise = mobile.waitForEvent('popup', { timeout: 8000 }).catch(() => null)
await mobile.getByRole('button', { name: /Prepare my WhatsApp request/ }).click()
const popup = await popupPromise
check('WhatsApp opens in a new tab', Boolean(popup), popup ? popup.url().slice(0, 120) : 'no popup')
if (popup) {
  const url = popup.url()
  const text = new URL(url).searchParams.get('text') ?? ''
  check('WhatsApp number is correct', url.includes('phone=212716269283'), url.slice(0, 160))
  check(
    'WhatsApp message includes booking details',
    text.includes('Camel Ride') &&
      text.includes('Test Guest') &&
      text.includes('Test Hotel') &&
      text.includes('Sunset'),
    text.slice(0, 400),
  )
  await popup.close()
}

await mobile.waitForTimeout(800)
check('Success panel appears', await mobile.getByText('One more tap in WhatsApp.').isVisible())
await mobile.screenshot({ path: `${OUT}/mobile-booking-success.png` })

// FAQ
await mobile.locator('#faq').scrollIntoViewIfNeeded()
await mobile.waitForTimeout(700)
const weatherButton = mobile.getByRole('button', { name: /What happens if the sea/ })
await weatherButton.click()
await mobile.waitForTimeout(500)
check('FAQ accordion expands', (await weatherButton.getAttribute('aria-expanded')) === 'true')
await mobile.screenshot({ path: `${OUT}/mobile-faq.png` })

// Footer
await mobile.locator('footer').scrollIntoViewIfNeeded()
await mobile.waitForTimeout(800)
await mobile.screenshot({ path: `${OUT}/mobile-footer.png` })

/* ------------------------------ Desktop flow ----------------------------- */
const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } })
desktop.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`DESKTOP CONSOLE: ${msg.text()}`)
})
desktop.on('pageerror', (error) => errors.push(`DESKTOP PAGEERROR: ${error.message}`))
await desktop.goto(BASE, { waitUntil: 'networkidle' })
await desktop.evaluate(() => document.fonts.ready)
await desktop.waitForTimeout(1800)

// Anchor navigation
await desktop.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Experiences' }).click()
await desktop.waitForTimeout(1500)
const expTop = await desktop.locator('#experiences').evaluate((el) => el.getBoundingClientRect().top)
check('Desktop nav scrolls to experiences', Math.abs(expTop) < 130, `top: ${expTop}`)

// Filter restoration
await desktop.getByRole('button', { name: /^All/ }).click()
await desktop.waitForTimeout(700)
const allCards = await desktop.locator('.activity-card').count()
check('All filter shows 8 cards', allCards === 8, `found ${allCards}`)

// FAQ keyboard operation
await desktop.locator('#faq').scrollIntoViewIfNeeded()
await desktop.waitForTimeout(700)
const faqButton = desktop.getByRole('button', { name: /Are the prices per person/ })
await faqButton.focus()
await desktop.keyboard.press('Enter')
await desktop.waitForTimeout(400)
check('FAQ works with keyboard', (await faqButton.getAttribute('aria-expanded')) === 'true')

// Modal focus trap basics
await desktop.locator('#experiences').scrollIntoViewIfNeeded()
await desktop.waitForTimeout(600)
await desktop.locator('.activity-card__title button').first().click()
await desktop.waitForTimeout(600)
const focusInsideDialog = await desktop.evaluate(() =>
  Boolean(document.activeElement?.closest('[role="dialog"]')),
)
check('Focus moves inside dialog', focusInsideDialog)
const closeButton = desktop.getByRole('button', { name: 'Close experience details' })
await closeButton.click()
await desktop.waitForTimeout(400)
check('Close button closes dialog', (await desktop.getByRole('dialog').count()) === 0)

// Load every lazy image, then audit
await desktop.evaluate(async () => {
  for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight * 0.8) {
    window.scrollTo(0, y)
    await new Promise((resolve) => setTimeout(resolve, 90))
  }
  window.scrollTo(0, document.documentElement.scrollHeight)
  await new Promise((resolve) => setTimeout(resolve, 500))
  const pending = [...document.images].filter((image) => !image.complete)
  await Promise.all(
    pending.map(
      (image) =>
        new Promise((resolve) => {
          image.addEventListener('load', resolve, { once: true })
          image.addEventListener('error', resolve, { once: true })
        }),
    ),
  )
})
const images = await desktop.evaluate(() =>
  [...document.images].map((image) => ({
    src: image.currentSrc || image.src,
    ok: image.complete && image.naturalWidth > 0,
  })),
)
check('All images load', images.every((image) => image.ok), JSON.stringify(images.filter((i) => !i.ok)))

console.log(JSON.stringify({ results, errors }, null, 2))
const failed = results.filter((result) => !result.pass)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
if (failed.length) console.log('FAILED:', JSON.stringify(failed, null, 2))
await browser.close()
if (failed.length || errors.length) process.exit(1)
