export const $ = (q, el = document) => el.querySelector(q)
export const $$ = (q, el = document) => [...el.querySelectorAll(q)]

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Run a frame loop (about 30 fps) only while `el` is on screen and the tab is visible.
export function whileVisible(el, tick) {
  let on = false, vis = false, id = 0, last = 0
  function loop(t) {
    if (!on) return
    id = requestAnimationFrame(loop)
    if (t - last < 30) return
    const dt = Math.min((t - last) / 1000, 0.1)
    last = t
    tick(t / 1000, dt)
  }
  function set() {
    const want = vis && !document.hidden
    if (want === on) return
    on = want
    if (on) { last = performance.now(); id = requestAnimationFrame(loop) } else cancelAnimationFrame(id)
  }
  if ('IntersectionObserver' in window) new IntersectionObserver((es) => { vis = es[0].isIntersecting; set() }).observe(el)
  else { vis = true; set() }
  document.addEventListener('visibilitychange', set)
}

export function whenLoaded(img, fn) {
  if (img.complete && img.naturalWidth) fn()
  else img.addEventListener('load', fn, { once: true })
}
