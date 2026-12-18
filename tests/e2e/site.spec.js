import { test, expect } from '@playwright/test'

function collectErrors(page) {
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  return errors
}

test('loads cleanly with no errors or sideways scroll', async ({ page }) => {
  const errors = collectErrors(page)
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('I’m Arvind')
  await page.waitForLoadState('networkidle')
  expect(errors).toEqual([])
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  expect(overflow).toBeLessThanOrEqual(0)
})

test('hero film plays and loops', async ({ page }) => {
  await page.goto('/')
  const video = page.locator('.hv')
  await expect(video).toHaveAttribute('src', /hero-mist(-1280|-phone)?\.mp4$/)
  await expect.poll(() => video.evaluate((v) => v.currentTime), { timeout: 10_000 }).toBeGreaterThan(0.5)
  expect(await video.evaluate((v) => v.loop && v.muted)).toBe(true)
})

test('every image loads once scrolled into view', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)) }
  })
  await page.waitForLoadState('networkidle')
  const broken = await page.evaluate(() => [...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.src))
  expect(broken).toEqual([])
})

test('nav links reach their sections', async ({ page, isMobile }) => {
  test.skip(isMobile, 'phones show only the Résumé button in the header')
  await page.goto('/')
  for (const id of ['work', 'about', 'contact']) {
    await page.locator(`nav [data-nav="${id}"]`).click()
    await expect(page.locator(`#${id}`)).toBeInViewport({ ratio: 0.1 })
  }
})

test('copy button copies the email', async ({ page, context, browserName, isMobile }) => {
  test.skip(isMobile, 'clipboard permission is a desktop check')
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  await page.locator('[data-copy]').click()
  await expect(page.locator('[data-copy] small')).toHaveText('Copied')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('@')
})

test('the pond draws and answers a tap', async ({ page }) => {
  await page.goto('/')
  const lake = page.locator('#lake')
  await lake.scrollIntoViewIfNeeded()
  const painted = () => page.evaluate(() => {
    const c = document.querySelector('.lk'); if (!c.width) return 0
    const d = c.getContext('2d').getImageData(0, Math.floor(c.height * 0.8), c.width, 1).data
    let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++
    return n
  })
  await expect.poll(painted, { timeout: 10_000 }).toBeGreaterThan(0)
  const box = await lake.boundingBox()
  await page.mouse.click(box.x + box.width * 0.6, box.y + box.height * 0.85)
  expect(await page.evaluate(() => document.querySelectorAll('.lk-fx').length)).toBe(1)
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })
  test('shows a still poster and no film', async ({ page }) => {
    const errors = collectErrors(page)
    await page.goto('/')
    const video = page.locator('.hv')
    await expect(video).toHaveAttribute('poster', /hero-mist(-phone)?-start\.webp$/)
    expect(await video.getAttribute('src')).toBeNull()
    await expect(page.locator('#route')).toHaveClass(/done/)
    expect(errors).toEqual([])
  })
})
