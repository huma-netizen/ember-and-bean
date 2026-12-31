export const categories = [
  { id: 'all', label: 'All' },
  { id: 'signatures', label: 'Signatures' },
  { id: 'espresso', label: 'Espresso' },
  { id: 'slow-brews', label: 'Slow Brews' },
  { id: 'beans', label: 'Beans' },
];

export const menuItems = [
  {
    id: 'signature-cappuccino',
    name: 'Signature Cappuccino',
    category: 'signatures',
    price: 6.5,
    description: 'Rich espresso with silky steamed milk and delicate foam.',
    longDescription:
      'Our house espresso meets milk folded to a velvet microfoam and finished with a dusting of single-origin cocoa. Balanced, comforting and unmistakably ours.',
    notes: ['Dark chocolate', 'Toasted hazelnut', 'Silky foam'],
    tag: 'House favourite',
    image: '/images/product-cappuccino.webp',
    featured: true,
  },
  {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    category: 'signatures',
    price: 7.25,
    description: 'Smooth espresso layered with creamy milk and caramel.',
    longDescription:
      'A slow pour of espresso over chilled, lightly sweetened milk, finished with our house-made burnt caramel. Each layer is meant to be stirred, sipped and savoured.',
    notes: ['Burnt caramel', 'Madagascar vanilla', 'Creamy finish'],
    tag: 'Guest favourite',
    image: '/images/product-caramel.webp',
    featured: true,
  },
  {
    id: 'velvet-latte',
    name: 'Velvet Latte',
    category: 'signatures',
    price: 6.75,
    description: 'A beautifully balanced blend of espresso and velvety milk.',
    longDescription:
      'Two ristretto shots and gently textured whole milk, poured into a soft tulip. Rich without weight, sweet without sugar — the cup we make when we want to slow down.',
    notes: ['Cocoa', 'Brown butter', 'Steamed milk'],
    tag: 'Barista pick',
    image: '/images/product-latte.webp',
    featured: true,
  },
  {
    id: 'classic-americano',
    name: 'Classic Americano',
    category: 'signatures',
    price: 5.25,
    description: 'Bold espresso with a clean, smooth finish.',
    longDescription:
      'A double shot of our Ember house blend lengthened with hot filtered water. Bright citrus top notes give way to a long cocoa finish. Simple, precise, timeless.',
    notes: ['Cocoa nib', 'Blood orange', 'Clean finish'],
    tag: 'Timeless',
    image: '/images/product-americano.webp',
    featured: true,
  },
  {
    id: 'double-espresso',
    name: 'Double Espresso',
    category: 'espresso',
    price: 4.25,
    description: 'Two ristretto shots pulled to a syrupy, sweet finish.',
    longDescription:
      'Our Ember house blend, ground to order and pulled short for a dense, caramel-coloured crema. A small cup with a long, warming finish.',
    notes: ['Caramel', 'Cocoa', 'Dried cherry'],
    image: '/images/menu-top.webp',
  },
  {
    id: 'honey-cortado',
    name: 'Honey Cortado',
    category: 'espresso',
    price: 5.5,
    description: 'Equal parts espresso and steamed milk, touched with wildflower honey.',
    longDescription:
      'A Basque-style cortado sweetened with a thread of wildflower honey and cut with silky steamed milk. Small, warm and perfectly proportioned.',
    notes: ['Wildflower honey', 'Almond', 'Cocoa'],
    image: '/images/story-pour.webp',
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    category: 'espresso',
    price: 5.75,
    description: 'Ristretto shots under a thin layer of glossy microfoam.',
    longDescription:
      'Australian in spirit, San Francisco in character. Two ristretto shots and whole milk stretched thin, so the coffee stays front and centre.',
    notes: ['Roasted hazelnut', 'Cream', 'Cocoa'],
    image: '/images/product-latte.webp',
  },
  {
    id: 'spanish-latte',
    name: 'Spanish Latte',
    category: 'espresso',
    price: 6.25,
    description: 'Espresso, steamed milk and a ribbon of condensed milk.',
    longDescription:
      'A nostalgic, sweeter latte built on our Ember espresso. Condensed milk is whisked into steamed milk for a rich, custard-like body.',
    notes: ['Vanilla custard', 'Caramel', 'Cocoa'],
    image: '/images/product-caramel.webp',
  },
  {
    id: 'single-origin-pour-over',
    name: 'Single-Origin Pour Over',
    category: 'slow-brews',
    price: 6.5,
    description: 'Hand-poured to order. Ask your barista for today’s origin.',
    longDescription:
      'One cup, brewed by hand over four slow pours. Rotating single origins are chosen for clarity and character. Allow a few extra minutes — it is worth it.',
    notes: ['Jasmine', 'Bergamot', 'Stone fruit'],
    tag: 'Rotating origin',
    image: '/images/craft-pour.webp',
  },
  {
    id: 'slow-drip-cold-brew',
    name: 'Slow-Drip Cold Brew',
    category: 'slow-brews',
    price: 6.0,
    description: 'Steeped for 18 hours. Smooth, chocolatey and naturally sweet.',
    longDescription:
      'Coarse-ground Ember blend steeped cold for 18 hours, then filtered twice. Low in acidity, high in cocoa and caramel.',
    notes: ['Dark chocolate', 'Molasses', 'Plum'],
    image: '/images/coffee-flatlay.webp',
  },
  {
    id: 'yirgacheffe-chemex',
    name: 'Yirgacheffe Chemex',
    category: 'slow-brews',
    price: 7.0,
    description: 'A bright, floral brew for two, brewed in a glass Chemex.',
    longDescription:
      'Our washed Ethiopian Yirgacheffe, brewed clean and bright in a Chemex. Tea-like body with lifted floral aromatics — made to be shared.',
    notes: ['White peach', 'Jasmine', 'Black tea'],
    image: '/images/craft-origin.webp',
  },
  {
    id: 'oat-cream-cold-brew',
    name: 'Oat Cream Cold Brew',
    category: 'slow-brews',
    price: 6.75,
    description: 'Slow-drip cold brew crowned with vanilla oat cream.',
    longDescription:
      'Our 18-hour cold brew topped with a softly whipped oat cream and a pinch of sea salt. Plant-based, indulgent and refreshing.',
    notes: ['Vanilla', 'Oat', 'Sea salt'],
    tag: 'Plant-based',
    image: '/images/product-caramel.webp',
  },
  {
    id: 'ember-house-blend',
    name: 'Ember House Blend',
    category: 'beans',
    price: 18.0,
    unit: '/ 250g',
    description: 'Chocolate, hazelnut and orange zest. Our everyday espresso.',
    longDescription:
      'The blend that started it all. Brazil, Colombia and a touch of washed Ethiopia, roasted medium for a sweet, rounded cup that loves milk.',
    notes: ['Dark chocolate', 'Hazelnut', 'Orange zest'],
    tag: 'Whole bean',
    image: '/images/craft-roast.webp',
  },
  {
    id: 'midnight-ember',
    name: 'Midnight Ember',
    category: 'beans',
    price: 20.0,
    unit: '/ 250g',
    description: 'A deep, velvety dark roast with molasses and smoked cocoa.',
    longDescription:
      'Roasted longer and slower for a bolder, syrupy cup. Midnight Ember shines as espresso, moka or a rich cold brew.',
    notes: ['Molasses', 'Smoked cocoa', 'Black cherry'],
    tag: 'Dark roast',
    image: '/images/product-cappuccino.webp',
  },
  {
    id: 'golden-hour',
    name: 'Golden Hour',
    category: 'beans',
    price: 22.0,
    unit: '/ 250g',
    description: 'A luminous washed Ethiopian roast with jasmine and peach.',
    longDescription:
      'A light roast from smallholder farms in Yirgacheffe. Delicate, floral and juicy — our favourite for pour-over and filter.',
    notes: ['Jasmine', 'White peach', 'Bergamot'],
    tag: 'Light roast',
    image: '/images/craft-origin.webp',
  },
  {
    id: 'decaf-afterglow',
    name: 'Decaf Afterglow',
    category: 'beans',
    price: 19.0,
    unit: '/ 250g',
    description: 'Sugarcane-decaf Colombian with caramel and toasted almond.',
    longDescription:
      'All the warmth, none of the caffeine. A balanced Colombian decaf with a soft caramel sweetness and a clean, nutty finish.',
    notes: ['Caramel', 'Toasted almond', 'Cocoa'],
    tag: 'Swiss water decaf',
    image: '/images/craft-pour.webp',
  },
];

export const featuredProducts = menuItems.filter((item) => item.featured);

export const formatPrice = (price, unit = '') =>
  `$${price.toFixed(2)}${unit ? ` ${unit}` : ''}`;
