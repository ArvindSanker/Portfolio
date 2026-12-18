import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { renderPage } from '../../src/render.js'
import * as C from '../../src/content.js'

const html = renderPage({ date: new Date(2026, 11, 18) })
const all = (re) => [...html.matchAll(re)].map((m) => m[1])

describe('renderPage', () => {
  it('renders every section once', () => {
    for (const id of ['top', 'hello-sec', 'now', 'skills', 'work', 'awards', 'about', 'route', 'off', 'contact', 'lake']) {
      expect(all(new RegExp(`id="(${id})"`, 'g'))).toHaveLength(1)
    }
  })

  it('has unique ids and one h1', () => {
    const ids = all(/\sid="([^"]+)"/g)
    expect(new Set(ids).size).toBe(ids.length)
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
  })

  it('points every in-page link at a real section', () => {
    const ids = new Set(all(/\sid="([^"]+)"/g))
    for (const target of all(/href="#([^"]+)"/g)) expect(ids, target).toContain(target)
  })

  it('gives every image an alt and every new tab rel="noopener"', () => {
    for (const img of html.match(/<img [^>]*>/g)) expect(img).toMatch(/\salt="/)
    for (const a of html.match(/<a [^>]*target="_blank"[^>]*>/g)) expect(a).toContain('rel="noopener"')
  })

  it('only references local files that exist', () => {
    const paths = all(/(?:src|href)="((?:work|logos|icons)\/[^"]+)"/g)
    expect(paths.length).toBeGreaterThan(10)
    for (const p of paths) expect(existsSync(p), p).toBe(true)
  })

  it('has the hero films and posters the script asks for', () => {
    for (const f of ['hero-mist.mp4', 'hero-mist-1280.mp4', 'hero-mist-phone.mp4', 'hero-mist-start.webp', 'hero-mist-phone-start.webp', 'cubbon-pano.webp', 'falling.webp']) {
      expect(existsSync(C.ART + f), f).toBe(true)
    }
  })

  it('leaves no placeholders behind', () => {
    expect(html).not.toMatch(/undefined|null|NaN|\[object/)
  })

  it('works out the current job duration', () => {
    expect(html).toContain('6 mos so far')
  })

  it('shows the Now rows and drops the removed copy', () => {
    for (const [k] of C.NOW) expect(html).toContain(`<dt>${k}</dt>`)
    expect(html).not.toContain('Jira-to-Figma')
    expect(html).not.toContain('moved onto stocks')
  })

  it('words the pond hint for touch screens', () => {
    expect(renderPage({ hover: false, finePointer: false })).toContain('tap a tree')
    expect(renderPage({ hover: false, finePointer: false })).toContain('Tap to copy')
  })
})
