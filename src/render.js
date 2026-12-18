import * as C from './content.js'
import { since, bengaluruTime, attr } from './format.js'
import { MARK } from './mark.js'

const EXT = ' target="_blank" rel="noopener"'
const ARROW = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16m-6-6 6 6 6-6"/></svg>'
const map = (list, fn) => list.map(fn).join('')

export const copyLabel = (finePointer) => (finePointer ? 'Click to copy' : 'Tap to copy')

function header() {
  const menu = '<button class="menu-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="sections"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 8h20M2 16h20"/></svg></button>'
  return `<header class="top" id="top"><div class="top-in"><a class="name" href="#hello-sec">${MARK}<span>Arvind Sanker</span></a>` +
    `<nav aria-label="Sections">${menu}<div id="sections">${map(C.NAV, ([id, label]) => `<a href="#${id}" data-nav="${id}">${label}</a>`)}` +
    `</div><a class="pill" href="${C.RESUME}"${EXT}>Résumé</a></nav></div></header>`
}

function hero() {
  return '<section class="hero" id="hello-sec" aria-label="Introduction"><div class="wrap hero-t">' +
    `<h1>${C.HERO.title}</h1><p class="lede">${C.HERO.lede}</p>` +
    `<div class="ctas"><a class="btn" href="#work"><span>See the work</span>${ARROW}</a></div></div>` +
    `<div class="scene" id="scene" role="img" aria-label="${attr(C.HERO.scene)}">` +
    '<video class="hv" muted loop playsinline preload="auto" disablepictureinpicture aria-hidden="true"></video></div></section>'
}

function now() {
  return '<section class="band" id="now" aria-labelledby="now-h"><div class="wrap">' +
    `<p class="now-k"><span>Now</span><span class="now-at">${C.NOW_AT}</span></p><h2 id="now-h" class="vh">Now</h2>` +
    `<dl class="now-list">${map(C.NOW, ([k, v], i) => `<div data-reveal${i ? '' : ' class="lead"'}><dt>${k}</dt><dd>${v}</dd></div>`)}</dl></div></section>`
}

function skills() {
  return '<section class="sec wrap" id="skills" aria-labelledby="sk-h"><h2 id="sk-h" data-reveal>How I work</h2><div class="skills">' +
    map(C.APPROACH, ([title, body]) => `<div data-reveal><h3>${title}</h3><p>${body}</p></div>`) +
    '</div></section>'
}

function caseStudy(p) {
  return '<article class="case" data-reveal>' +
    `<div class="case-fig"><img src="${C.IMG[p.img]}" alt="${attr(p.alt)}" width="1600" height="1000" loading="lazy"></div>` +
    `<div class="case-t"><div class="case-meta"><span>Razorpay · ${p.category}</span>` +
    `<a class="case-go" href="${attr(p.url)}"${EXT} aria-label="View case study in Figma – ${attr(p.name)} (opens in a new tab)">View in Figma <span aria-hidden="true">↗</span></a></div>` +
    `<h3>${p.title}</h3><p class="sum">${p.sum}</p></div></article>`
}

function work() {
  return `<section class="sec wrap" id="work" aria-labelledby="work-h"><h2 id="work-h" data-reveal>Selected work</h2><div class="cases">${map(C.CASES, caseStudy)}</div></section>`
}

function awards() {
  return '<section class="sec wrap" id="awards" aria-labelledby="aw-h"><p class="lbl">Recognition</p><h2 id="aw-h" class="vh">Recognition</h2><ul class="awards">' +
    map(C.AWARDS, ([art, title, when]) => `<li data-reveal><img class="aw-art" src="${C.ART}aw-${art}.webp" alt="" width="720" height="535" loading="lazy"><b>${title}</b><span>${when}</span></li>`) +
    '</ul></section>'
}

function stop(r, i, date) {
  const last = i === C.ROUTE.length - 1
  const dur = r.since ? since(r.since[0], r.since[1], date) : r.dur
  return `<li style="--i:${i}"${last ? ' class="now" aria-current="step"' : ''}><span class="yr">${r.year}</span><span class="dur">${dur}</span>` +
    `<span class="dot" aria-hidden="true"></span><b>${r.where}</b><span class="rl">${r.role}${r.note ? `<em>${r.note}</em>` : ''}${last ? '<i>Now</i>' : ''}</span></li>`
}

function about(date) {
  return `<section class="sec wrap" id="about" aria-labelledby="about-h"><p class="lbl">About</p><h2 id="about-h" data-reveal>${C.ABOUT.title}</h2>` +
    `<div class="about"><div class="story" data-reveal>${map(C.ABOUT.story, (p) => `<p>${p}</p>`)}</div>` +
    `<figure class="polaroid"><img src="${C.IMG.me}" alt="Arvind Sanker" width="640" height="800" loading="lazy"><figcaption>Arvind, Bengaluru</figcaption></figure></div>` +
    '<div class="route" id="route"><p class="lbl">The route so far</p>' +
    `<div class="rw"><ol class="stops" aria-label="Career, oldest first">${map(C.ROUTE, (r, i) => stop(r, i, date))}</ol>` +
    `</div></div></section>`
}

function off() {
  return '<section class="band" id="off" aria-labelledby="off-h"><div class="wrap"><p class="lbl">Off the clock</p><h2 id="off-h" class="sm">When I’m not designing</h2><ul class="hob">' +
    map(C.HOBBIES, ([art, when, title, text]) => `<li data-reveal><img class="hob-art" src="${C.ART}${art}.webp" alt="" width="720" height="535" loading="lazy"><p class="when">${when}</p><h3>${title}</h3><p>${text}</p></li>`) +
    '</ul></div></section>'
}

function footer({ finePointer, hover, date }) {
  const arrow = '<span aria-hidden="true">↗</span>'
  const wa = C.WHATSAPP ? `<li><a href="https://wa.me/${C.WHATSAPP}?text=${encodeURIComponent(C.WHATSAPP_TEXT)}"${EXT}>WhatsApp${arrow}</a></li>` : ''
  return '<footer class="foot" id="contact" aria-labelledby="contact-h"><div class="wrap foot-in">' +
    `<div class="foot-h"><h2 id="contact-h">Say hello.</h2><p class="foot-note">Email reaches me fastest. I’m in Bengaluru, where it’s <span id="clock">${bengaluruTime(date)}</span> right now.</p></div>` +
    '<div class="reach"><p class="reach-k">Write to me</p>' +
    `<p class="reach-mail"><a href="mailto:${C.EMAIL}">${C.EMAIL}</a><button class="copy" type="button" data-copy aria-label="Copy email address"><small aria-live="polite">${copyLabel(finePointer)}</small></button></p>` +
    `<ul class="elsewhere">${wa}${map(C.LINKS, ([name, url]) => `<li><a href="${attr(url)}"${EXT}>${name}${arrow}</a></li>`)}</ul></div></div>` +
    '<div class="lake" id="lake"><div class="lake-in"><canvas class="lk" aria-hidden="true"></canvas><canvas class="lk-fx" aria-hidden="true"></canvas></div></div>' +
    `<p class="wrap lake-cap"><i>Cubbon Park at dusk.</i> ${hover ? 'Move over the water, or click a tree.' : 'Drag across the water, or tap a tree.'}</p>` +
    `<div class="foot-b"><div class="wrap"><span>© ${date.getFullYear()} Arvind Sanker</span><a href="#hello-sec">Back to top ↑</a></div></div></footer>`
}

// The whole page. `env` says what the device can do; `date` is injectable for tests.
export function renderPage({ finePointer = true, hover = true, date = new Date() } = {}) {
  return '<a class="skip" href="#work">Skip to work</a>' + header() +
    `<main>${hero()}${work()}${now()}${skills()}${awards()}${about(date)}${off()}</main>` +
    footer({ finePointer, hover, date })
}
