export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/story' },
  { label: 'Menu', to: '/menu' },
  { label: 'Our Coffee', to: '/coffee' },
  { label: 'Contact', to: '/contact' },
];

export const contact = {
  address: '214 Weller Street, San Francisco, CA 94108',
  phone: '+1 (415) 555-0138',
  phoneHref: 'tel:+14155550138',
  email: 'hello@emberandbean.com',
  emailHref: 'mailto:hello@emberandbean.com',
  hours: [
    { days: 'Monday — Friday', time: '7:00 am — 6:00 pm' },
    { days: 'Saturday — Sunday', time: '8:00 am — 7:00 pm' },
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=214+Weller+Street+San+Francisco+CA',
};

export const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
  { label: 'X', href: 'https://x.com/', icon: 'twitter' },
];

export const craftStages = [
  {
    number: '01',
    title: 'Carefully Sourced',
    text: 'Only thoughtfully selected coffee beans make it into our blends.',
    detail:
      'We buy directly from twelve family farms across Ethiopia, Colombia and Guatemala. Every lot is cupped for sweetness and clarity before it earns a place in our roastery.',
    image: '/images/craft-origin.webp',
    alt: 'A small glass of coffee resting in warm sunlight and leaf shadows',
    meta: '12 partner farms · 3 continents',
  },
  {
    number: '02',
    title: 'Expertly Roasted',
    text: 'Every bean is roasted to bring out its unique character and flavour.',
    detail:
      'Our roaster works in small 12-kilo batches, listening for the first crack and adjusting the curve by hand. Each origin gets the roast it asks for — never a minute more.',
    image: '/images/craft-roast.webp',
    alt: 'A cup of espresso surrounded by freshly roasted coffee beans',
    meta: 'Small batch · Roasted in San Francisco',
  },
  {
    number: '03',
    title: 'Beautifully Brewed',
    text: 'Our baristas transform every blend into an exceptional coffee experience.',
    detail:
      'From a precise 28-second espresso to milk poured into a soft tulip, every cup is made to order. Our baristas train for six months before they pull a shot for you.',
    image: '/images/craft-brew.webp',
    alt: 'Steamed milk being poured into a cup of coffee to form latte art',
    meta: '28-second espresso · Poured by hand',
  },
];

export const reviews = [
  {
    quote:
      'The Signature Cappuccino is the best I have had outside of Milan. The room smells like toasted hazelnuts, the light is golden, and nobody rushes you out. It has become my Thursday ritual.',
    name: 'Isabella Moretti',
    role: 'Food writer · San Francisco',
    drink: 'Signature Cappuccino',
    initials: 'IM',
  },
  {
    quote:
      'I came in for a quick Americano and stayed for two hours. The baristas talk about the beans the way sommeliers talk about wine — and the coffee genuinely tastes like it.',
    name: 'Daniel Okafor',
    role: 'Architect & regular',
    drink: 'Classic Americano',
    initials: 'DO',
  },
  {
    quote:
      'Ember & Bean turned our Saturday mornings into something we look forward to all week. The Velvet Latte for me, a Caramel Macchiato for her, and the window seat. Pure joy.',
    name: 'Clara & James Whitmore',
    role: 'Neighbours since 2019',
    drink: 'Velvet Latte',
    initials: 'CW',
  },
];

export const storyTimeline = [
  {
    year: '2014',
    title: 'A single roaster, a rented garage',
    text: 'Mara and Elias Vale bought a second-hand drum roaster and began selling beans at the Ferry Plaza farmers market. The first batch sold out in forty minutes.',
  },
  {
    year: '2017',
    title: 'The Weller Street café opens',
    text: 'We built a warm, light-filled room around our roastery — walnut, travertine, brass and the smell of fresh coffee. It still feels like our living room.',
  },
  {
    year: '2021',
    title: 'Direct relationships, twelve farms',
    text: 'We began buying whole harvests directly from long-term partners in Ethiopia, Colombia and Guatemala, paying well above fair-trade minimums.',
  },
  {
    year: '2026',
    title: 'Still small, by design',
    text: 'Three cafés, one roastery and the same obsession: coffee that makes people slow down and stay a little longer.',
  },
];

export const roasts = [
  {
    id: 'roast-ember-house',
    name: 'Ember House Blend',
    origin: 'Brazil · Colombia · Ethiopia',
    roast: 'Medium',
    level: 3,
    price: 18.0,
    unit: '/ 250g',
    description:
      'Chocolate, toasted hazelnut and a bright lift of orange zest. The cup that started everything — sweet, rounded and made for milk.',
    notes: ['Dark chocolate', 'Hazelnut', 'Orange zest'],
    image: '/images/craft-roast.webp',
    tag: 'The original',
  },
  {
    id: 'roast-midnight',
    name: 'Midnight Ember',
    origin: 'Sumatra · Brazil',
    roast: 'Dark',
    level: 5,
    price: 20.0,
    unit: '/ 250g',
    description:
      'Slow-roasted for a deep, syrupy body. Molasses, smoked cocoa and black cherry — bold enough to stand up to cream.',
    notes: ['Molasses', 'Smoked cocoa', 'Black cherry'],
    image: '/images/product-cappuccino.webp',
    tag: 'Bold & velvety',
  },
  {
    id: 'roast-golden-hour',
    name: 'Golden Hour',
    origin: 'Yirgacheffe, Ethiopia',
    roast: 'Light',
    level: 1,
    price: 22.0,
    unit: '/ 250g',
    description:
      'Washed and sun-dried on raised beds. Jasmine, white peach and bergamot — luminous, tea-like and best enjoyed slowly.',
    notes: ['Jasmine', 'White peach', 'Bergamot'],
    image: '/images/craft-origin.webp',
    tag: 'Single origin',
  },
];

export const origins = [
  {
    country: 'Ethiopia',
    region: 'Yirgacheffe',
    altitude: '1,950 — 2,200 m',
    process: 'Washed',
    notes: 'Jasmine, white peach, bergamot',
    farms: 'Kochere smallholders',
  },
  {
    country: 'Colombia',
    region: 'Huila',
    altitude: '1,600 — 1,850 m',
    process: 'Sugarcane decaf',
    notes: 'Caramel, toasted almond, cocoa',
    farms: 'Finca La Esperanza',
  },
  {
    country: 'Guatemala',
    region: 'Antigua',
    altitude: '1,500 — 1,700 m',
    process: 'Natural',
    notes: 'Red apple, milk chocolate, clove',
    farms: 'Valle del Volcán',
  },
];

export const faqs = [
  {
    question: 'Do you take reservations?',
    answer:
      'We keep half of the café open for walk-ins and reserve a few window tables for groups of four or more. Send us a note at least 24 hours ahead and we will do our best to hold a table.',
  },
  {
    question: 'Can I order beans for delivery?',
    answer:
      'Yes. We roast every Tuesday and Friday and ship whole-bean bags across the United States within two business days. Add bags to your order from the menu and choose pickup or delivery at the counter.',
  },
  {
    question: 'Do you offer dairy alternatives?',
    answer:
      'Every drink can be made with oat, almond or soy milk at no extra charge. Our house oat milk is barista-strength and steams beautifully.',
  },
  {
    question: 'Is the café accessible?',
    answer:
      'The Weller Street entrance, seating area and restroom are step-free. Service dogs are always welcome, and large-print menus are available on request.',
  },
];
