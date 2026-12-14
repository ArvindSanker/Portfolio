(function () {
  var IMG = { me: 'work/arvind-portrait.webp', w1: 'work/gcms-cover.webp', w2: 'work/checkout-cover.webp', cities: 'work/three-cities.webp' }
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
    { url: 'https://www.figma.com/deck/ekIWiXMlcyLfg4REkVmmGI/Merchants-can-now-issue-gift-cards--in-under-a-minute?node-id=2-10&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1', name: 'Gift Card Operations', meta: '01 · Enterprise console · Product Designer II, 2023–26', title: 'Gift-card operations that merchants run themselves', out: '₹500 Cr+', outl: 'gift card GMV, up from ₹55 Cr. The target was ₹209 Cr.', img: 'w1', alt: 'Gift card orders dashboard with order detail drawers: generated, processing and failed', sum: 'Enterprise merchants relied on resellers, manual files and support loops to issue gift cards. I designed a self-serve console for ordering, tracking and support, and built its front end with Claude Code.', problem: 'One merchant made 14,518 API calls as a bulk-order workaround.', decision: 'Program-based ordering: pick a program, add denominations, review, place.', result: 'Ordering moved from resellers to merchants themselves, and GMV went well past the target.' },
    { url: 'https://www.figma.com/deck/It31h46feVEQ7hR43btomy/Case-Study-%E2%80%94-Gift-Cards-on-Checkout?node-id=3-2&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1', name: 'Gift Cards on Checkout', meta: '02 · Razorpay Checkout · Product Designer II, 2023–26', title: 'Gift cards on checkout, when the balance isn\'t enough', out: '₹45 Cr+', outl: 'early GMV, beating the ₹38 Cr target.', img: 'w2', alt: 'Checkout on desktop with a gift card applied, and phone screens for adding a gift card and a successful payment', sum: 'Gift cards come in fixed values. Carts do not. I designed split payment, so a shopper pays the rest with UPI or a card in the same checkout.', problem: 'When the balance fell short, there was no way to pay the difference.', decision: 'Split payment: apply the gift card, pay the rest with UPI or a card.', result: 'A gift card can now pay for any cart, whatever its balance.' }
  ]
  var STATS = [['5 lakh+', 'users in the super app'], ['1 lakh+', 'users onboarded to stocks after launch'], ['15+', 'components in the design system I built'], ['3', 'modules I lead, guiding one designer']]
  var PROOF = [
    ['Builds', [['Responsive screen skill', 'A Claude Code skill that adapts one screen for web, tablet and mobile.'], ['Jira-to-Figma agent', 'Drafts small fixes from a ticket and prepares developer handoff.'], ['Gift card console front end', 'Built with Claude Code at Razorpay.']]],
    ['Thinks', [['Equiti\'s design system', 'Built from scratch: 15+ components, now used by the whole design team.'], ['Systems over screens', 'Program-based ordering and split payment both replaced workarounds with a model.'], ['Trained for both sides', 'A Master of Computer Applications and a diploma in interaction design.']]],
    ['Mentors', [['At Equiti', 'Lead design across 3 modules and guide a designer.'], ['10kDesigners', 'Designer in Residence for nine months.'], ['Recognised at Razorpay', 'Game Changer and Rookie MVP awards.']]]
  ]
  var ROUTE = [['2015–18 · Coimbatore', 'MCA, Kumaraguru College of Technology'], ['2018 · Orita Sinclair', 'Graphic designer, and a diploma in user interaction design'], ['2019 · Simplilearn', 'Senior graphic and motion designer'], ['2021 · Razorpay', 'Senior communication designer, promoted in 2022'], ['2023 · Razorpay', 'Product Designer II, gift cards in EngageHQ'], ['2026 · Equiti Group', 'Senior product designer']]
  var H = [
    ['Weekday evenings', 'Left wing, always', 'I play on the left wing and support Manchester United with more loyalty than sense. Ronaldo is the greatest, and yes, I will argue about it.'],
    ['Every morning', 'A home turning green', 'I grow plants at home and I am a little crazy about it. A new leaf is a good day. They have taught me more patience than any deadline.'],
    ['Long weekends', 'Solo, then family', 'Before marriage I travelled solo. Now it is family trips, on the safer side of the map. Different pace, better company.'],
    ['Always rolling', 'Influencer, pending', 'I film everything on the road, planning to be a travel influencer. The footage is ready. The editor, also me, is busy. Maybe in future.']
  ]

  var $ = function (q, el) { return (el || document).querySelector(q) }, $$ = function (q, el) { return [].slice.call((el || document).querySelectorAll(q)) }
  var MARK = '<svg class="mark" aria-hidden="true" viewBox="0 0 64 64"><rect fill="#fff" stroke="#14161c" x="1" y="1" width="62" height="62" rx="14" stroke-width="2"/><path fill="#14161c" transform="translate(10.79 46.36) scale(0.0304 -0.0304)" d="M632.89892578125 110.36639404296875V125.032958984375L619.9323120117188 123.99951171875V725.66650390625Q619.9323120117188 805.099853515625 583.5657043457031 847.5831909179688Q547.1990966796875 890.0665283203125 479.13250732421875 890.0665283203125Q410.4658203125 890.0665283203125 376.16583251953125 859.1331481933594Q341.8658447265625 828.1997680664062 341.8658447265625 788.1997680664062V708.66650390625Q341.8658447265625 658.3665771484375 308.0825500488281 628.64990234375Q274.29925537109375 598.9332275390625 217.26605224609375 598.9332275390625Q171.06622314453125 598.9332275390625 144.86627197265625 623.8665161132812Q118.66632080078125 648.7998046875 118.66632080078125 694.3997802734375Q118.66632080078125 751.766357421875 164.24957275390625 806.4829406738281Q209.83282470703125 861.1995239257812 298.2993469238281 896.7994689941406Q386.765869140625 932.3994140625 515.0989990234375 932.3994140625Q683.2655029296875 932.3994140625 765.5654296875 861.4328002929688Q847.8653564453125 790.4661865234375 847.8653564453125 666.8662109375V138.93292236328125Q847.8653564453125 105.19952392578125 860.2153625488281 89.76617431640625Q872.5653686523438 74.33282470703125 892.898681640625 74.33282470703125Q913.8319702148438 74.33282470703125 926.21533203125 85.33282470703125Q938.5986938476562 96.33282470703125 944.2653198242188 113.1329345703125Q947.4319458007812 118.23291015625 951.1985778808594 121.34954833984375Q954.9652099609375 124.4661865234375 960.198486328125 124.4661865234375Q967.4984130859375 124.4661865234375 970.8983764648438 119.34957885742188Q974.29833984375 114.23297119140625 974.29833984375 105.133056640625Q974.29833984375 80.16650390625 955.348388671875 50.8665771484375Q936.3984375 21.566650390625 897.3984985351562 0.300018310546875Q858.3985595703125 -20.96661376953125 797.73193359375 -20.96661376953125Q718.1320190429688 -20.96661376953125 675.5154724121094 14.199981689453125Q632.89892578125 49.3665771484375 632.89892578125 110.36639404296875ZM72.599609375 201.533203125Q72.599609375 315.83306884765625 171.69943237304688 387.3163146972656Q270.79925537109375 458.799560546875 460.8658447265625 458.799560546875Q527.1325073242188 458.799560546875 576.2824096679688 446.5828857421875Q625.4323120117188 434.3662109375 664.332275390625 415.59954833984375L650.932373046875 380.066650390625Q613.6323852539062 396.79998779296875 574.4823913574219 406.9333190917969Q535.3323974609375 417.066650390625 488.13238525390625 417.066650390625Q401.09912109375 417.066650390625 353.2158508300781 369.3999328613281Q305.33258056640625 321.73321533203125 305.33258056640625 237.866455078125Q305.33258056640625 155.69970703125 347.61590576171875 111.649658203125Q389.89923095703125 67.599609375 457.132568359375 67.599609375Q510.86578369140625 67.599609375 561.6156921386719 92.0828857421875Q612.3656005859375 116.566162109375 647.4321899414062 161.66607666015625L663.5654296875 130.59979248046875Q612.3655395507812 57.63323974609375 527.0490112304688 18.216644287109375Q441.73248291015625 -21.199951171875 344.9326171875 -21.199951171875Q223.8660888671875 -21.199951171875 148.23284912109375 40.333343505859375Q72.599609375 101.86663818359375 72.599609375 201.533203125Z"/><circle cx="46.9" cy="43" r="5" fill="#2b3fe0"/></svg>'
  var COPY = matchMedia('(hover: hover) and (pointer: fine)').matches ? 'Click to copy' : 'Tap to copy'
  var NAV = [['work', 'Work'], ['about', 'About'], ['contact', 'Contact']]
  function lbl(t) { return '<p class="lbl">' + t + '</p>' }
  function caseStudy(p, i) {
    return '<article class="case' + (i % 2 ? ' flip' : '') + '" data-reveal>' +
      '<a class="case-fig" href="' + p.url + '"' + EXT + ' aria-label="Open the ' + p.name + ' case study (opens in a new tab)"><img src="' + IMG[p.img] + '" alt="' + p.alt + '" width="1600" height="1000" loading="lazy"></a>' +
      '<div class="case-t"><p class="meta">' + p.meta + '</p><h3>' + p.title + '</h3>' +
      '<p class="stat"><b>' + p.out + '</b><span>' + p.outl + '</span></p><p class="sum">' + p.sum + '</p>' +
      '<dl class="pdr"><dt>Problem</dt><dd>' + p.problem + '</dd><dt>Decision</dt><dd>' + p.decision + '</dd><dt>Result</dt><dd>' + p.result + '</dd></dl>' +
      '<a class="btn" href="' + p.url + '"' + EXT + '><span>Read the case study</span>' + I.out + '</a></div></article>'
  }

  $('#app').innerHTML =
    '<a class="skip" href="#work">Skip to work</a>' +
    '<header class="top" id="top"><div class="top-in"><a class="name" href="#hello-sec">' + MARK + '<span>Arvind Sanker</span></a><nav aria-label="Sections">' +
      NAV.map(function (n) { return '<a href="#' + n[0] + '" data-nav="' + n[0] + '">' + n[1] + '</a>' }).join('') +
      '<a class="pill" href="' + RESUME + '"' + EXT + '>Résumé</a></nav></div></header>' +
    '<main>' +
    '<section class="hero" id="hello-sec" aria-label="Introduction"><div class="wrap hero-t">' +
      '<p class="kicker"><b>Arvind Sanker</b> · builds · thinks · mentors</p>' +
      '<h1>Senior product designer at Equiti. <em>Five years at Razorpay.</em></h1>' +
      '<p class="lede">I build my own AI tools, think in systems and mentor other designers. Bengaluru.</p>' +
      '<div class="ctas"><a class="btn" href="#work"><span>See the work</span>' + I.arrow + '</a><a class="btn ghost" href="' + RESUME + '"' + EXT + '>Résumé (PDF)</a><a class="txt" href="#contact">Say hello</a></div></div>' +
      '<div class="cities" role="img" aria-label="Cobalt porcelain-style panorama of three South Indian cities"><i style="--o:.22;--h:100%;--x:30%;--d:16"></i><i style="--o:.45;--h:88%;--x:70%;--d:34"></i><i style="--o:1;--h:76%;--x:50%;--d:60"></i></div>' +
    '</section>' +
    '<section class="band" id="now" aria-labelledby="now-h"><div class="wrap">' + lbl('Now · Equiti Group · since July 2026') +
      '<div class="now-row"><h2 id="now-h" data-reveal>I own the stocks product in Equiti\'s trading super app.</h2><p data-reveal>Redesigned end to end. The screens are under NDA, so I\'m happy to walk you through them on a call.</p></div>' +
      '<div class="stats">' + STATS.map(function (s) { return '<div data-reveal><b>' + s[0] + '</b><span>' + s[1] + '</span></div>' }).join('') + '</div></div></section>' +
    '<section class="sec wrap" id="work" aria-labelledby="work-h">' + lbl('Selected work · Razorpay') + '<h2 id="work-h" data-reveal>Two projects, both past their targets</h2><div class="cases">' + P.map(caseStudy).join('') + '</div></section>' +
    '<section class="sec wrap" aria-labelledby="btm-h"><div class="proof">' + lbl('The proof behind the tagline') + '<h2 id="btm-h">Builds · thinks · mentors</h2><div class="proof-g">' +
      PROOF.map(function (p) { return '<div data-reveal><h3>' + p[0] + '</h3><ul>' + p[1].map(function (i) { return '<li><b>' + i[0] + '</b>' + i[1] + '</li>' }).join('') + '</ul></div>' }).join('') + '</div></div></section>' +
    '<section class="sec wrap" id="about" aria-labelledby="about-h">' + lbl('About') + '<h2 id="about-h" data-reveal>Bengaluru, by way of Coimbatore</h2><div class="about"><div class="story" data-reveal>' +
      '<p>I\'m a designer who likes working out how something should work before deciding how it should look. I studied computer applications and interaction design side by side, which is probably why I can\'t look at a screen without asking what the system behind it is doing.</p>' +
      '<p>I finished my MCA in Coimbatore and started as a graphic designer at Orita Sinclair in Bengaluru in 2018, then moved to Simplilearn. Those years kept me busy with brand, print, motion graphics and the odd hand-coded web page, and taught me to make things read clearly.</p>' +
      '<p>In 2021 I joined Razorpay and stayed for five years, working my way from how the products were communicated into the products themselves, with nine months as a Designer in Residence at 10kDesigners along the way.</p>' +
      '<p>I\'m at Equiti Group now.</p></div>' +
      '<div class="side"><div class="route" id="route"><ol aria-label="Career">' + ROUTE.map(function (r, i) { return '<li style="--i:' + i + '"><b>' + r[0] + '</b>' + r[1] + '</li>' }).join('') + '</ol></div>' +
      '<figure class="polaroid"><span class="pin" aria-hidden="true"></span><img src="' + IMG.me + '" alt="Arvind Sanker" width="640" height="800" loading="lazy"><figcaption>Arvind, Bengaluru</figcaption></figure></div></div></section>' +
    '<section class="band" id="off" aria-labelledby="off-h"><div class="wrap">' + lbl('Off the clock') + '<h2 id="off-h" class="sm">When I\'m not designing</h2><ul class="hob">' +
      H.map(function (h) { return '<li data-reveal><p class="when">' + h[0] + '</p><h3>' + h[1] + '</h3><p>' + h[2] + '</p></li>' }).join('') + '</ul></div></section>' +
    '</main>' +
    '<footer class="foot" id="contact" aria-labelledby="contact-h"><div class="wrap foot-in"><div>' + lbl('Contact') + '<h2 id="contact-h">Say hello.</h2></div>' +
      '<div class="reach"><button class="mail" type="button" data-copy>' + EMAIL + '<small aria-live="polite">' + COPY + '</small></button>' +
      (WA ? '<a class="wa" href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Hi Arvind, I saw your portfolio') + '"' + EXT + '>Message on WhatsApp' + I.out + '</a>' : '') +
      '<p class="links"><a href="' + RESUME + '"' + EXT + '>Résumé' + I.out + '</a>' + LINKS.map(function (l) { return '<a href="' + l[1] + '"' + EXT + '>' + l[0] + I.out + '</a>' }).join('') + '</p></div></div>' +
      '<div class="foot-b"><div class="wrap"><span>© 2026 Arvind Sanker</span><span>Bengaluru</span></div></div></footer>'

  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  // The one signature effect: the three-cities panorama moves in three depths with the cursor.
  var hero = $('#hello-sec'), layers = $$('.cities i'), raf = 0
  if (!calm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hero.addEventListener('mousemove', function (e) {
      var x = e.clientX / innerWidth - .5; cancelAnimationFrame(raf)
      raf = requestAnimationFrame(function () { layers.forEach(function (l) { l.style.transform = 'translate3d(' + (-x * l.style.getPropertyValue('--d')) + 'px,0,0)' }) })
    })
    hero.addEventListener('mouseleave', function () { layers.forEach(function (l) { l.style.transform = '' }) })
  }
  // Header gets a hairline once the page moves.
  var top = $('#top'), solid = false
  function head() { var s = scrollY > 8; if (s !== solid) { solid = s; top.classList.toggle('solid', s) } }
  addEventListener('scroll', head, { passive: true }); head()
  if ('IntersectionObserver' in window) {
    var links = $$('[data-nav]', top), cur = ''
    var navIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var id = { off: 'about', now: '', 'hello-sec': '' }[e.target.id]; if (id === undefined) id = e.target.id; if (id === cur) return; cur = id; links.forEach(function (l) { var on = l.getAttribute('data-nav') === id; l.classList.toggle('on', on); if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current') }) }) }, { rootMargin: '-40% 0px -55% 0px' })
    $$('#hello-sec, #now, #work, #about, #off, #contact').forEach(function (s) { navIO.observe(s) })
    var route = $('#route')
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { route.classList.add('on'); o.disconnect() } }, { threshold: .3 }).observe(route)
    if (!calm) {
      document.documentElement.classList.add('rv')
      var revIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); revIO.unobserve(e.target) } }) }, { rootMargin: '0px 0px -8% 0px', threshold: .12 })
      $$('[data-reveal]').forEach(function (el) { revIO.observe(el) })
    }
  } else $('#route').classList.add('on')
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-copy]'); if (!c) return
    var s = $('small', c), done = function (m) { s.textContent = m; setTimeout(function () { s.textContent = COPY }, 2000) }
    try { navigator.clipboard.writeText(EMAIL).then(function () { done('Copied') }, function () { done('Press and hold to copy') }) } catch (err) { done('Press and hold to copy') }
  })
})()
