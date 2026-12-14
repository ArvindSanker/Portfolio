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
  var PROOF = [
    ['Builds', [['Responsive screen skill', 'A Claude Code skill that adapts one screen for web, tablet and mobile.'], ['Jira-to-Figma agent', 'Drafts small fixes from a ticket and prepares developer handoff.'], ['Gift card console front end', 'Built with Claude Code at Razorpay.']]],
    ['Thinks', [['Equiti\'s design system', 'Built from scratch: 15+ components, now used by the whole design team.'], ['Systems over screens', 'Program-based ordering and split payment both replaced workarounds with a model.'], ['Trained for both sides', 'A Master of Computer Applications and a diploma in interaction design.']]],
    ['Mentors', [['At Equiti', 'Lead design across 3 modules and guide a designer.'], ['10kDesigners', 'Designer in Residence for nine months.']]]
  ]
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
  var ROUTE = [['2015–18', 'Kumaraguru College', 'Master of Computer Applications'], ['2018', 'Orita Sinclair', 'Graphic designer, diploma in interaction design'], ['2019', 'Simplilearn', 'Senior graphic and motion designer'], ['2021', 'Razorpay', 'Senior communication designer'], ['2023', 'Razorpay', 'Product Designer II, gift cards'], ['2026', 'Equiti Group', 'Senior product designer']]
  var H = [
    ['hob-kit', 'Weekday evenings', 'Left wing, always', 'I play on the left wing and support Manchester United with more loyalty than sense. Ronaldo is the greatest, and yes, I will argue about it.'],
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
      '<h1>I\u2019m Arvind. A senior product designer who <em>thinks in systems</em>, <em>builds with AI</em> and <em>mentors designers</em>.</h1>' +
      '<p class="lede">Now at Equiti Group, after five years at Razorpay.</p>' +
      '<div class="ctas"><a class="btn" href="#work"><span>See the work</span>' + I.arrow + '</a><a class="txt" href="#contact">Say hello</a></div></div>' +
      '<div class="scene" id="scene" role="img" aria-label="Illustrated panorama: a Madurai temple tower, the Coimbatore hills and the Bengaluru skyline by a river, with a train on the bridge, a metro and drifting clouds"><div class="plate">' +
        '<img class="pl" src="' + ART + 'hero-plate.webp" width="1792" height="768" alt="" fetchpriority="high">' +
        '<div class="sky">' + [['c1', 1], ['c2', 2], ['c3', 1], ['c4', 2], ['c5', 3]].map(function (c) { return '<i class="cl ' + c[0] + '"><img src="' + ART + 'cloud-' + c[1] + '.webp" alt=""></i>' }).join('') + '</div>' +
        '<canvas class="water" width="1190" height="281"></canvas>' +
        '<div class="bridge"><img class="train" src="' + ART + 'train.webp" alt=""></div>' +
      '</div></div>' +
    '</section>' +
    '<section class="band" id="now" aria-labelledby="now-h"><div class="wrap">' + lbl('Now · Equiti Group · since July 2026') +
      '<div class="now-row"><h2 id="now-h" data-reveal>I own the stocks product in Equiti\'s trading super app.</h2><p data-reveal>Redesigned end to end.</p></div>' +
      '<div class="stats">' + STATS.map(function (s) { return '<div data-reveal><b>' + s[0] + '</b><span>' + s[1] + '</span></div>' }).join('') + '</div></div></section>' +
    '<section class="sec wrap" id="skills" aria-labelledby="sk-h">' + lbl('Skills') + '<h2 id="sk-h" data-reveal>What I work with</h2><div class="skills">' +
      SKILLS.map(function (s) { return '<div data-reveal><h3>' + s[0] + '</h3><ul>' + s[1].map(function (i) { return '<li>' + i + '</li>' }).join('') + '</ul></div>' }).join('') + '</div></section>' +
    '<section class="sec wrap" id="work" aria-labelledby="work-h">' + lbl('Selected work · Razorpay') + '<h2 id="work-h" data-reveal>Case studies</h2><div class="cases">' + P.map(caseStudy).join('') + '</div></section>' +
    '<section class="sec wrap" id="awards" aria-labelledby="aw-h">' + lbl('Recognition') + '<h2 id="aw-h" class="vh">Recognition</h2><ul class="awards">' +
      AWARDS.map(function (a) { return '<li data-reveal><img class="aw-art" src="' + ART + 'aw-' + a[0] + '.webp" alt="" width="720" height="535" loading="lazy"><b>' + a[1] + '</b><span>' + a[2] + '</span></li>' }).join('') + '</ul></section>' +
    '<section class="sec wrap" aria-labelledby="btm-h"><div class="proof">' + lbl('The proof behind the tagline') + '<h2 id="btm-h">Builds · thinks · mentors</h2><div class="proof-g">' +
      PROOF.map(function (p) { return '<div data-reveal><h3>' + p[0] + '</h3><ul>' + p[1].map(function (i) { return '<li><b>' + i[0] + '</b>' + i[1] + '</li>' }).join('') + '</ul></div>' }).join('') + '</div></div></section>' +
    '<section class="sec wrap" id="about" aria-labelledby="about-h">' + lbl('About') + '<h2 id="about-h" data-reveal>Bengaluru, by way of Coimbatore</h2><div class="about"><div class="story" data-reveal>' +
      '<p>I\'m a designer who likes working out how something should work before deciding how it should look. I studied computer applications and interaction design side by side, which is probably why I can\'t look at a screen without asking what the system behind it is doing.</p>' +
      '<p>I finished my MCA in Coimbatore and started as a graphic designer at Orita Sinclair in Bengaluru in 2018, then moved to Simplilearn. Those years kept me busy with brand, print, motion graphics and the odd hand-coded web page, and taught me to make things read clearly.</p>' +
      '<p>In 2021 I joined Razorpay and stayed for five years, working my way from how the products were communicated into the products themselves, with nine months as a Designer in Residence at 10kDesigners along the way.</p>' +
      '<p>I\'m at Equiti Group now.</p></div>' +
      '<figure class="polaroid"><span class="pin" aria-hidden="true"></span><img src="' + IMG.me + '" alt="Arvind Sanker" width="640" height="800" loading="lazy"><figcaption>Arvind, Bengaluru</figcaption></figure></div>' +
      '<div class="route" id="route"><p class="lbl">The route so far</p>' +
        '<div class="zones" aria-hidden="true"><span class="z1">Coimbatore</span><span class="z2">Bengaluru</span></div>' +
        '<div class="rw"><ol class="stops" aria-label="Career, oldest first">' + ROUTE.map(function (r, i) { var last = i === ROUTE.length - 1; return '<li style="--i:' + i + '"' + (last ? ' class="now" aria-current="step"' : '') + '><span class="yr">' + r[0] + '</span><span class="dot" aria-hidden="true"></span><b>' + r[1] + '</b><span class="rl">' + r[2] + (last ? '<i>Now</i>' : '') + '</span></li>' }).join('') + '</ol>' +
        '<img class="rt" src="' + ART + 'route-train.webp" alt="" width="568" height="83" aria-hidden="true"></div></div></section>' +
    '<section class="band" id="off" aria-labelledby="off-h"><div class="wrap">' + lbl('Off the clock') + '<h2 id="off-h" class="sm">When I\'m not designing</h2><ul class="hob">' +
      H.map(function (h) { return '<li data-reveal><img class="hob-art" src="' + ART + h[0] + '.webp" alt="" width="720" height="535" loading="lazy"><p class="when">' + h[1] + '</p><h3>' + h[2] + '</h3><p>' + h[3] + '</p></li>' }).join('') + '</ul></div></section>' +
    '</main>' +
    '<footer class="foot" id="contact" aria-labelledby="contact-h"><div class="wrap foot-in">' +
      '<div class="foot-h">' + lbl('Contact') + '<h2 id="contact-h">Say hello.</h2><p class="foot-note">Email reaches me fastest. I\'m in Bengaluru, where it\'s <span id="clock">' + bglr() + '</span> right now.</p></div>' +
      '<dl class="reach">' +
        '<div><dt>Email</dt><dd><button class="mail" type="button" data-copy>' + EMAIL + '<small aria-live="polite">' + COPY + '</small></button></dd></div>' +
        (WA ? '<div><dt>WhatsApp</dt><dd><a href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Hi Arvind, I saw your portfolio') + '"' + EXT + '>Send a message</a></dd></div>' : '') +
        '<div><dt>Elsewhere</dt><dd class="links">' + LINKS.map(function (l) { return '<a href="' + l[1] + '"' + EXT + '>' + l[0] + '</a>' }).join('<span aria-hidden="true">·</span>') + '</dd></div>' +
      '</dl></div>' +
      '<div class="lake" id="lake"><div class="lake-in"><canvas class="lk" aria-hidden="true"></canvas><canvas class="lk-fx" aria-hidden="true"></canvas></div></div>' +
      '<p class="wrap lake-cap"><i>A Bengaluru lake at dusk.</i> ' + (matchMedia('(hover: hover)').matches ? 'Move over the water, or click a tree.' : 'Drag across the water, or tap a tree.') + '</p>' +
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

  // Hero: the metro stands on the viaduct (painted in); the train and clouds move with CSS; the river shimmers on a canvas.
  function initScene() {
    var scene = $('#scene'); if (!scene) return
    // the panorama fills the rest of the first screen; the scene's height sizes and crops the painting (see .plate)
    if (window.ResizeObserver) new ResizeObserver(function (es) { scene.style.setProperty('--sh', es[0].contentRect.height + 'px') }).observe(scene)
  // desktop: the full painting fits the first screen; the headline overlaps as much plain sky as it needs (never past the mountains)
  var hero = $('#hello-sec'), ht = $('.hero-t')
  function fitFold() {
    if (innerWidth <= 760) { scene.style.marginTop = ''; return }
    var H = innerWidth * 768 / 1792, T = ht.offsetHeight, avail = innerHeight - hero.offsetTop
    var top = Math.min(Math.max(avail - H, T - .45 * H), T - .22 * H)
    scene.style.marginTop = Math.round(top - T) + 'px'
  }
  fitFold(); addEventListener('resize', fitFold)
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitFold)
    if (calm) { scene.classList.add('still'); return }
    new IntersectionObserver(function (es) { scene.classList.toggle('paused', !es[0].isIntersecting) }).observe(scene)
    var cv = $('.water', scene), ctx = cv.getContext('2d'), plate = $('.pl', scene), mask = new Image()
    mask.src = ART + 'hero-water.png'
    var W = 1190, H = 281, Y0 = 487
    loaded(plate, function () { loaded(mask, function () {
      scene.classList.add('live')
      whileVisible(scene, function (t) {
        ctx.globalCompositeOperation = 'source-over'
        ctx.clearRect(0, 0, W, H)
        for (var r = 0; r < H; r++) {
          var d = r / H, y = Y0 + r
          // small far ripples, wider near ones: two slow waves at different speeds
          var dx = Math.sin(y * .23 + t * 1.6) * (.4 + d * 2.4) + Math.sin(y * .061 - t * .7) * (.3 + d * 1.6)
          var dy = Math.sin(y * .5 + t * 2.1) * d * .9
          ctx.drawImage(plate, dx + 2, y + dy, W, 1, 0, r, W, 1)
        }
        // a soft band of light drifting across the surface
        var gx = ((t * 18) % (W + 600)) - 300, g = ctx.createLinearGradient(gx - 260, 0, gx + 260, 0)
        g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.07)'); g.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
        ctx.globalCompositeOperation = 'destination-in'
        ctx.drawImage(mask, 0, 0)
      })
    }) })
  }

  // Say hello: a lake at dusk you can play with. Ripples follow the pointer; tapping a tree drops petals or leaves.
  function initLake() {
    var box = $('#lake'); if (!box) return
    var cv = $('.lk', box), fx = $('.lk-fx', box), img = new Image()
    img.src = ART + 'lake.webp'
    img.addEventListener('load', function () {
      var big = box.clientWidth * (devicePixelRatio || 1) > 1300
      var W = big ? 1344 : 896, H = Math.round(W * 768 / 1792)
      cv.width = fx.width = W; cv.height = fx.height = H
      var c = cv.getContext('2d', { willReadFrequently: true }), f = fx.getContext('2d')
      c.drawImage(img, 0, 0, W, H)
      if (calm) return
      var base = c.getImageData(0, 0, W, H).data
      // where the water starts in each column: the stone bank on the left sits lower
      var top = new Int16Array(W), Y = Math.round(H * .595)
      for (var x = 0; x < W; x++) { var u = x / W; top[x] = u < .3 ? Math.round(H * (.69 - (u / .3) * .095)) : Y }
      var WH = H - Y, A = new Float32Array(W * WH), B = new Float32Array(W * WH), out = c.createImageData(W, WH), o = out.data
      function drop(px, py, s, rad) {
        var yy = py - Y; rad = rad || 2
        for (var j = -rad; j <= rad; j++) for (var i = -rad; i <= rad; i++) {
          var X = px + i, Yw = yy + j; if (X < 1 || X >= W - 1 || Yw < 1 || Yw >= WH - 1 || py + j < top[X]) continue
          var k = 1 - Math.sqrt(i * i + j * j) / (rad + 1); if (k > 0) A[Yw * W + X] += s * k
        }
      }
      var parts = [], amb = 0
      function step(t, dt) {
        // ripples: classic two-buffer wave
        for (var y = 1; y < WH - 1; y++) for (var x = 1; x < W - 1; x++) {
          var i = y * W + x
          B[i] = ((A[i - 1] + A[i + 1] + A[i - W] + A[i + W]) / 2 - B[i]) * .975
        }
        var tmp = A; A = B; B = tmp
        for (y = 0; y < WH; y++) {
          var sy = Y + y, d = y / WH, sw = Math.sin(sy * .35 + t * 1.8) * (.3 + d * 1.6)
          for (x = 0; x < W; x++) {
            var p = (y * W + x) * 4, si
            if (sy < top[x]) { si = (sy * W + x) * 4 }
            else {
              var j = y * W + x, ddx = x > 0 && x < W - 1 ? A[j - 1] - A[j + 1] : 0, ddy = y > 0 && y < WH - 1 ? A[j - W] - A[j + W] : 0
              var tx = Math.min(W - 1, Math.max(0, Math.round(x + ddx * .5 + sw))), ty = Math.min(H - 1, Math.max(top[x], Math.round(sy + ddy * .5)))
              si = (ty * W + tx) * 4
              var sh = ddx * .7
              o[p] = Math.min(255, base[si] + sh); o[p + 1] = Math.min(255, base[si + 1] + sh); o[p + 2] = Math.min(255, base[si + 2] + sh); o[p + 3] = 255
              continue
            }
            o[p] = base[si]; o[p + 1] = base[si + 1]; o[p + 2] = base[si + 2]; o[p + 3] = 255
          }
        }
        c.putImageData(out, 0, Y)
        // now and then the lake moves on its own
        amb -= dt; if (amb < 0) { amb = .5 + Math.random() * 1.2; drop((Math.random() * W) | 0, Y + 8 + ((Math.random() * (WH - 16)) | 0), 60, 1) }
        // petals and leaves: each one tumbles and swings like a real falling leaf, then floats and slowly sinks
        f.clearRect(0, 0, W, H)
        var k = W / 896
        for (var n = parts.length - 1; n >= 0; n--) {
          var q = parts[n]
          if (q.delay > 0) { q.delay -= dt; continue }
          q.age += dt
          if (!q.floating) {
            var sw = Math.sin(q.age * q.w + q.ph)
            // falling-leaf motion: drift sideways on each swing, drop fastest through the middle of the swing, slow at the ends
            q.x += (sw * q.amp + q.wind) * k * dt
            q.y += q.vt * k * (.45 + .55 * Math.abs(Math.cos(q.age * q.w + q.ph))) * Math.min(1, q.age * 2.5) * dt
            q.r = q.r0 + sw * .9; q.fl += q.vf * dt
            var lx = Math.max(0, Math.min(W - 1, q.x | 0))
            if (q.y >= Math.max(top[lx], q.land)) { q.floating = true; q.life = 5 + Math.random() * 2; q.max = q.life; q.fl = Math.random() < .5 ? 0 : Math.PI; drop(lx, q.y | 0, 90, 2) }
          } else {
            q.life -= dt; if (q.life <= 0) { parts.splice(n, 1); continue }
            q.x += (5 + Math.sin(q.age * .7 + q.ph) * 3) * k * dt; q.y += .6 * k * dt; q.r += Math.sin(q.age * .5 + q.ph) * .15 * dt
            q.fl = Math.round(q.fl / Math.PI) * Math.PI
          }
          var fl = Math.cos(q.fl), sc = Math.max(.14, Math.abs(fl)), back = fl < 0
          f.save()
          f.translate(q.x, q.y)
          if (q.floating) { // lying on the water: flatter, a soft shadow, and it sinks out of sight
            var fade = Math.min(1, q.life / (q.max * .55))
            f.globalAlpha = .28 * fade; f.fillStyle = '#2a2440'; f.beginPath(); f.ellipse(1.2 * k, 1.6 * k, q.s * 1.05, q.s * .32, q.r, 0, 6.3); f.fill()
            f.globalAlpha = fade; f.scale(1, .42); f.rotate(q.r)
          } else { f.rotate(q.r); f.scale(1, sc) }
          ;(q.leaf ? leaf : petal)(f, q.s, back ? q.c2 : q.c1, back ? q.c1 : q.c0)
          f.restore()
        }
      }
      // a tabebuia petal: narrow where it joined the flower, wide and soft at the tip, fine ink edge like the painting
      function petal(f, s, c1, c0) {
        var g = f.createLinearGradient(-s, 0, s, 0); g.addColorStop(0, c0); g.addColorStop(.55, c1); g.addColorStop(1, c1)
        f.beginPath(); f.moveTo(-s, 0)
        f.bezierCurveTo(-s * .55, -s * .38, s * .1, -s * .82, s * .78, -s * .5)
        f.bezierCurveTo(s * 1.12, -s * .28, s * 1.1, s * .3, s * .72, s * .48)
        f.bezierCurveTo(s * .1, s * .74, -s * .55, s * .34, -s, 0)
        f.fillStyle = g; f.fill()
        f.lineWidth = Math.max(.5, s * .08); f.strokeStyle = 'rgba(110,30,70,.38)'; f.stroke()
        f.lineWidth = Math.max(.4, s * .05); f.strokeStyle = 'rgba(150,50,95,.22)'
        f.beginPath(); f.moveTo(-s * .85, 0); f.quadraticCurveTo(0, -s * .05, s * .75, -s * .1); f.moveTo(-s * .6, 0); f.quadraticCurveTo(0, s * .2, s * .6, s * .3); f.stroke()
      }
      // a rain-tree leaflet: pointed oval, a midrib and a few side veins
      function leaf(f, s, c1, c0) {
        var g = f.createLinearGradient(0, -s * .5, 0, s * .5); g.addColorStop(0, c1); g.addColorStop(1, c0)
        f.beginPath(); f.moveTo(-s, 0)
        f.bezierCurveTo(-s * .45, -s * .62, s * .45, -s * .5, s * 1.05, 0)
        f.bezierCurveTo(s * .45, s * .5, -s * .45, s * .62, -s, 0)
        f.fillStyle = g; f.fill()
        f.lineWidth = Math.max(.5, s * .07); f.strokeStyle = 'rgba(30,50,15,.45)'; f.stroke()
        f.lineWidth = Math.max(.4, s * .05); f.strokeStyle = 'rgba(225,235,180,.55)'
        f.beginPath(); f.moveTo(-s * 1.15, 0); f.lineTo(s * .95, 0)
        for (var v = -.5; v <= .5; v += .33) { f.moveTo(s * v, 0); f.lineTo(s * (v + .28), -s * .3); f.moveTo(s * v, 0); f.lineTo(s * (v + .28), s * .3) }
        f.stroke()
      }
      function at(e) { var b = cv.getBoundingClientRect(); return [Math.round((e.clientX - b.left) / b.width * W), Math.round((e.clientY - b.top) / b.height * H)] }
      var lp = null
      box.addEventListener('pointermove', function (e) {
        var p = at(e)
        if (lp) { var sp = Math.min(Math.hypot(p[0] - lp[0], p[1] - lp[1]), 30); if (p[1] > Y && p[0] >= 0 && p[0] < W && p[1] >= top[p[0]]) drop(p[0], p[1], 6 + sp * 3, 3) }
        lp = p
      })
      box.addEventListener('pointerleave', function () { lp = null })
      box.addEventListener('pointerdown', function (e) {
        var p = at(e), x = p[0], y = p[1]; if (x < 0 || x >= W || y < 0 || y >= H) return
        if (y >= top[x]) { drop(x, y, 420, 4); return }
        // look at the area around the tap, so a branch or a gap between leaves still counts
        var np = 0, ng = 0, R = Math.round(W / 90)
        for (var j = -R; j <= R; j += 2) for (var i = -R; i <= R; i += 2) {
          var X = x + i, Yy = y + j; if (X < 0 || X >= W || Yy < 0 || Yy >= H) continue
          var k = (Yy * W + X) * 4, r = base[k], g = base[k + 1], b = base[k + 2]
          if (r > 140 && r - g > 25 && b > g) np++; else if (g >= r - 12 && g > b + 4 && g < 200 && !(r - g > 25)) ng++
        }
        if (np + ng < 4) return
        var pink = np >= ng, k0 = W / 896
        // petal colours: pale where it joined the flower, deeper pink at the tip, a darker back; leaves light on top, darker underneath
        var P = [['#fbe3ee', '#f2a3c4', '#d9799f'], ['#fde9f1', '#ec8fb6', '#cf6a95'], ['#f8dbe8', '#f5b3cf', '#de86ab']]
        var G = [['#a8a85a', '#7a8a3c', '#56632a'], ['#b8ae68', '#8d9446', '#646a31'], ['#9a9c50', '#6b7b34', '#4a5524']]
        var count = pink ? 11 : 8
        for (var n = 0; n < count; n++) {
          var cs = (pink ? P : G)[n % 3]
          parts.push({
            x: x + (Math.random() - .5) * W / 14, y: y + (Math.random() - .5) * W / 30, delay: n * .07 + Math.random() * .25, age: 0,
            vt: (pink ? 34 : 46) + Math.random() * 18, amp: 22 + Math.random() * 26, w: 2.2 + Math.random() * 1.6, ph: Math.random() * 6.3,
            wind: 6 + Math.random() * 8, r0: Math.random() * 6.3, r: 0, fl: Math.random() * 6.3, vf: (Math.random() < .5 ? -1 : 1) * (3 + Math.random() * 4),
            s: (pink ? 6.2 : 7) * k0 * (.75 + Math.random() * .5), c0: cs[0], c1: cs[1], c2: cs[2], leaf: !pink, land: Y + 6 + Math.random() * (H - Y - 12)
          })
        }
        if (parts.length > 220) parts.splice(0, parts.length - 220)
      })
      whileVisible(box, step)
    })
  }
})()
