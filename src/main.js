import { renderPage, copyLabel } from './render.js'
import { $, reducedMotion } from './dom.js'
import { initHeader, initNav, initReveal, initCopy, initClock } from './page.js'
import { initHero } from './hero.js'
import { initLake } from './lake.js'

const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches
const hover = matchMedia('(hover: hover)').matches
const calm = reducedMotion()

$('#app').innerHTML = renderPage({ finePointer, hover })

// Each part starts on its own, so one that fails can't stop the rest.
const parts = [initHeader, initNav, () => initReveal(calm), () => initCopy(copyLabel(finePointer)), initClock, () => initHero(calm), () => initLake(calm)]
for (const start of parts) {
  try { start() } catch (e) { console.warn(e) }
}
