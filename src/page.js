import { $, $$ } from './dom.js'
import { EMAIL } from './content.js'
import { bengaluruTime } from './format.js'

// Header gets a hairline once the page moves.
export function initHeader() {
  const top = $('#top')
  const toggle = $('.menu-toggle', top)
  const nav = $('nav', top)
  const setOpen = open => toggle.setAttribute('aria-expanded', String(open))
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'))
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target)) setOpen(false)
  })
  document.addEventListener('focusin', e => {
    if (!nav.contains(e.target)) setOpen(false)
  })
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false)
      toggle.focus()
    }
  })
  matchMedia('(max-width: 640px)').addEventListener('change', () => setOpen(false))
  let solid = false
  const update = () => {
    const s = scrollY > 8
    if (s !== solid) { solid = s; top.classList.toggle('solid', s) }
  }
  addEventListener('scroll', update, { passive: true })
  update()
}

// Highlight the nav link for the section in the middle of the screen.
export function initNav() {
  if (!('IntersectionObserver' in window)) return
  const links = $$('[data-nav]', $('#top'))
  const owner = { off: 'about', now: '', skills: '', awards: '', 'hello-sec': '' } // sections that light up another link, or none
  let cur = ''
  const io = new IntersectionObserver((es) => {
    for (const e of es) {
      if (!e.isIntersecting) continue
      const id = e.target.id in owner ? owner[e.target.id] : e.target.id
      if (id === cur) continue
      cur = id
      for (const l of links) {
        const on = l.dataset.nav === id
        l.classList.toggle('on', on)
        if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current')
      }
    }
  }, { rootMargin: '-40% 0px -55% 0px' })
  $$('#hello-sec, #now, #skills, #awards, #work, #about, #off, #contact').forEach((s) => io.observe(s))
}

// Fade sections in as they arrive, and run the career line once. Skipped entirely for reduced motion.
export function initReveal(calm) {
  const route = $('#route')
  if (calm || !('IntersectionObserver' in window)) { route.classList.add('done'); return }
  new IntersectionObserver((es, o) => {
    if (es[0].isIntersecting) { route.classList.add('go'); o.disconnect() }
  }, { threshold: 0.45 }).observe(route)
  document.documentElement.classList.add('rv')
  const io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
  $$('[data-reveal]').forEach((el) => io.observe(el))
}

export function initCopy(label) {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy]')
    if (!btn) return
    const s = $('small', btn)
    const done = (m) => { s.textContent = m; setTimeout(() => { s.textContent = label }, 2000) }
    if (!navigator.clipboard) { done('Press and hold to copy'); return }
    navigator.clipboard.writeText(EMAIL).then(() => done('Copied'), () => done('Press and hold to copy'))
  })
}

export function initClock() {
  setInterval(() => { const c = $('#clock'); if (c) c.textContent = bengaluruTime() }, 30000)
}
