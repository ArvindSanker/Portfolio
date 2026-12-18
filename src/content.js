// Everything the page says lives here, so copy changes never touch the code that draws it.
// Strings may contain HTML entities (&nbsp;) and are written into the page as markup.

export const ART = 'work/art/'
export const IMG = { me: 'work/arvind-portrait.webp', w1: 'work/gcms-cover.webp', w2: 'work/checkout-cover.webp' }
export const RESUME = 'work/arvind-sanker-resume.pdf'
export const EMAIL = 'arvindsanker11@gmail.com'
export const WHATSAPP = '919894921627' // country code + digits; used only inside the wa.me link
export const WHATSAPP_TEXT = 'Hi Arvind, I saw your portfolio'

export const LINKS = [
  ['LinkedIn', 'https://www.linkedin.com/in/arvind-sanker-k-m-810762117/'],
  ['Medium', 'https://medium.com/@arvindsanker11'],
  ['X', 'https://x.com/sanker_arvind'],
]

export const NAV = [['work', 'Work'], ['about', 'About'], ['contact', 'Contact']]

export const HERO = {
  title: 'I’m Arvind. I design for the moments when <em>money changes hands.</em>',
  lede: 'I’m a senior product designer at Equiti Group, where I design tools for stock traders. Before that, I spent five years at Razorpay.',
  scene: 'Illustrated panorama of a Madurai temple tower, the Coimbatore hills and the Bengaluru skyline by a river. Morning mist rolls in over the river and through the hills, then slowly clears.',
}

export const NOW_AT = 'Equiti Group · since July 2026'
// [label, sentence]; the first row is the lead
export const NOW = [
  ['Stocks', 'I’m redesigning how people invest in stocks within Equiti’s trading app, which serves over 500,000 people.'],
  ['Design system', 'I built Equiti’s design system from scratch. The whole design team now uses its 15+ components.'],
]

export const APPROACH = [
  ['Designing for the exceptions', 'What happens when a gift card covers only part of an order? I designed checkout so shoppers can see what’s left to pay and choose how to cover it.'],
  ['Making order status clear', 'Merchants needed to know which gift card orders were still processing and which had failed. I designed the order details and used Claude Code to help build the console’s front end.'],
]

export const CASES = [
  {
    url: 'https://www.figma.com/deck/ekIWiXMlcyLfg4REkVmmGI/Merchants-can-now-issue-gift-cards--in-under-a-minute?node-id=2-10&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
    name: 'Gift Card Operations',
    title: 'Gift card issuance went from weeks to under a minute',
    category: 'Merchant tools',
    img: 'w1',
    alt: 'Gift card orders dashboard with order detail drawers: generated, processing and failed',
    sum: 'I designed a self-service console so merchants could issue and track gift cards without waiting on a reseller.',
  },
  {
    url: 'https://www.figma.com/deck/It31h46feVEQ7hR43btomy/Case-Study-%E2%80%94-Gift-Cards-on-Checkout?node-id=3-2&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
    name: 'Gift Cards on Checkout',
    title: 'When a gift card covers only part of the bill',
    category: 'Checkout',
    img: 'w2',
    alt: 'Checkout on desktop with a gift card applied, and phone screens for adding a gift card and a successful payment',
    sum: 'Gift cards come in fixed values. Carts do not. I designed a split payment flow so shoppers could pay the balance by UPI or card.',
  },
]

// [art, title, where and when]
export const AWARDS = [
  ['cup', 'AI Hackathon, winner', 'Razorpay · 2025'],
  ['star', 'Multiplier award, twice', 'Razorpay · 2025 &amp; 2026'],
  ['medal', 'Game Changer award', 'Razorpay · 2021'],
  ['ribbon', 'Rookie MVP', 'Razorpay'],
]

export const ABOUT = {
  title: 'Bengaluru, by way of Coimbatore',
  story: [
    'I’m a designer who likes working out how something should work before deciding how it should look. I studied computer applications and interaction design side by side, which is probably why I can’t look at a screen without asking what the system behind it is doing.',
    'I finished my MCA in Coimbatore and started as a graphic designer at Orita Sinclair in Bengaluru in 2018, then moved to Simplilearn. Those years kept me busy with brand, print, motion graphics and the odd hand-coded web page, and taught me to make things read clearly.',
    'In 2021 I joined Razorpay and stayed for five years, working my way from how the products were communicated into the products themselves, with nine months as a Designer in Residence at 10kDesigners along the way.',
    'I’m at Equiti Group now.',
  ],
}

// career as a metro line, oldest stop first. `since` marks the current job: its duration is worked out live.
export const ROUTE = [
  { year: '2018', dur: '1 yr 2 mos', where: 'Orita Sinclair', role: 'Graphic designer' },
  { year: '2019', dur: '1 yr 11 mos', where: 'Simplilearn', role: 'Senior graphic and motion designer' },
  { year: '2021', dur: '2 yrs 7 mos', where: 'Razorpay', role: 'Senior communication designer', note: 'Promoted 2022' },
  { year: '2023', dur: '2 yrs 9 mos', where: 'Razorpay', role: 'Product Designer II, gift cards' },
  { year: '2026', since: [2026, 7], where: 'Equiti Group', role: 'Senior product designer' },
]

// [art, when, title, text]
export const HOBBIES = [
  ['hob-kit', 'Weekday evenings', 'Football', 'I play on the left wing, and I have stuck with Manchester United through every high and every long season. Ronaldo is the greatest of all time, and I am always up for that argument.'],
  ['hob-pots', 'Every morning', 'A home turning green', 'I grow plants at home and I am a little crazy about it. A new leaf is a good day. They have taught me more patience than any deadline.'],
  ['hob-trip', 'Long weekends', 'Solo, then family', 'Before marriage I travelled solo. Now it is family trips, on the safer side of the map. Different pace, better company.'],
  ['hob-cam', 'Always rolling', 'Influencer, pending', 'I film everything on the road, planning to be a travel influencer. The footage is ready. The editor, also me, is busy. Maybe in future.'],
]
