(function () {
  var IMG = { me: 'work/arvind-portrait.webp', w1: 'work/gcms-cover.webp', w2: 'work/checkout-cover.webp' }
  var ART = 'work/art/'
  var RESUME = 'work/arvind-sanker-resume.pdf'
  var EMAIL = 'arvindsanker11@gmail.com'
  var WA = '919894921627' // WhatsApp: country code + digits; used only inside the link
  var LINKS = [
    ['LinkedIn', 'https://www.linkedin.com/in/arvind-sanker-k-m-810762117/'],
    ['Medium', 'https://medium.com/@arvindsanker11'],
    ['X', 'https://x.com/sanker_arvind']
  ]
  var I = {
    arrow: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    out: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>'
  }
  var EXT = ' target="_blank" rel="noopener"'

  var P = [
    { url: 'https://www.figma.com/deck/ekIWiXMlcyLfg4REkVmmGI/Merchants-can-now-issue-gift-cards--in-under-a-minute?node-id=2-10&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1', name: 'Gift Card Operations', meta: '01 · Enterprise console · Product Designer II, 2023–26', title: 'Gift-card operations that merchants run themselves', out: '₹500 Cr+', outl: 'gift card GMV, up from ₹55 Cr. The target was ₹209 Cr.', img: 'w1', alt: 'Gift card orders dashboard with order detail drawers: generated, processing and failed', sum: 'Enterprise merchants relied on resellers, manual files and support loops to issue gift cards. I designed a self-serve console for ordering, tracking and support, and built its front end with Claude Code.' },
    { url: 'https://www.figma.com/deck/It31h46feVEQ7hR43btomy/Case-Study-%E2%80%94-Gift-Cards-on-Checkout?node-id=3-2&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1', name: 'Gift Cards on Checkout', meta: '02 · Razorpay Checkout · Product Designer II, 2023–26', title: 'Gift cards on checkout, when the balance isn\'t enough', out: '₹45 Cr+', outl: 'early GMV, beating the ₹38 Cr target.', img: 'w2', alt: 'Checkout on desktop with a gift card applied, and phone screens for adding a gift card and a successful payment', sum: 'Gift cards come in fixed values. Carts do not. I designed split payment, so a shopper pays the rest with UPI or a card in the same checkout.' }
  ]
  var STATS = [['5 lakh+', 'users in the super app'], ['1 lakh+', 'users onboarded to stocks after launch'], ['15+', 'components in the design system I built'], ['3', 'modules I lead, guiding one designer']]
  // recognition: [icon, title, where and when]
  var AWARDS = [
    ['cup', 'AI Hackathon, winner', 'Razorpay · 2025'],
    ['star', 'Multiplier award, twice', 'Razorpay · 2025 & 2026'],
    ['medal', 'Game Changer award', 'Razorpay · 2021'],
    ['ribbon', 'Rookie MVP', 'Razorpay']
  ]
  // skills, word for word from the résumé
  var SKILLS = [
    ['Design', ['Product design', 'User research', 'Usability testing', 'Interaction design', 'Design systems', 'Prototyping', 'Information architecture', 'Typography']],
    ['AI', ['Claude Code', 'Custom Claude skills', 'AI agent workflows', 'MCP integrations', 'Prompt and context engineering', 'AI-assisted prototyping', 'Human-in-the-loop review']]
  ]
  // career as a metro line, oldest stop first: [year, where, role]
  var ROUTE = [['2018', '1 yr 2 mos', 'Orita Sinclair', 'Graphic designer'], ['2019', '1 yr 11 mos', 'Simplilearn', 'Senior graphic and motion designer'], ['2021', '2 yrs 7 mos', 'Razorpay', 'Senior communication designer', 'Promoted 2022'], ['2023', '2 yrs 9 mos', 'Razorpay', 'Product Designer II, gift cards'], ['2026', since(2026, 7), 'Equiti Group', 'Senior product designer']]
  function since(y, m) {
    var d = new Date(), n = (d.getFullYear() - y) * 12 + d.getMonth() + 1 - m + 1, a = Math.floor(n / 12), b = n % 12
    if (n < 1) return 'Since ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1] + ' ' + y
    return (a ? a + (a > 1 ? ' yrs' : ' yr') : '') + (a && b ? ' ' : '') + (b ? b + (b > 1 ? ' mos' : ' mo') : '') + ' so far'
  }
  var H = [
    ['hob-kit', 'Weekday evenings', 'Football', 'I play on the left wing, and I have stuck with Manchester United through every high and every long season. Ronaldo is the greatest of all time, and I am always up for that argument.'],
    ['hob-pots', 'Every morning', 'A home turning green', 'I grow plants at home and I am a little crazy about it. A new leaf is a good day. They have taught me more patience than any deadline.'],
    ['hob-trip', 'Long weekends', 'Solo, then family', 'Before marriage I travelled solo. Now it is family trips, on the safer side of the map. Different pace, better company.'],
    ['hob-cam', 'Always rolling', 'Influencer, pending', 'I film everything on the road, planning to be a travel influencer. The footage is ready. The editor, also me, is busy. Maybe in future.']
  ]

  var $ = function (q, el) { return (el || document).querySelector(q) }, $$ = function (q, el) { return [].slice.call((el || document).querySelectorAll(q)) }
  var MARK = '<svg class="mark" aria-hidden="true" viewBox="0 0 64 64"><rect fill="#fff" stroke="#14161c" x="1" y="1" width="62" height="62" rx="14" stroke-width="2"/><path fill="#14161c" transform="translate(10.79 46.36) scale(0.0304 -0.0304)" d="M632.89892578125 110.36639404296875V125.032958984375L619.9323120117188 123.99951171875V725.66650390625Q619.9323120117188 805.099853515625 583.5657043457031 847.5831909179688Q547.1990966796875 890.0665283203125 479.13250732421875 890.0665283203125Q410.4658203125 890.0665283203125 376.16583251953125 859.1331481933594Q341.8658447265625 828.1997680664062 341.8658447265625 788.1997680664062V708.66650390625Q341.8658447265625 658.3665771484375 308.0825500488281 628.64990234375Q274.29925537109375 598.9332275390625 217.26605224609375 598.9332275390625Q171.06622314453125 598.9332275390625 144.86627197265625 623.8665161132812Q118.66632080078125 648.7998046875 118.66632080078125 694.3997802734375Q118.66632080078125 751.766357421875 164.24957275390625 806.4829406738281Q209.83282470703125 861.1995239257812 298.2993469238281 896.7994689941406Q386.765869140625 932.3994140625 515.0989990234375 932.3994140625Q683.2655029296875 932.3994140625 765.5654296875 861.4328002929688Q847.8653564453125 790.4661865234375 847.8653564453125 666.8662109375V138.93292236328125Q847.8653564453125 105.19952392578125 860.2153625488281 89.76617431640625Q872.5653686523438 74.33282470703125 892.898681640625 74.33282470703125Q913.8319702148438 74.33282470703125 926.21533203125 85.33282470703125Q938.5986938476562 96.33282470703125 944.2653198242188 113.1329345703125Q947.4319458007812 118.23291015625 951.1985778808594 121.34954833984375Q954.9652099609375 124.4661865234375 960.198486328125 124.4661865234375Q967.4984130859375 124.4661865234375 970.8983764648438 119.34957885742188Q974.29833984375 114.23297119140625 974.29833984375 105.133056640625Q974.29833984375 80.16650390625 955.348388671875 50.8665771484375Q936.3984375 21.566650390625 897.3984985351562 0.300018310546875Q858.3985595703125 -20.96661376953125 797.73193359375 -20.96661376953125Q718.1320190429688 -20.96661376953125 675.5154724121094 14.199981689453125Q632.89892578125 49.3665771484375 632.89892578125 110.36639404296875ZM72.599609375 201.533203125Q72.599609375 315.83306884765625 171.69943237304688 387.3163146972656Q270.79925537109375 458.799560546875 460.8658447265625 458.799560546875Q527.1325073242188 458.799560546875 576.2824096679688 446.5828857421875Q625.4323120117188 434.3662109375 664.332275390625 415.59954833984375L650.932373046875 380.066650390625Q613.6323852539062 396.79998779296875 574.4823913574219 406.9333190917969Q535.3323974609375 417.066650390625 488.13238525390625 417.066650390625Q401.09912109375 417.066650390625 353.2158508300781 369.3999328613281Q305.33258056640625 321.73321533203125 305.33258056640625 237.866455078125Q305.33258056640625 155.69970703125 347.61590576171875 111.649658203125Q389.89923095703125 67.599609375 457.132568359375 67.599609375Q510.86578369140625 67.599609375 561.6156921386719 92.0828857421875Q612.3656005859375 116.566162109375 647.4321899414062 161.66607666015625L663.5654296875 130.59979248046875Q612.3655395507812 57.63323974609375 527.0490112304688 18.216644287109375Q441.73248291015625 -21.199951171875 344.9326171875 -21.199951171875Q223.8660888671875 -21.199951171875 148.23284912109375 40.333343505859375Q72.599609375 101.86663818359375 72.599609375 201.533203125Z"/><circle cx="46.9" cy="43" r="5" fill="#2b3fe0"/></svg>'
  var COPY = matchMedia('(hover: hover) and (pointer: fine)').matches ? 'Click to copy' : 'Tap to copy'
  var NAV = [['work', 'Work'], ['about', 'About'], ['contact', 'Contact']]
  // the time in Bengaluru, e.g. "3:24 pm"
  function bglr() { try { return new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date()).toLowerCase() } catch (e) { return 'daytime' } }
  function lbl(t) { return '<p class="lbl">' + t + '</p>' }
  function caseStudy(p, i) {
    return '<article class="case" data-reveal>' +
      '<a class="case-fig" href="' + p.url + '"' + EXT + ' aria-label="Open the ' + p.name + ' case study (opens in a new tab)"><img src="' + IMG[p.img] + '" alt="' + p.alt + '" width="1600" height="1000" loading="lazy"></a>' +
      '<div class="case-t"><h3>' + p.title + '</h3><p class="sum">' + p.sum + '</p>' +
      '<a class="case-go" href="' + p.url + '"' + EXT + '>View case study <span aria-hidden="true">→</span></a></div></article>'
  }

  $('#app').innerHTML =
    '<a class="skip" href="#work">Skip to work</a>' +
    '<header class="top" id="top"><div class="top-in"><a class="name" href="#hello-sec">' + MARK + '<span>Arvind Sanker</span></a><nav aria-label="Sections">' +
      NAV.map(function (n) { return '<a href="#' + n[0] + '" data-nav="' + n[0] + '">' + n[1] + '</a>' }).join('') +
      '<a class="pill" href="' + RESUME + '"' + EXT + '>Résumé</a></nav></div></header>' +
    '<main>' +
    '<section class="hero" id="hello-sec" aria-label="Introduction"><div class="wrap hero-t">' +
      '<h1>I\u2019m Arvind. A senior product designer who <em>thinks in systems</em> and <em>builds with AI</em>.</h1>' +
      '<p class="lede">Now at Equiti Group, after five years at Razorpay.</p>' +
      '<div class="ctas"><a class="btn" href="#work"><span>See the work</span>' + I.arrow + '</a></div></div>' +
      '<div class="scene" id="scene" role="img" aria-label="Illustrated panorama of a Madurai temple tower, the Coimbatore hills and the Bengaluru skyline by a river. The sun sets behind the hills, the moon rises, and lamps come on along the temple, the bridge and the traffic under the metro.">' +
        '<video class="hv" muted playsinline preload="auto" disablepictureinpicture aria-hidden="true"></video><video class="hv" muted playsinline preload="auto" disablepictureinpicture aria-hidden="true"></video></div>' +
    '</section>' +
    '<section class="band" id="now" aria-labelledby="now-h"><div class="wrap">' + lbl('Now · Equiti Group · since July 2026') +
      '<div class="now-row"><h2 id="now-h" data-reveal>I own the stocks product in Equiti\'s trading super app.</h2><p data-reveal>Redesigned end to end.</p></div>' +
      '<div class="stats">' + STATS.map(function (s) { return '<div data-reveal><b>' + s[0] + '</b><span>' + s[1] + '</span></div>' }).join('') + '</div></div></section>' +
    '<section class="sec wrap" id="skills" aria-labelledby="sk-h">' + '<h2 id="sk-h" data-reveal>Skills</h2><div class="skills">' +
      SKILLS.map(function (s) { return '<div data-reveal><h3>' + s[0] + '</h3><ul>' + s[1].map(function (i) { return '<li>' + i + '</li>' }).join('') + '</ul></div>' }).join('') + '</div></section>' +
    '<section class="sec wrap" id="work" aria-labelledby="work-h">' + '<h2 id="work-h" data-reveal>Case studies</h2><div class="cases">' + P.map(caseStudy).join('') + '</div></section>' +
    '<section class="sec wrap" id="awards" aria-labelledby="aw-h">' + lbl('Recognition') + '<h2 id="aw-h" class="vh">Recognition</h2><ul class="awards">' +
      AWARDS.map(function (a) { return '<li data-reveal><img class="aw-art" src="' + ART + 'aw-' + a[0] + '.webp" alt="" width="720" height="535" loading="lazy"><b>' + a[1] + '</b><span>' + a[2] + '</span></li>' }).join('') + '</ul></section>' +
    '<section class="sec wrap" id="about" aria-labelledby="about-h">' + lbl('About') + '<h2 id="about-h" data-reveal>Bengaluru, by way of Coimbatore</h2><div class="about"><div class="story" data-reveal>' +
      '<p>I\'m a designer who likes working out how something should work before deciding how it should look. I studied computer applications and interaction design side by side, which is probably why I can\'t look at a screen without asking what the system behind it is doing.</p>' +
      '<p>I finished my MCA in Coimbatore and started as a graphic designer at Orita Sinclair in Bengaluru in 2018, then moved to Simplilearn. Those years kept me busy with brand, print, motion graphics and the odd hand-coded web page, and taught me to make things read clearly.</p>' +
      '<p>In 2021 I joined Razorpay and stayed for five years, working my way from how the products were communicated into the products themselves, with nine months as a Designer in Residence at 10kDesigners along the way.</p>' +
      '<p>I\'m at Equiti Group now.</p></div>' +
      '<figure class="polaroid"><img src="' + IMG.me + '" alt="Arvind Sanker" width="640" height="800" loading="lazy"><figcaption>Arvind, Bengaluru</figcaption></figure></div>' +
      '<div class="route" id="route"><p class="lbl">The route so far</p>' +
        '<div class="rw"><ol class="stops" aria-label="Career, oldest first">' + ROUTE.map(function (r, i) { var last = i === ROUTE.length - 1; return '<li style="--i:' + i + '"' + (last ? ' class="now" aria-current="step"' : '') + '><span class="yr">' + r[0] + '</span><span class="dur">' + r[1] + '</span><span class="dot" aria-hidden="true"></span><b>' + r[2] + '</b><span class="rl">' + r[3] + (r[4] ? '<em>' + r[4] + '</em>' : '') + (last ? '<i>Now</i>' : '') + '</span></li>' }).join('') + '</ol>' +
        '<img class="rt" src="' + ART + 'route-train.webp" alt="" width="568" height="83" aria-hidden="true"></div></div></section>' +
    '<section class="band" id="off" aria-labelledby="off-h"><div class="wrap">' + lbl('Off the clock') + '<h2 id="off-h" class="sm">When I\'m not designing</h2><ul class="hob">' +
      H.map(function (h) { return '<li data-reveal><img class="hob-art" src="' + ART + h[0] + '.webp" alt="" width="720" height="535" loading="lazy"><p class="when">' + h[1] + '</p><h3>' + h[2] + '</h3><p>' + h[3] + '</p></li>' }).join('') + '</ul></div></section>' +
    '</main>' +
    '<footer class="foot" id="contact" aria-labelledby="contact-h"><div class="wrap foot-in">' +
      '<div class="foot-h"><h2 id="contact-h">Say hello.</h2><p class="foot-note">Email reaches me fastest. I\'m in Bengaluru, where it\'s <span id="clock">' + bglr() + '</span> right now.</p></div>' +
      '<div class="reach">' +
        '<p class="reach-k">Write to me</p>' +
        '<p class="reach-mail"><a href="mailto:' + EMAIL + '">' + EMAIL + '</a><button class="copy" type="button" data-copy aria-label="Copy email address"><small aria-live="polite">' + COPY + '</small></button></p>' +
        '<ul class="elsewhere">' + (WA ? '<li><a href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Hi Arvind, I saw your portfolio') + '"' + EXT + '>WhatsApp<span aria-hidden="true">↗</span></a></li>' : '') +
          LINKS.map(function (l) { return '<li><a href="' + l[1] + '"' + EXT + '>' + l[0] + '<span aria-hidden="true">↗</span></a></li>' }).join('') + '</ul>' +
      '</div></div>' +
      '<div class="lake" id="lake"><div class="lake-in"><canvas class="lk" aria-hidden="true"></canvas><canvas class="lk-fx" aria-hidden="true"></canvas></div></div>' +
      '<p class="wrap lake-cap"><i>Cubbon Park at dusk.</i> ' + (matchMedia('(hover: hover)').matches ? 'Move over the water, or click a tree.' : 'Drag across the water, or tap a tree.') + '</p>' +
      '<div class="foot-b"><div class="wrap"><span>© 2026 Arvind Sanker</span><a href="#hello-sec">Back to top ↑</a></div></div></footer>'

  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  // Header gets a hairline once the page moves.
  var top = $('#top'), solid = false
  function head() { var s = scrollY > 8; if (s !== solid) { solid = s; top.classList.toggle('solid', s) } }
  addEventListener('scroll', head, { passive: true }); head()
  if ('IntersectionObserver' in window) {
    var links = $$('[data-nav]', top), cur = ''
    var navIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var id = { off: 'about', now: '', 'hello-sec': '' }[e.target.id]; if (id === undefined) id = e.target.id; if (id === cur) return; cur = id; links.forEach(function (l) { var on = l.getAttribute('data-nav') === id; l.classList.toggle('on', on); if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current') }) }) }, { rootMargin: '-40% 0px -55% 0px' })
    $$('#hello-sec, #now, #work, #about, #off, #contact').forEach(function (s) { navIO.observe(s) })
    var route = $('#route')
    if (!calm) new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { route.classList.add('go'); o.disconnect() } }, { threshold: .45 }).observe(route)
    else route.classList.add('done')
    if (!calm) {
      document.documentElement.classList.add('rv')
      var revIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); revIO.unobserve(e.target) } }) }, { rootMargin: '0px 0px -8% 0px', threshold: .12 })
      $$('[data-reveal]').forEach(function (el) { revIO.observe(el) })
    }
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-copy]'); if (!c) return
    var s = $('small', c), done = function (m) { s.textContent = m; setTimeout(function () { s.textContent = COPY }, 2000) }
    try { navigator.clipboard.writeText(EMAIL).then(function () { done('Copied') }, function () { done('Press and hold to copy') }) } catch (err) { done('Press and hold to copy') }
  })
  initScene(); initLake()
  setInterval(function () { var c = $('#clock'); if (c) c.textContent = bglr() }, 30000)

  // Run a frame loop only while its element is on screen and the tab is visible.
  function whileVisible(el, tick) {
    var on = false, vis = false, id = 0, last = 0
    function loop(t) { if (!on) return; id = requestAnimationFrame(loop); if (t - last < 30) return; var dt = Math.min((t - last) / 1000, .1); last = t; tick(t / 1000, dt) }
    function set() { var want = vis && !document.hidden; if (want === on) return; on = want; if (on) { last = performance.now(); id = requestAnimationFrame(loop) } else cancelAnimationFrame(id) }
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; set() }).observe(el)
    document.addEventListener('visibilitychange', set)
  }
  function loaded(img, fn) { if (img.complete && img.naturalWidth) fn(); else img.addEventListener('load', fn, { once: true }) }

  // Hero: a painted film of the three cities from sunset to moonrise, on an endless loop. Two copies of the film take turns:
  // as one reaches deep night, the other starts from morning on top of it and fades in, so dawn breaks while everything
  // keeps moving. The band above the film takes the colour of the sky you can see; the headline turns light as it darkens.
  function initScene() {
    var scene = $('#scene'); if (!scene) return
    var hero = $('#hello-sec'), ht = $('.hero-t'), vs = $$('.hv', scene), cur = vs[0], nxt = vs[1]
    var phone = matchMedia('(max-width: 760px)'), AR = 1920 / 824, PAR = 720 / 1280, FADE = 2.4
    var vis = true, k = 0, fading = false, flip = -1e4
    function pick() {
      var small = phone.matches, big = innerWidth * (devicePixelRatio || 1) > 1400
      var name = small ? 'hero-dusk-phone' : 'hero-dusk'
      cur.poster = ART + name + (calm ? '-end' : '-start') + '.webp'
      if (calm) return
      var src = ART + (small ? 'hero-dusk-phone' : big ? 'hero-dusk' : 'hero-dusk-1280') + '.mp4'
      if (cur.dataset.src === src) return
      var at = cur.currentTime || 0
      vs.forEach(function (v) { v.dataset.src = src; v.src = src })
      fading = false; k = 0; nxt.style.opacity = 0
      cur.addEventListener('loadedmetadata', function () { if (at) cur.currentTime = Math.min(at, cur.duration - FADE - .2) }, { once: true })
      if (vis) cur.play().catch(function () {})
    }
    // desktop: the whole film fits the first screen and the headline sits in its sky, never on the mountains
    function fitFold() {
      if (phone.matches) {
        // phones: the moon rises in the top-left of the sky; the film starts so the moon clears the button
        scene.style.marginTop = Math.round(10 - .083 * innerWidth / PAR) + 'px'
        return
      }
      var H = innerWidth / AR, T = ht.offsetHeight, avail = innerHeight - hero.offsetTop
      var top = Math.min(Math.max(avail - H, T - .22 * H), T - .08 * H)
      scene.style.marginTop = Math.round(top - T) + 'px'
    }
    // sample the top strip of what is on screen (both films, blended as they are) for the band's colour
    var cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true })
    cv.width = 8; cv.height = 1
    function strip(src, w, h, a) { cx.globalAlpha = a; cx.drawImage(src, 0, 0, w, Math.max(2, h * .02), 0, 0, 8, 1) }
    function paint(night) {
      var d = cx.getImageData(0, 0, 8, 1).data, r = 0, g = 0, b = 0
      for (var i = 0; i < 32; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2] }
      r = Math.round(r / 8); g = Math.round(g / 8); b = Math.round(b / 8)
      if (r + g + b < 12) return
      hero.style.setProperty('--sky', 'rgb(' + r + ',' + g + ',' + b + ')')
      if (night == null) {
        // switch the text only when the sky has clearly changed, and never twice within a few seconds
        var L = (.2126 * r + .7152 * g + .0722 * b) / 255, now = performance.now(), dark = hero.classList.contains('night')
        if (L < .02 || now - flip < 2600) return
        night = dark ? L < .55 : L < .42
        if (night !== dark) flip = now
      }
      hero.classList.toggle('night', night)
    }
    function sample() {
      if (!cur.videoWidth) return
      try {
        strip(cur, cur.videoWidth, cur.videoHeight, 1)
        if (k > 0 && nxt.videoWidth) strip(nxt, nxt.videoWidth, nxt.videoHeight, k)
        paint()
      } catch (e) {}
    }
    pick(); fitFold()
    addEventListener('resize', function () { pick(); fitFold() })
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitFold)
    if (calm) {
      var im = new Image(); im.onload = function () { strip(im, im.width, im.height, 1); paint(true) }
      im.src = cur.poster; return
    }
    function play(v) { v.play().catch(function () {}) }
    function tick() {
      requestAnimationFrame(tick)
      if (!vis || document.hidden || !cur.duration) return
      // deep night: start the next morning on top
      if (!fading && cur.currentTime >= cur.duration - FADE - .15) {
        fading = true; nxt.currentTime = 0; nxt.style.zIndex = 2; cur.style.zIndex = 1; play(nxt)
      }
      if (fading) {
        k = Math.min(1, nxt.currentTime / FADE)
        k = k * k * (3 - 2 * k)
        nxt.style.opacity = k
        if (nxt.currentTime >= FADE) {
          fading = false; k = 0
          var o = cur; cur = nxt; nxt = o
          nxt.pause(); nxt.style.opacity = 0; nxt.currentTime = 0
        }
      }
      sample()
    }
    cur.addEventListener('loadeddata', sample)
    requestAnimationFrame(tick)
    function resume() { if (vis && !document.hidden) { play(cur); if (fading) play(nxt) } else { cur.pause(); nxt.pause() } }
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; resume() }).observe(scene)
    document.addEventListener('visibilitychange', resume)
  }

  // Say hello: Cubbon Park at dusk, one painted panorama shown whole (never cropped). The pond's reflections ripple
  // under the pointer; trumpet flowers and rain-tree leaves fall now and then, more when you tap a tree, and float on the pond.
  function initLake() {
    var box = $('#lake'); if (!box) return
    var cv = $('.lk', box), fx = $('.lk-fx', box), img = new Image(), spr = new Image()
    img.src = ART + 'cubbon-pano.webp'; spr.src = ART + 'falling.webp'
    loaded(img, function () {
      if (calm) return
      var css = box.clientWidth, dpr = devicePixelRatio || 1
      var W = Math.round(Math.min(1920, Math.max(640, css * Math.min(dpr, 2)))), H = Math.round(W * img.naturalHeight / img.naturalWidth)
      cv.width = fx.width = W; cv.height = fx.height = H
      var s = document.createElement('canvas'); s.width = W; s.height = H
      var sc = s.getContext('2d', { willReadFrequently: true }); sc.drawImage(img, 0, 0, W, H)
      var base = sc.getImageData(0, 0, W, H).data, c = cv.getContext('2d'), f = fx.getContext('2d')
      var k = W / css * Math.max(.62, css / 1440)
      // where the pond starts in each column: the stone bank on the left sits lower
      var top = new Int16Array(W), Y = Math.round(H * .615)
      for (var x = 0; x < W; x++) { var u = x / W; top[x] = u < .29 ? Math.round(H * (.78 - (u / .29) * .165)) : Y }
      // where flowers and leaves can come from: pink blossom and green canopy above the bank
      var pinks = [], greens = []
      for (var y = Math.round(H * .06); y < Y - H * .08; y += 3) for (x = 0; x < W; x += 3) {
        var q = (y * W + x) * 4, r = base[q], g = base[q + 1], bl = base[q + 2]
        if (r > 175 && r - g > 45 && bl > g) pinks.push(x, y); else if (g > r + 6 && g > bl + 10 && g < 170) greens.push(x, y)
      }
      // The pond is seen at a low angle, so the ripple simulation runs on a grid that is
      // stretched in depth: a circle on the water reads as a flat ellipse on screen,
      // flatter and smaller towards the far bank, as it does to the eye.
      var WH = H - Y, SW = Math.ceil(W / 2), RM = new Float32Array(WH + 1), PP = new Float32Array(WH)
      for (var y0 = 0; y0 < WH; y0++) { var dd = y0 / WH; PP[y0] = .16 + .2 * dd; RM[y0 + 1] = RM[y0] + 1 / (2 * PP[y0]) }
      var SH = Math.ceil(RM[WH]) + 3, A = new Float32Array(SW * SH), B = new Float32Array(SW * SH)
      var GX = new Float32Array(SW * SH), GY = new Float32Array(SW * SH), out = c.createImageData(W, WH), o = out.data
      var R0 = new Int32Array(WH), RF = new Float32Array(WH)
      for (y0 = 0; y0 < WH; y0++) { R0[y0] = Math.min(SH - 3, RM[y0] | 0); RF[y0] = RM[y0] - R0[y0] }
      function drop(px, py, st, rad) {
        var yy = py - Y; if (yy < 0 || yy >= WH) return
        var cx = px / 2, cy = RM[yy] + 1; rad = rad || 2
        for (var j = -rad; j <= rad; j++) for (var i = -rad; i <= rad; i++) {
          var X = Math.round(cx) + i, Yw = Math.round(cy) + j; if (X < 1 || X >= SW - 1 || Yw < 1 || Yw >= SH - 1) continue
          var kk = 1 - Math.sqrt(i * i + j * j) / (rad + 1); if (kk > 0) A[Yw * SW + X] += st * kk * kk
        }
      }
      var splash = []
      function stone(x, y) {
        drop(x, y, 260, 3)
        setTimeout(function () { drop(x, y, -120, 2) }, 90)
        setTimeout(function () { drop(x, y, 70, 1) }, 260)
        var d = (y - Y) / WH, sc = (.5 + .7 * d) * k
        for (var n = 0; n < 14; n++) {
          var an = Math.random() * 6.3, sp = (18 + Math.random() * 34) * sc
          splash.push({ x: x, y: y, z: 0, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp * PP[Math.min(WH - 1, y - Y)] * 1.6, vz: (60 + Math.random() * 90) * sc, r: (.8 + Math.random() * 1.1) * sc, g: 260 * sc })
        }
      }
      var parts = [], amb = 0, fall = 1.5
      // sprite sheet: 4 x 3 cells of 160px. Flowers 0-7 (front/back pairs), leaves 8-11.
      var PAIR = [1, 0, 3, 2, 5, 4, 7, 6]
      function spawn(x, y, leafy, burst) {
        var cell = leafy ? 8 + ((Math.random() * 4) | 0) : (Math.random() * 8) | 0
        parts.push({
          x: x, y: y, delay: burst ? Math.random() * .5 : 0, age: 0, cell: cell, leaf: leafy,
          vt: (leafy ? 30 : 46) + Math.random() * 16, amp: leafy ? 26 + Math.random() * 22 : 8 + Math.random() * 8,
          w: leafy ? 2.2 + Math.random() * 1.4 : 1.4 + Math.random(), ph: Math.random() * 6.3, wind: 5 + Math.random() * 7,
          r: Math.random() * 6.3, vr: (Math.random() < .5 ? -1 : 1) * (leafy ? .6 : 1.6 + Math.random() * 1.6),
          fl: Math.random() * 6.3, vf: (Math.random() < .5 ? -1 : 1) * (leafy ? 3 + Math.random() * 3 : 1 + Math.random() * 1.5),
          s: (leafy ? 10 : 15) * (.8 + Math.random() * .45), land: Y + 4 + Math.random() * (H - Y - 8)
        })
        if (parts.length > 160) parts.splice(0, parts.length - 160)
      }
      function from(list) { var i = ((Math.random() * list.length / 2) | 0) * 2; return [list[i], list[i + 1]] }
      function step(t, dt) {
        var i, x, y
        for (y = 1; y < SH - 1; y++) for (x = 1; x < SW - 1; x++) {
          i = y * SW + x
          B[i] = ((A[i - 1] + A[i + 1] + A[i - SW] + A[i + SW]) / 2 - B[i]) * .978
        }
        var tmp = A; A = B; B = tmp
        for (i = SW; i < SW * (SH - 1); i++) { GX[i] = A[i + 1] - A[i - 1]; GY[i] = A[i + SW] - A[i - SW] }
        for (y = 0; y < WH; y++) {
          var sy = Y + y, d = y / WH, sw = Math.sin(sy * .32 + t * 1.6) * (.25 + d * 1.4)
          var r0 = R0[y] * SW, fr = RF[y], pp = PP[y], dsp = .35 + d * .5
          for (x = 0; x < W; x++) {
            var p = (y * W + x) * 4
            if (sy < top[x]) { o[p + 3] = 0; continue }
            var c0 = x >> 1, fc = (x & 1) * .5, a = r0 + c0, b = a + SW
            var gx = (GX[a] * (1 - fc) + GX[a + 1] * fc) * (1 - fr) + (GX[b] * (1 - fc) + GX[b + 1] * fc) * fr
            var gy = (GY[a] * (1 - fc) + GY[a + 1] * fc) * (1 - fr) + (GY[b] * (1 - fc) + GY[b + 1] * fc) * fr
            var tx = Math.min(W - 1, Math.max(0, Math.round(x + gx * dsp + sw))), ty = Math.min(H - 1, Math.max(top[x], Math.round(sy + gy * pp * dsp * 2.2)))
            // slopes tilted towards the viewer catch the sky; the far side of each ring goes darker
            var si = (ty * W + tx) * 4, sh = -gy * .55 * (.6 + d) + gx * .12
            o[p] = Math.min(255, base[si] + sh); o[p + 1] = Math.min(255, base[si + 1] + sh); o[p + 2] = Math.min(255, base[si + 2] + sh * 1.1); o[p + 3] = 255
          }
        }
        c.putImageData(out, 0, Y)
        // the pond stirs a little on its own
        amb -= dt; if (amb < 0) { amb = .6 + Math.random() * 1.2; drop((Math.random() * W) | 0, Y + 6 + ((Math.random() * (WH - 12)) | 0), 40, 1) }
        // now and then a flower or a leaf lets go
        fall -= dt; if (fall < 0) { fall = 1 + Math.random() * 1.8; var lf = Math.random() < .3, L = lf ? greens : pinks; if (L.length) { var at0 = from(L); spawn(at0[0], at0[1], lf) } }
        f.clearRect(0, 0, W, H)
        // a thrown stone throws up a crown of droplets that fall back onto the surface
        for (var m = splash.length - 1; m >= 0; m--) {
          var s2 = splash[m]; s2.vz -= s2.g * dt; s2.z += s2.vz * dt; s2.x += s2.vx * dt; s2.y += s2.vy * dt
          if (s2.z <= 0 && s2.vz < 0) { splash.splice(m, 1); drop(s2.x | 0, s2.y | 0, 14, 1); continue }
          f.globalAlpha = .85; f.fillStyle = '#eef3f7'; f.beginPath(); f.arc(s2.x, s2.y - s2.z, s2.r, 0, 6.3); f.fill()
        }
        f.globalAlpha = 1
        if (!spr.complete) return
        for (var n = parts.length - 1; n >= 0; n--) {
          var q = parts[n]
          if (q.delay > 0) { q.delay -= dt; continue }
          q.age += dt
          if (!q.floating) {
            var sw2 = Math.sin(q.age * q.w + q.ph)
            // leaves swing side to side and drop fastest through the middle of each swing; trumpet flowers spin as they drop
            q.x += (sw2 * q.amp + q.wind) * k * dt
            q.y += q.vt * k * (q.leaf ? .45 + .55 * Math.abs(Math.cos(q.age * q.w + q.ph)) : 1) * Math.min(1, q.age * 2) * dt
            q.r += (q.leaf ? sw2 * 1.4 : q.vr) * dt; q.fl += q.vf * dt
            var lx = Math.max(0, Math.min(W - 1, q.x | 0))
            if (q.y >= Math.max(top[lx], q.land)) { q.floating = true; q.life = 6 + Math.random() * 3; q.max = q.life; q.fl = 0; drop(lx, q.y | 0, 55, 1) }
          } else {
            q.life -= dt; if (q.life <= 0) { parts.splice(n, 1); continue }
            q.x += (4 + Math.sin(q.age * .7 + q.ph) * 3) * k * dt; q.y += .5 * k * dt; q.r += Math.sin(q.age * .5 + q.ph) * .12 * dt
          }
          var fl = Math.cos(q.fl), cell = q.cell
          if (fl < 0 && !q.leaf) cell = PAIR[cell]
          var sz = q.s * k, sx = (cell % 4) * 160, sy2 = ((cell / 4) | 0) * 160
          f.save(); f.translate(q.x, q.y)
          if (q.floating) {
            var fade = Math.min(1, q.life / (q.max * .5))
            f.globalAlpha = .3 * fade; f.fillStyle = '#1e2430'; f.beginPath(); f.ellipse(sz * .08, sz * .14, sz * .5, sz * .14, 0, 0, 6.3); f.fill()
            f.globalAlpha = fade; f.scale(1, .45); f.rotate(q.r)
          } else { f.rotate(q.r); f.scale(1, Math.max(.2, Math.abs(fl))) }
          f.drawImage(spr, sx, sy2, 160, 160, -sz / 2, -sz / 2, sz, sz)
          f.restore()
        }
      }
      function at(e) { var b = cv.getBoundingClientRect(); return [Math.round((e.clientX - b.left) / b.width * W), Math.round((e.clientY - b.top) / b.height * H)] }
      var lp = null
      box.addEventListener('pointermove', function (e) {
        var p = at(e)
        if (lp) { var sp = Math.min(Math.hypot(p[0] - lp[0], p[1] - lp[1]), 30); if (p[1] > Y && p[0] >= 0 && p[0] < W && p[1] < H && p[1] >= top[p[0]]) drop(p[0], p[1], 4 + sp * 2.2, 2) }
        lp = p
      })
      box.addEventListener('pointerleave', function () { lp = null })
      box.addEventListener('pointerdown', function (e) {
        var p = at(e), x = p[0], y = p[1]; if (x < 0 || x >= W || y < 0 || y >= H) return
        if (y >= top[x]) { stone(x, y); return }
        var np = 0, ng = 0, R = Math.round(W / 90)
        for (var j = -R; j <= R; j += 2) for (var i = -R; i <= R; i += 2) {
          var X = x + i, Yy = y + j; if (X < 0 || X >= W || Yy < 0 || Yy >= H) continue
          var kk = (Yy * W + X) * 4, r = base[kk], g = base[kk + 1], b = base[kk + 2]
          if (r > 160 && r - g > 35 && b > g) np++; else if (g > r + 4 && g > b + 8) ng++
        }
        if (np + ng < 4) return
        var leafy = ng > np, count = leafy ? 6 : 9
        for (var n = 0; n < count; n++) spawn(x + (Math.random() - .5) * W / 30, y + (Math.random() - .5) * H / 10, leafy, true)
      })
      whileVisible(box, step)
    })
  }
})()
