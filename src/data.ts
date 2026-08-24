import { Perfume, Testimonial } from './types';

export const PERFUMES: Perfume[] = [
  {
    id: 'oud-al-malik',
    name: 'Oud Al-Malik',
    subName: 'The Royal Oud',
    price: 8500,
    rating: 4.9,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80',
    category: 'oriental',
    concentration: 'Extrait de Parfum',
    sizeOptions: [50, 100],
    topNotes: ['Cambodian Oud', 'Damascus Rose', 'Cardamom'],
    heartNotes: ['Sandalwood', 'Patchouli', 'Saffron'],
    baseNotes: ['Ambergris', 'Vanilla Madagascar', 'White Musk'],
    description: 'A deep, majestic creation that pays homage to royal eastern heritage. Pure Cambodian Oud is softened by the velvety caress of fresh Damascus Rose, leaving a trace of sweet ambergris and Madagascar vanilla that commands presence in any room.',
    sillage: 'Heavy',
    longevity: '12+ Hours',
    badge: 'Flagship'
  },
  {
    id: 'lahore-blossom',
    name: 'Lahore Blossom',
    subName: 'The Courtyard Jasmine',
    price: 6800,
    rating: 4.8,
    reviewsCount: 96,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80',
    category: 'floral',
    concentration: 'Eau de Parfum',
    sizeOptions: [50, 100],
    topNotes: ['Local Chambeli', 'Orange Blossom', 'Neroli'],
    heartNotes: ['Tuberose', 'Ylang-Ylang', 'White Jasmine'],
    baseNotes: ['Cedarwood', 'Cashmeran', 'Fluid Amber'],
    description: 'Captured in the crisp hours of dawn, Lahore Blossom recreates the scent of courtyard brick walls covered in blooming star jasmine. Combining local Chambeli with orange blossom, this delicate floral perfume dries down to a rich, comforting cedar-cashmeran base.',
    sillage: 'Moderate',
    longevity: '8-12 Hours',
    badge: 'Best Seller'
  },
  {
    id: 'karakoram-mist',
    name: 'Karakoram Mist',
    subName: 'Alpine Wilderness',
    price: 7200,
    rating: 4.7,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80',
    category: 'fresh',
    concentration: 'Eau de Parfum',
    sizeOptions: [50, 100],
    topNotes: ['Mountain Air Accord', 'Bergamot', 'Ice Mint'],
    heartNotes: ['Blue Vetiver', 'Geranium', 'Juniper Berry'],
    baseNotes: ['Kashmir Cedar', 'Oakmoss', 'Grey Musk'],
    description: 'An invigorating wind blowing across glaciers and ancient pine forests. Karakoram Mist opens with a bracing breath of cold mountain air, bright bergamot, and iced mint, settling into a deep, earthy green base of oakmoss and cashmere timber.',
    sillage: 'Strong',
    longevity: '8-12 Hours'
  },
  {
    id: 'saffron-imperial',
    name: 'Saffron Imperial',
    subName: 'Suede & Crimson Gold',
    price: 9000,
    rating: 5.0,
    reviewsCount: 74,
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80',
    category: 'oriental',
    concentration: 'Extrait de Parfum',
    sizeOptions: [50, 100],
    topNotes: ['Crimson Saffron', 'Black Pepper', 'Raspberry'],
    heartNotes: ['Suede Leather', 'Thyme', 'Jasmine Accord'],
    baseNotes: ['Olibanum Incense', 'Warm Amber', 'Chinar Wood'],
    description: 'A bold, seductive leather masterpiece. Opening with precious crimson saffron and fresh raspberry, it transitions into a luxurious heart of fine suede and dry thyme. Smoky olibanum incense and Kashmiri Chinar wood create an everlasting trail of pure wealth.',
    sillage: 'Heavy',
    longevity: '12+ Hours',
    badge: 'Limited Release'
  },
  {
    id: 'jasmine-velvet',
    name: 'Jasmine Velvet',
    subName: 'Powdery White Petals',
    price: 6500,
    rating: 4.8,
    reviewsCount: 63,
    image: 'https://images.unsplash.com/photo-1588405748373-122b2321bc31?auto=format&fit=crop&w=600&q=80',
    category: 'floral',
    concentration: 'Eau de Parfum',
    sizeOptions: [50, 100],
    topNotes: ['White Gardenia', 'Dewy Petals', 'Green Tea'],
    heartNotes: ['Grandiflorum Jasmine', 'Creamy Iris', 'Rice Powder'],
    baseNotes: ['White Musk', 'Sandalwood', 'Vanilla Suede'],
    description: 'An elegant, clean powdery scent that wraps you like silk. Delicate dewy petals and gardenia blossom are supported by powdery rice accords, building an extremely comforting and intimate fragrance ideal for everyday elegance.',
    sillage: 'Intimate',
    longevity: '6-8 Hours'
  },
  {
    id: 'chinar-gold',
    name: 'Chinar Gold',
    subName: 'Smoky Autumnal Woods',
    price: 7800,
    rating: 4.9,
    reviewsCount: 105,
    image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=600&q=80',
    category: 'woody',
    concentration: 'Extrait de Parfum',
    sizeOptions: [50, 100],
    topNotes: ['Cardamom Pods', 'Smoked Cinnamon', 'Black Tea'],
    heartNotes: ['Chinar Wood Accord', 'Clove Bud', 'Patchouli Leaf'],
    baseNotes: ['Roasted Tonka Bean', 'Rich Amber', 'Tobacco Leaf'],
    description: 'Inspired by the vibrant golden autumns of Kashmir, Chinar Gold is a masterfully layered spice and wood fragrance. Cardamom and black tea smoke yield to earthy patchouli, resting upon toasted sweet tonka beans and sweet golden amber.',
    sillage: 'Strong',
    longevity: '12+ Hours',
    badge: 'Award Winner'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Aisha Rahman',
    location: 'Karachi',
    rating: 5,
    review: 'Oud Al-Malik is an absolute masterpiece. I have worn international niche fragrances for ten years, but Fragrance Loft is easily on par with Paris houses. The sillage is heavy, and I get compliments everywhere I go. The premium magnetic box packaging is stunning.',
    date: 'June 14, 2026',
    verified: true
  },
  {
    id: 't2',
    name: 'Hamza Malik',
    location: 'Lahore',
    rating: 5,
    review: 'Karakoram Mist completely took me by surprise. It opens with this icy mountain wind freshness that is perfect for the Lahore heat, but stays complex all day with deep cedarwood notes. Deliveries in Pakistan are usually slow, but this came in 24 hours in beautiful packaging.',
    date: 'July 2, 2026',
    verified: true
  },
  {
    id: 't3',
    name: 'Zainab Shah',
    location: 'Islamabad',
    rating: 5,
    review: 'Lahore Blossom is my new signature scent. It smells like actual Chambeli flowers after a fresh monsoon shower. Not synthetic or cloying, just beautifully natural. I am incredibly proud to see such luxury quality being created in Pakistan.',
    date: 'July 11, 2026',
    verified: true
  }
];

export const PILLARS = [
  {
    title: '100% Original Scent Profiles',
    description: 'We do not build copies or duplicates. Every scent is designed in-house by master perfumers using rare local and imported materials.'
  },
  {
    title: 'Extreme Longevity (Sillage)',
    description: 'Crafted as Eau de Parfum and Extrait de Parfum. Formulated specifically to endure the South Asian climate and provide reliable, day-long projection.'
  },
  {
    title: 'The Signature Lacquered Box',
    description: 'Each order is housed in our signature velvet-lined drawer-slide box with gold foil lettering. A gifting and unboxing experience of international standards.'
  },
  {
    title: 'Nationwide Express Delivery',
    description: 'Insured overnight shipping across Lahore, Karachi, Islamabad, and fast shipping to all of Pakistan. Secure payment with COD or card.'
  }
];
