import { $ } from './dom.js'
import { ART } from './content.js'

const AR = 1920 / 824 // desktop film
const PAR = 720 / 1280 // phone film

// Hero: a 20-second painted film of the three cities. Morning mist rolls in and clears, and the camera
// returns to its first frame, so it loops without a seam. The headline sits on the page's cream paper and
// the film's sky fades up into it.
export function initHero(calm) {
  const scene = $('#scene')
  if (!scene) return
  const hero = $('#hello-sec'), words = $('.hero-t'), v = $('.hv', scene)
  const phone = matchMedia('(max-width: 760px)')
  let vis = true

  function pick() {
    const small = phone.matches, big = innerWidth * (devicePixelRatio || 1) > 1400
    v.poster = `${ART}${small ? 'hero-mist-phone' : 'hero-mist'}-start.webp`
    if (calm) return
    const src = `${ART}${small ? 'hero-mist-phone' : big ? 'hero-mist' : 'hero-mist-1280'}.mp4`
    if (v.dataset.src === src) return
    const at = v.currentTime || 0
    v.dataset.src = src
    v.src = src
    v.addEventListener('loadedmetadata', () => { if (at) v.currentTime = at % v.duration }, { once: true })
    if (vis) v.play().catch(() => {})
  }

  function fitFold() {
    if (phone.matches) {
      // phones: tuck the film's empty top sky under the button so more of the scene fits the first screen
      scene.style.marginTop = `${Math.round(10 - 0.2 * innerWidth / PAR)}px`
      return
    }
    // desktop: fit the whole film on the first screen where possible; the words may overlap only its faded top edge
    const H = innerWidth / AR, T = words.offsetHeight, avail = innerHeight - hero.offsetTop
    const top = Math.min(Math.max(avail - H, T - 0.1 * H), T - 0.03 * H)
    scene.style.marginTop = `${Math.round(top - T)}px`
  }

  pick()
  fitFold()
  addEventListener('resize', () => { pick(); fitFold() })
  document.fonts?.ready.then(fitFold)
  if (calm) return

  const resume = () => { if (vis && !document.hidden) v.play().catch(() => {}); else v.pause() }
  if ('IntersectionObserver' in window) new IntersectionObserver((es) => { vis = es[0].isIntersecting; resume() }).observe(scene)
  document.addEventListener('visibilitychange', resume)
}
