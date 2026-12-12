export type MenuCategory = 'Starters' | 'Mains' | 'Sides' | 'Desserts & Drinks';
export type DietaryTag = 'Vegetarian' | 'Gluten-Free';
export type ContactTopic =
  | 'General Inquiry'
  | 'Table Reservation'
  | 'Private Dining'
  | 'Allergies & Menu';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  dietary: DietaryTag[];
  pairingNote: string;
  featuredImage?: string;
  imageAlt?: string;
}

export interface HoursRow {
  days: string;
  service: string;
  hours: string;
}

export interface GuestQuote {
  quote: string;
  name: string;
  role: string;
  organization: string;
}

export const RESTAURANT_IMAGES = {
  heroTable: '/src/assets/images/hero_bistro_table_1797055198210.jpg',
  hearthKitchen: '/src/assets/images/kitchen_wood_hearth_1797055199950.jpg',
  trout: '/src/assets/images/dish_charred_trout_1797055195903.jpg',
  tartine: '/src/assets/images/dish_mushroom_tartine_1797055198437.jpg',
  pannaCotta: '/src/assets/images/dish_honey_panna_cotta_1797055200837.jpg',
} as const;

export const RESTAURANT_INFO = {
  name: 'Alder & Salt',
  neighborhood: 'Buckman Neighborhood · Portland',
  streetAddress: '418 SE Maple Street',
  cityStateZip: 'Portland, OR 97214',
  phone: '(503) 555-0148',
  email: 'hello@alderandsalt.example',
  seatingNote:
    'Walk-ins are always welcome at our 10-seat oak counter. Covered garden patio tables open daily, weather permitting.',
  parkingNote:
    'Free 2-hour street parking along SE Maple and SE 5th Ave. Bike racks sit directly beside the front courtyard.',
};

export const HOURS_SCHEDULE: HoursRow[] = [
  { days: 'Tuesday – Thursday', service: 'Dinner', hours: '5:00 PM – 9:30 PM' },
  { days: 'Friday – Saturday', service: 'Dinner', hours: '5:00 PM – 10:30 PM' },
  { days: 'Saturday – Sunday', service: 'Brunch', hours: '10:00 AM – 2:30 PM' },
  { days: 'Sunday', service: 'Dinner', hours: '5:00 PM – 9:00 PM' },
  { days: 'Monday', service: 'Closed', hours: 'Resting the hearth' },
];

export const MENU_CATEGORIES: Array<'All' | MenuCategory> = [
  'All',
  'Starters',
  'Mains',
  'Sides',
  'Desserts & Drinks',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'mushroom-tartine',
    name: 'Wild Chanterelle & Maitake Tartine',
    category: 'Starters',
    price: 16,
    description:
      'Wood-roasted Oregon mushrooms over 36-hour country sourdough, whipped sheep milk ricotta, lemon thyme, and coastal flaky salt.',
    dietary: ['Vegetarian'],
    pairingNote: 'Pairs naturally with our Willamette Valley dry Riesling or crisp sparkling cider.',
    featuredImage: RESTAURANT_IMAGES.tartine,
    imageAlt:
      'Wild chanterelle and maitake mushroom tartine on charred sourdough with whipped ricotta and fresh thyme',
  },
  {
    id: 'wood-fired-sourdough',
    name: 'Hearth Sourdough & Cultured Herb Butter',
    category: 'Starters',
    price: 9,
    description:
      'Thick-cut house levain blistered in the oak oven, served warm with whipped chive butter and smoked sea salt.',
    dietary: ['Vegetarian'],
    pairingNote: 'Baked each afternoon at 3:30 PM from organic stone-milled red fife wheat.',
  },
  {
    id: 'little-gem-salad',
    name: 'Charred Little Gem & Shaved Fennel',
    category: 'Starters',
    price: 14,
    description:
      'Crisp farm greens, breakfast radish, toasted hazelnuts, aged goat gouda, and Meyer lemon vinaigrette.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    pairingNote: 'Sourced daily from Gathering Together Farm; available dairy-free upon request.',
  },
  {
    id: 'smoked-clam-chowder',
    name: 'Netarts Bay Smoked Clam Broth',
    category: 'Starters',
    price: 17,
    description:
      'Manila clams steamed over alder embers with fingerling potatoes, leeks, tarragon oil, and grilled sourdough crust.',
    dietary: [],
    pairingNote: 'Can be prepared gluten-free without the sourdough toast.',
  },
  {
    id: 'charred-rainbow-trout',
    name: 'Oak-Seared Rainbow Trout',
    category: 'Mains',
    price: 29,
    description:
      'Crispy-skin local fillet, charred broccolini, blistered lemon, fried capers, and cold-pressed parsley oil.',
    dietary: ['Gluten-Free'],
    pairingNote: 'Crisp skin roasted in cast iron directly on the hearth deck; pairs well with Pinot Gris.',
    featuredImage: RESTAURANT_IMAGES.trout,
    imageAlt:
      'Oak-seared rainbow trout with crispy skin, charred broccolini, blistered lemon, and herb oil on stoneware',
  },
  {
    id: 'half-roasted-chicken',
    name: 'Half Pasture-Raised Hearth Chicken',
    category: 'Mains',
    price: 28,
    description:
      'Brined in apple cider and rosemary, roasted over white oak with caramelized shallots and natural pan jus.',
    dietary: ['Gluten-Free'],
    pairingNote: 'Our longest-running neighborhood staple—allow 25 minutes from the wood oven.',
  },
  {
    id: 'winter-squash-agnolotti',
    name: 'Delicata Squash & Sage Agnolotti',
    category: 'Mains',
    price: 24,
    description:
      'Handmade egg pasta filled with roasted squash and mascarpone, brown butter, crisp sage leaves, and toasted pumpkin seeds.',
    dietary: ['Vegetarian'],
    pairingNote: 'Rolled fresh every morning; rich yet balanced with a touch of cider vinegar.',
  },
  {
    id: 'bavette-steak',
    name: 'Grilled Grass-Fed Bavette Steak',
    category: 'Mains',
    price: 34,
    description:
      '8 oz Oregon pasture-raised cut cooked medium-rare over oak coals, green peppercorn butter, and charred scallions.',
    dietary: ['Gluten-Free'],
    pairingNote: 'Sliced to share or enjoy solo; pairs cleanly with Columbia Gorge Syrah.',
  },
  {
    id: 'roasted-carrots',
    name: 'Ember-Roasted Heirloom Carrots',
    category: 'Sides',
    price: 11,
    description:
      'Sweet winter carrots charred in the hearth with spiced Greek yogurt, dill fronds, and toasted sesame.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    pairingNote: 'Great to share alongside the trout or hearth chicken.',
  },
  {
    id: 'duck-fat-potatoes',
    name: 'Crispy Smashed Fingerling Potatoes',
    category: 'Sides',
    price: 10,
    description:
      'Golden smashed fingerlings finished with roasted garlic, rosemary salt, and lemon aioli.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    pairingNote: 'Cooked in cold-pressed sunflower oil so the entire table can share.',
  },
  {
    id: 'blistered-broccolini',
    name: 'Wood-Fired Broccolini & Chili Oil',
    category: 'Sides',
    price: 11,
    description:
      'Tender stems charred at high heat with Calabrian chili oil, toasted breadcrumbs, and shaved pecorino.',
    dietary: ['Vegetarian'],
    pairingNote: 'Omit breadcrumbs for a gluten-free preparation.',
  },
  {
    id: 'honey-panna-cotta',
    name: 'Wildflower Honey & Roasted Fig Panna Cotta',
    category: 'Desserts & Drinks',
    price: 12,
    description:
      'Silky sweet-cream custard infused with local clover honey, caramelized figs, crushed pistachios, and fresh thyme.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    pairingNote: 'Light, floral finish; pairs wonderfully with decaf espresso or amaro.',
    featuredImage: RESTAURANT_IMAGES.pannaCotta,
    imageAlt:
      'Wildflower honey panna cotta topped with caramelized figs, crushed green pistachios, and fresh thyme in a stoneware bowl',
  },
  {
    id: 'dark-chocolate-torte',
    name: 'Flourless Dark Chocolate & Olive Oil Torte',
    category: 'Desserts & Drinks',
    price: 13,
    description:
      '70% single-origin dark chocolate baked until fudgy, served with lightly salted crème fraîche.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    pairingNote: 'Intense cocoa notes balanced by cool, tangy cultured cream.',
  },
  {
    id: 'house-shrub-spritz',
    name: 'Blackberry & Rosemary Shrub Spritz',
    category: 'Desserts & Drinks',
    price: 8,
    description:
      'House-fermented Oregon blackberry vinegar, fresh rosemary syrup, and mineral sparkling water (zero proof).',
    dietary: ['Vegetarian', 'Gluten-Free'],
    pairingNote: 'Also available as a flight with our seasonal ginger-pear tonic.',
  },
];

export const GUEST_QUOTES: GuestQuote[] = [
  {
    quote:
      'We started coming for the sourdough and trout two winters ago, and it quickly became our Friday standard. Nothing feels rushed, and the seasonal menu actually shifts with what the farms bring in.',
    name: 'Claire Lindholm',
    role: 'Architect & Maple Street Neighbor',
    organization: 'Alderwood Studio',
  },
  {
    quote:
      'Our team hosted a 16-person dinner in the back dining room—every dietary request was handled thoughtfully without a single separate-feeling plate.',
    name: 'Marcus Delgado',
    role: 'Operations Director',
    organization: 'Willamette Roasters',
  },
];
