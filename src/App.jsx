import React, { useState, useEffect, useMemo } from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';

/* Curated High-Resolution Editorial Photography */
const PHOTOS = {
  goldNecklace1: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
  goldNecklace2: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
  diamondNecklace: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=80',
  pearlNecklace: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=900&q=80',
  diamondRing1: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
  diamondRing2: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=80',
  goldRings1: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80',
  goldRingMinimal: 'https://images.unsplash.com/photo-1608042314453-ae338d80c427?auto=format&fit=crop&w=900&q=80',
  silverRing: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=900&q=80',
  earringsPearl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
  earringsHoop: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80',
  earringsDrop: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=80',
  braceletGold: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
  braceletChain: 'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&w=900&q=80',
  braceletCuff: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=80',
  luxuryFlatlay: 'https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=900&q=80',
};

const ALL_CATEGORIES = [
  'All',
  'Gold Rings',
  'Silver Rings',
  'Diamond Rings',
  'Pearl Jewelry',
  'Gold Necklaces',
  'Silver Necklaces',
  'Earrings',
  'Bracelets',
  'Luxury Sets',
  'Engagement Rings',
];

/* 48 Unique High-Jewelry Creations Across All 10 Categories */
const JEWELRY_CATALOG = [
  // 1. Gold Rings (5)
  {
    id: 'aur-01',
    name: 'Soleil Drapé 18k Signet Ring',
    category: 'Gold Rings',
    type: 'Ring',
    material: 'Champagne Gold',
    style: 'Minimalist',
    price: 920,
    rating: 4.9,
    reviews: 64,
    isBestSeller: true,
    isNew: false,
    sizes: ['5', '6', '7', '8'],
    weight: '6.4g 18k Recycled Gold',
    stone: 'Flush Champagne Diamond',
    image: PHOTOS.goldRings1,
    gallery: [PHOTOS.goldRings1, PHOTOS.goldRingMinimal, PHOTOS.luxuryFlatlay],
    description: 'Hand-burnished 18k champagne gold band sculpted with fluid satin curves and a flush-set cognac diamond.',
  },
  {
    id: 'aur-02',
    name: 'Lumière Fluted Dome Ring',
    category: 'Gold Rings',
    type: 'Ring',
    material: 'Champagne Gold',
    style: 'Luxury',
    price: 1180,
    rating: 4.8,
    reviews: 41,
    isBestSeller: false,
    isNew: true,
    sizes: ['5', '6', '7', '8'],
    weight: '7.8g 18k Gold',
    stone: 'None (Mirror-Fluted)',
    image: PHOTOS.goldRingMinimal,
    gallery: [PHOTOS.goldRingMinimal, PHOTOS.goldRings1, PHOTOS.luxuryFlatlay],
    description: 'Architectural Parisian dome silhouette with micro-fluted ridges engineered to capture warm candlelight.',
  },
  {
    id: 'aur-03',
    name: 'Aurore Rose Twist Band',
    category: 'Gold Rings',
    type: 'Ring',
    material: 'Muted Rose Gold',
    style: 'Minimalist',
    price: 780,
    rating: 4.9,
    reviews: 53,
    isBestSeller: true,
    isNew: false,
    sizes: ['5', '6', '7', '8'],
    weight: '4.5g 18k Rose Gold',
    stone: 'Pavé Pink Sapphires',
    image: PHOTOS.goldRings1,
    gallery: [PHOTOS.goldRings1, PHOTOS.diamondRing1, PHOTOS.goldRingMinimal],
    description: 'Delicate braided ribbons of muted 18k rose gold kissed with micro-pavé pastel sapphires.',
  },
  {
    id: 'aur-04',
    name: 'Vendôme Double-Row Gold Ring',
    category: 'Gold Rings',
    type: 'Ring',
    material: 'Champagne Gold',
    style: 'Luxury',
    price: 1340,
    rating: 4.7,
    reviews: 29,
    isBestSeller: false,
    isNew: false,
    sizes: ['5', '6', '7', '8'],
    weight: '8.2g 18k Gold',
    stone: '0.24ct VVS White Diamonds',
    image: PHOTOS.goldRingMinimal,
    gallery: [PHOTOS.goldRingMinimal, PHOTOS.goldRings1, PHOTOS.luxuryFlatlay],
    description: 'Twin parallel champagne gold bands bridged by bezel-set brilliant diamonds.',
  },
  {
    id: 'aur-05',
    name: 'Étoile Filigree Cigar Band',
    category: 'Gold Rings',
    type: 'Ring',
    material: 'Champagne Gold',
    style: 'Luxury',
    price: 1590,
    rating: 5.0,
    reviews: 38,
    isBestSeller: false,
    isNew: true,
    sizes: ['6', '7', '8'],
    weight: '9.4g 18k Gold',
    stone: 'Star-Set Diamonds (0.35ct)',
    image: PHOTOS.goldRings1,
    gallery: [PHOTOS.goldRings1, PHOTOS.luxuryFlatlay, PHOTOS.goldRingMinimal],
    description: 'Wide heirloom band engraved by hand in Geneva with celestial star-set diamond points.',
  },

  // 2. Silver Rings (5)
  {
    id: 'aur-06',
    name: 'Clair de Lune Platinum-Silver Band',
    category: 'Silver Rings',
    type: 'Ring',
    material: 'Soft Silver',
    style: 'Minimalist',
    price: 420,
    rating: 4.8,
    reviews: 72,
    isBestSeller: true,
    isNew: false,
    sizes: ['5', '6', '7', '8'],
    weight: '5.8g Rhodium-Plated 925 Silver',
    stone: 'White Topaz Accent',
    image: PHOTOS.silverRing,
    gallery: [PHOTOS.silverRing, PHOTOS.diamondRing2, PHOTOS.goldRingMinimal],
    description: 'Liquid-mercury sheen in rhodium-finished sterling silver with a whisper-thin knife edge.',
  },
  {
    id: 'aur-07',
    name: 'Givre Sculpted Wave Ring',
    category: 'Silver Rings',
    type: 'Ring',
    material: 'Soft Silver',
    style: 'Minimalist',
    price: 490,
    rating: 4.7,
    reviews: 34,
    isBestSeller: false,
    isNew: true,
    sizes: ['5', '6', '7', '8'],
    weight: '6.9g Sterling Silver',
    stone: 'None',
    image: PHOTOS.silverRing,
    gallery: [PHOTOS.silverRing, PHOTOS.goldRingMinimal, PHOTOS.diamondRing1],
    description: 'Organic undulating silver band inspired by Alpine frost ribbons.',
  },
  {
    id: 'aur-08',
    name: 'Argent Pavé Eternity Ring',
    category: 'Silver Rings',
    type: 'Ring',
    material: 'Soft Silver',
    style: 'Luxury',
    price: 680,
    rating: 4.9,
    reviews: 47,
    isBestSeller: false,
    isNew: false,
    sizes: ['5', '6', '7', '8'],
    weight: '5.1g Platinum-Clad Silver',
    stone: 'Lab-Grown Brilliant Diamonds',
    image: PHOTOS.diamondRing2,
    gallery: [PHOTOS.diamondRing2, PHOTOS.silverRing, PHOTOS.diamondRing1],
    description: 'Continuous circle of luminous white stones set in cool mirror-polished silver.',
  },
  {
    id: 'aur-09',
    name: 'Sérénité Pearl & Silver Ring',
    category: 'Silver Rings',
    type: 'Ring',
    material: 'Soft Silver',
    style: 'Minimalist',
    price: 540,
    rating: 4.8,
    reviews: 28,
    isBestSeller: false,
    isNew: true,
    sizes: ['5', '6', '7'],
    weight: '4.9g 925 Silver',
    stone: '6mm Akoya Pearl',
    image: PHOTOS.silverRing,
    gallery: [PHOTOS.silverRing, PHOTOS.earringsPearl, PHOTOS.diamondRing2],
    description: 'Open-cuff silver silhouette balancing a lustrous Japanese Akoya pearl.',
  },
  {
    id: 'aur-10',
    name: 'Alba Geometric Signet',
    category: 'Silver Rings',
    type: 'Ring',
    material: 'Soft Silver',
    style: 'Minimalist',
    price: 460,
    rating: 4.6,
    reviews: 19,
    isBestSeller: false,
    isNew: false,
    sizes: ['6', '7', '8'],
    weight: '7.2g Brushed Silver',
    stone: 'Mother-of-Pearl Inlay',
    image: PHOTOS.silverRing,
    gallery: [PHOTOS.silverRing, PHOTOS.goldRingMinimal, PHOTOS.luxuryFlatlay],
    description: 'Brushed satin silver signet inlaid with iridescent white mother-of-pearl.',
  },

  // 3. Diamond Rings (5)
  {
    id: 'aur-11',
    name: 'Impériale Pavé Halo Ring',
    category: 'Diamond Rings',
    type: 'Ring',
    material: 'Champagne Gold',
    style: 'Luxury',
    price: 3450,
    rating: 5.0,
    reviews: 88,
    isBestSeller: true,
    isNew: false,
    sizes: ['5', '6', '7', '8'],
    weight: '5.6g 18k Champagne Gold',
    stone: '1.15ct GIA Oval Diamond',
    image: PHOTOS.diamondRing1,
    gallery: [PHOTOS.diamondRing1, PHOTOS.diamondRing2, PHOTOS.goldRings1],
    description: 'Radiant oval-cut GIA diamond framed by a floating micro-pavé halo in warm champagne gold.',
  },
  {
    id: 'aur-12',
    name: 'Céleste Baguette Cluster Ring',
    category: 'Diamond Rings',
    type: 'Ring',
    material: 'Soft Silver',
    style: 'Luxury',
    price: 2890,
    rating: 4.9,
    reviews: 44,
    isBestSeller: false,
    isNew: true,
    sizes: ['5', '6', '7'],
    weight: '5.2g Platinum-Silver',
    stone: '0.95ct Tapered Baguette Diamonds',
    image: PHOTOS.diamondRing2,
    gallery: [PHOTOS.diamondRing2, PHOTOS.diamondRing1, PHOTOS.silverRing],
    description: 'Art-Deco step-cut baguette diamonds arranged in an airy crown constellation.',
  },
  {
    id: 'aur-13',
    name: 'Rosée Marquise Diamond Ring',
    category: 'Diamond Rings',
    type: 'Ring',
    material: 'Muted Rose Gold',
    style: 'Luxury',
    price: 2640,
    rating: 4.9,
    reviews: 37,
    isBestSeller: false,
    isNew: false,
    sizes: ['5', '6', '7', '8'],
    weight: '4.8g 18k Rose Gold',
    stone: '0.85ct Marquise & Round Diamonds',
    image: PHOTOS.diamondRing1,
    gallery: [PHOTOS.diamondRing1, PHOTOS.goldRings1, PHOTOS.diamondRing2],
    description: 'Elongated marquise diamond flanked by petal-set pear diamonds on a rose gold shank.',
  },
  {
    id: 'aur-14',
    name: 'Riviera Five-Stone Diamond Band',
    category: 'Diamond Rings',
    type: 'Ring',
    material: 'Champagne Gold',
    style: 'Luxury',
    price: 2350,
    rating: 4.8,
    reviews: 51,
    isBestSeller: true,
    isNew: false,
    sizes: ['5', '6', '7', '8'],
    weight: '5.0g 18k Gold',
    stone: '0.90ct F-VVS1 Diamonds',
    image: PHOTOS.diamondRing2,
    gallery: [PHOTOS.diamondRing2, PHOTOS.diamondRing1, PHOTOS.goldRingMinimal],
    description: 'Five graduated round brilliant diamonds in low-profile French shared prongs.',
  },
  {
    id: 'aur-15',
    name: 'Éclat Bezel Solitaire Band',
    category: 'Diamond Rings',
    type: 'Ring',
    material: 'Champagne Gold',
    style: 'Minimalist',
    price: 1890,
    rating: 4.9,
    reviews: 33,
    isBestSeller: false,
    isNew: true,
    sizes: ['5', '6', '7', '8'],
    weight: '4.3g 18k Gold',
    stone: '0.55ct Emerald-Cut Diamond',
    image: PHOTOS.diamondRing1,
    gallery: [PHOTOS.diamondRing1, PHOTOS.goldRingMinimal, PHOTOS.diamondRing2],
    description: 'Modern east-west emerald-cut diamond sealed in a sleek champagne gold bezel.',
  },

  // 4. Pearl Jewelry (5)
  {
    id: 'aur-16',
    name: 'Opaline South Sea Pearl Strand',
    category: 'Pearl Jewelry',
    type: 'Necklace',
    material: 'Pearl & Gold',
    style: 'Luxury',
    price: 2150,
    rating: 5.0,
    reviews: 62,
    isBestSeller: true,
    isNew: false,
    sizes: ['16"', '18"'],
    weight: '38.0g Hand-Knotted Silk',
    stone: '9–11mm Australian South Sea Pearls',
    image: PHOTOS.pearlNecklace,
    gallery: [PHOTOS.pearlNecklace, PHOTOS.earringsPearl, PHOTOS.goldNecklace1],
    description: 'Individually silk-knotted South Sea pearls finished with an 18k champagne gold floral clasp.',
  },
  {
    id: 'aur-17',
    name: 'Nacre Baroque Pearl Drop Earrings',
    category: 'Pearl Jewelry',
    type: 'Earrings',
    material: 'Pearl & Gold',
    style: 'Luxury',
    price: 890,
    rating: 4.9,
    reviews: 57,
    isBestSeller: true,
    isNew: false,
    sizes: ['One Size'],
    weight: '7.4g Pair',
    stone: 'Freshwater Baroque Pearls & Diamonds',
    image: PHOTOS.earringsPearl,
    gallery: [PHOTOS.earringsPearl, PHOTOS.pearlNecklace, PHOTOS.earringsDrop],
    description: 'One-of-a-kind luminous baroque pearls suspended beneath diamond-paved gold huggies.',
  },
  {
    id: 'aur-18',
    name: 'Perle de Rosée Station Choker',
    category: 'Pearl Jewelry',
    type: 'Necklace',
    material: 'Muted Rose Gold',
    style: 'Minimalist',
    price: 760,
    rating: 4.8,
    reviews: 31,
    isBestSeller: false,
    isNew: true,
    sizes: ['15"', '17"'],
    weight: '4.1g 18k Rose Gold',
    stone: '7 Akoya Pearls (6.5mm)',
    image: PHOTOS.pearlNecklace,
    gallery: [PHOTOS.pearlNecklace, PHOTOS.goldNecklace2, PHOTOS.earringsPearl],
    description: 'Floating Akoya pearls spaced along a gossamer rose gold cable chain.',
  },
  {
    id: 'aur-19',
    name: 'Lagune Pearl & Gold Cuff Bracelet',
    category: 'Pearl Jewelry',
    type: 'Bracelet',
    material: 'Pearl & Gold',
    style: 'Minimalist',
    price: 940,
    rating: 4.8,
    reviews: 25,
    isBestSeller: false,
    isNew: true,
    sizes: ['S/M', 'M/L'],
    weight: '11.2g 18k Gold',
    stone: 'Twin Tahitian & White Pearls',
    image: PHOTOS.braceletCuff,
    gallery: [PHOTOS.braceletCuff, PHOTOS.earringsPearl, PHOTOS.braceletGold],
    description: 'Flexible 18k gold torque cuff tipped with contrasting ivory and champagne pearls.',
  },
  {
    id: 'aur-20',
    name: 'Aphrodite Triple-Pearl Studs',
    category: 'Pearl Jewelry',
    type: 'Earrings',
    material: 'Pearl & Gold',
    style: 'Minimalist',
    price: 620,
    rating: 4.9,
    reviews: 49,
    isBestSeller: false,
    isNew: false,
    sizes: ['One Size'],
    weight: '3.8g Pair',
    stone: 'Graduated Akoya Pearls',
    image: PHOTOS.earringsPearl,
    gallery: [PHOTOS.earringsPearl, PHOTOS.earringsHoop, PHOTOS.pearlNecklace],
    description: 'Three graduated pearls tracing the natural curve of the ear in 18k champagne gold.',
  },

  // 5. Gold Necklaces (5)
  {
    id: 'aur-21',
    name: 'Aurelle Sunburst Medallion Necklace',
    category: 'Gold Necklaces',
    type: 'Necklace',
    material: 'Champagne Gold',
    style: 'Luxury',
    price: 1480,
    rating: 5.0,
    reviews: 94,
    isBestSeller: true,
    isNew: false,
    sizes: ['16"', '18"', '20"'],
    weight: '9.6g 18k Champagne Gold',
    stone: '0.28ct Starburst Diamonds',
    image: PHOTOS.goldNecklace1,
    gallery: [PHOTOS.goldNecklace1, PHOTOS.goldNecklace2, PHOTOS.luxuryFlatlay],
    description: 'Our signature house medallion engraved with radial sunbeams and a central brilliant diamond.',
  },
  {
    id: 'aur-22',
    name: 'Serpentine Liquid Herringbone Chain',
    category: 'Gold Necklaces',
    type: 'Necklace',
    material: 'Champagne Gold',
    style: 'Minimalist',
    price: 1120,
    rating: 4.9,
    reviews: 68,
    isBestSeller: true,
    isNew: false,
    sizes: ['16"', '18"'],
    weight: '11.4g 18k Gold',
    stone: 'None (Silk-Weave Gold)',
    image: PHOTOS.goldNecklace2,
    gallery: [PHOTOS.goldNecklace2, PHOTOS.goldNecklace1, PHOTOS.luxuryFlatlay],
    description: 'Supple Italian-woven herringbone ribbon that drapes across the collarbone like liquid silk.',
  },
  {
    id: 'aur-23',
    name: 'Constellation Diamond Lariat',
    category: 'Gold Necklaces',
    type: 'Necklace',
    material: 'Champagne Gold',
    style: 'Luxury',
    price: 1960,
    rating: 4.9,
    reviews: 39,
    isBestSeller: false,
    isNew: true,
    sizes: ['18"', '20"'],
    weight: '7.5g 18k Gold',
    stone: '0.62ct Bezel Diamonds',
    image: PHOTOS.diamondNecklace,
    gallery: [PHOTOS.diamondNecklace, PHOTOS.goldNecklace1, PHOTOS.goldNecklace2],
    description: 'Y-drop lariat dotted with eleven bezel-set diamonds that shimmer with every movement.',
  },
  {
    id: 'aur-24',
    name: 'Camélia Rose Gold Petal Pendant',
    category: 'Gold Necklaces',
    type: 'Necklace',
    material: 'Muted Rose Gold',
    style: 'Minimalist',
    price: 980,
    rating: 4.8,
    reviews: 42,
    isBestSeller: false,
    isNew: true,
    sizes: ['16"', '18"'],
    weight: '5.4g 18k Rose Gold',
    stone: '0.15ct Champagne Diamond',
    image: PHOTOS.goldNecklace2,
    gallery: [PHOTOS.goldNecklace2, PHOTOS.goldNecklace1, PHOTOS.earringsDrop],
    description: 'Sculpted botanical camellia bloom in brushed muted rose gold.',
  },
  {
    id: 'aur-25',
    name: 'Riviera Graduated Diamond Rivière',
    category: 'Gold Necklaces',
    type: 'Necklace',
    material: 'Champagne Gold',
    style: 'Luxury',
    price: 4850,
    rating: 5.0,
    reviews: 27,
    isBestSeller: false,
    isNew: false,
    sizes: ['16"', '17"'],
    weight: '18.2g 18k Gold',
    stone: '3.40ct GIA Graduated Diamonds',
    image: PHOTOS.diamondNecklace,
    gallery: [PHOTOS.diamondNecklace, PHOTOS.goldNecklace1, PHOTOS.luxuryFlatlay],
    description: 'A breathtaking red-carpet rivière of 74 articulated round brilliant diamonds in champagne gold.',
  },

  // 6. Silver Necklaces (4)
  {
    id: 'aur-26',
    name: 'Lune Croissant Silver Pendant',
    category: 'Silver Necklaces',
    type: 'Necklace',
    material: 'Soft Silver',
    style: 'Minimalist',
    price: 390,
    rating: 4.8,
    reviews: 58,
    isBestSeller: true,
    isNew: false,
    sizes: ['16"', '18"'],
    weight: '5.9g Rhodium-Plated Silver',
    stone: 'Pavé White Sapphires',
    image: PHOTOS.diamondNecklace,
    gallery: [PHOTOS.diamondNecklace, PHOTOS.pearlNecklace, PHOTOS.silverRing],
    description: 'Crescent moon talisman cast in mirror-bright platinum-toned sterling silver.',
  },
  {
    id: 'aur-27',
    name: 'Cascade Ice-Cut Drop Necklace',
    category: 'Silver Necklaces',
    type: 'Necklace',
    material: 'Soft Silver',
    style: 'Luxury',
    price: 640,
    rating: 4.7,
    reviews: 26,
    isBestSeller: false,
    isNew: true,
    sizes: ['16"', '18"'],
    weight: '8.4g 925 Silver',
    stone: 'Pear-Cut White Topaz & Diamonds',
    image: PHOTOS.diamondNecklace,
    gallery: [PHOTOS.diamondNecklace, PHOTOS.earringsDrop, PHOTOS.silverRing],
    description: 'Teardrop prism pendant suspended from a diamond-cut Venetian box chain.',
  },
  {
    id: 'aur-28',
    name: 'Atelier Paperclip Link Chain',
    category: 'Silver Necklaces',
    type: 'Necklace',
    material: 'Soft Silver',
    style: 'Minimalist',
    price: 450,
    rating: 4.8,
    reviews: 44,
    isBestSeller: false,
    isNew: false,
    sizes: ['18"', '20"'],
    weight: '14.2g Sterling Silver',
    stone: 'None',
    image: PHOTOS.goldNecklace2,
    gallery: [PHOTOS.goldNecklace2, PHOTOS.diamondNecklace, PHOTOS.braceletChain],
    description: 'Elongated hand-soldered silver links with an oversized sculptural toggle clasp.',
  },
  {
    id: 'aur-29',
    name: 'Étoile North Star Silver Choker',
    category: 'Silver Necklaces',
    type: 'Necklace',
    material: 'Soft Silver',
    style: 'Minimalist',
    price: 510,
    rating: 4.9,
    reviews: 33,
    isBestSeller: false,
    isNew: true,
    sizes: ['15"', '17"'],
    weight: '4.8g 925 Silver',
    stone: '0.18ct Lab Diamonds',
    image: PHOTOS.diamondNecklace,
    gallery: [PHOTOS.diamondNecklace, PHOTOS.silverRing, PHOTOS.pearlNecklace],
    description: 'Delicate eight-point compass star centered on a shimmering silver chain.',
  },

  // 7. Earrings (5)
  {
    id: 'aur-30',
    name: 'Sculpted Croissant Dome Hoops',
    category: 'Earrings',
    type: 'Earrings',
    material: 'Champagne Gold',
    style: 'Minimalist',
    price: 690,
    rating: 4.9,
    reviews: 102,
    isBestSeller: true,
    isNew: false,
    sizes: ['One Size'],
    weight: '6.2g Pair (Hollow-Form)',
    stone: 'None (18k Champagne Gold)',
    image: PHOTOS.earringsHoop,
    gallery: [PHOTOS.earringsHoop, PHOTOS.earringsDrop, PHOTOS.goldRings1],
    description: 'Feather-light hollow-form 18k gold hoops with a plush tapered silhouette for effortless all-day wear.',
  },
  {
    id: 'aur-31',
    name: 'Chandelier Cascade Diamond Drops',
    category: 'Earrings',
    type: 'Earrings',
    material: 'Champagne Gold',
    style: 'Luxury',
    price: 2490,
    rating: 5.0,
    reviews: 46,
    isBestSeller: true,
    isNew: true,
    sizes: ['One Size'],
    weight: '8.9g Pair',
    stone: '1.45ct Pear & Round Diamonds',
    image: PHOTOS.earringsDrop,
    gallery: [PHOTOS.earringsDrop, PHOTOS.earringsPearl, PHOTOS.diamondNecklace],
    description: 'Articulated linear diamond drops that sway gracefully and illuminate the jawline.',
  },
  {
    id: 'aur-32',
    name: 'Rosé Pavé Huggie Hoops',
    category: 'Earrings',
    type: 'Earrings',
    material: 'Muted Rose Gold',
    style: 'Minimalist',
    price: 740,
    rating: 4.8,
    reviews: 59,
    isBestSeller: false,
    isNew: false,
    sizes: ['One Size'],
    weight: '4.1g Pair',
    stone: '0.32ct Pavé Diamonds',
    image: PHOTOS.earringsHoop,
    gallery: [PHOTOS.earringsHoop, PHOTOS.earringsPearl, PHOTOS.earringsDrop],
    description: 'Close-hugging 18k rose gold hoops lined front-and-back with sparkling white diamonds.',
  },
  {
    id: 'aur-33',
    name: 'Argent Twisted Ribbon Ear Cuffs',
    category: 'Earrings',
    type: 'Earrings',
    material: 'Soft Silver',
    style: 'Minimalist',
    price: 360,
    rating: 4.7,
    reviews: 35,
    isBestSeller: false,
    isNew: true,
    sizes: ['One Size'],
    weight: '5.4g Pair',
    stone: 'None (Rhodium Silver)',
    image: PHOTOS.earringsHoop,
    gallery: [PHOTOS.earringsHoop, PHOTOS.silverRing, PHOTOS.earringsDrop],
    description: 'Architectural silver ribbons crafted with ergonomic comfort-fit posts.',
  },
  {
    id: 'aur-34',
    name: 'Opéra Emerald-Cut Drop Earrings',
    category: 'Earrings',
    type: 'Earrings',
    material: 'Soft Silver',
    style: 'Luxury',
    price: 1680,
    rating: 4.9,
    reviews: 28,
    isBestSeller: false,
    isNew: false,
    sizes: ['One Size'],
    weight: '7.6g Pair',
    stone: '1.20ct Lab Emerald-Cut Diamonds',
    image: PHOTOS.earringsDrop,
    gallery: [PHOTOS.earringsDrop, PHOTOS.diamondRing2, PHOTOS.earringsPearl],
    description: 'Hall-of-mirrors emerald-cut stones framed in fine platinum-plated silver.',
  },

  // 8. Bracelets (5)
  {
    id: 'aur-35',
    name: 'Soleil Classic Diamond Tennis Bracelet',
    category: 'Bracelets',
    type: 'Bracelet',
    material: 'Champagne Gold',
    style: 'Luxury',
    price: 3890,
    rating: 5.0,
    reviews: 81,
    isBestSeller: true,
    isNew: false,
    sizes: ['6.5"', '7.0"', '7.5"'],
    weight: '12.8g 18k Champagne Gold',
    stone: '3.00ct F-VS1 Round Diamonds',
    image: PHOTOS.braceletGold,
    gallery: [PHOTOS.braceletGold, PHOTOS.braceletChain, PHOTOS.braceletCuff],
    description: 'Fifty-two matched round brilliant diamonds set in fluid four-prong 18k champagne gold.',
  },
  {
    id: 'aur-36',
    name: 'Bangle Architecture Hinged Cuff',
    category: 'Bracelets',
    type: 'Bracelet',
    material: 'Champagne Gold',
    style: 'Minimalist',
    price: 1650,
    rating: 4.9,
    reviews: 63,
    isBestSeller: true,
    isNew: false,
    sizes: ['S/M', 'M/L'],
    weight: '16.5g 18k Gold',
    stone: 'Hidden Clasp Diamond',
    image: PHOTOS.braceletCuff,
    gallery: [PHOTOS.braceletCuff, PHOTOS.braceletGold, PHOTOS.luxuryFlatlay],
    description: 'Oval wrist-contoured 18k gold bangle featuring an invisible spring clasp and secret interior diamond.',
  },
  {
    id: 'aur-37',
    name: 'Maillon Gourmette Gold Chain Bracelet',
    category: 'Bracelets',
    type: 'Bracelet',
    material: 'Champagne Gold',
    style: 'Minimalist',
    price: 1290,
    rating: 4.8,
    reviews: 45,
    isBestSeller: false,
    isNew: true,
    sizes: ['6.5"', '7.0"', '7.5"'],
    weight: '13.2g 18k Gold',
    stone: 'None',
    image: PHOTOS.braceletChain,
    gallery: [PHOTOS.braceletChain, PHOTOS.braceletGold, PHOTOS.braceletCuff],
    description: 'Hand-filed curb links with high-polish chamfered edges for a warm golden gleam.',
  },
  {
    id: 'aur-38',
    name: 'Rosée Clover Station Bracelet',
    category: 'Bracelets',
    type: 'Bracelet',
    material: 'Muted Rose Gold',
    style: 'Minimalist',
    price: 880,
    rating: 4.9,
    reviews: 52,
    isBestSeller: false,
    isNew: true,
    sizes: ['6.5"', '7.0"'],
    weight: '5.1g 18k Rose Gold',
    stone: 'Mother-of-Pearl & Rose Gold',
    image: PHOTOS.braceletChain,
    gallery: [PHOTOS.braceletChain, PHOTOS.braceletCuff, PHOTOS.goldNecklace2],
    description: 'Five four-leaf mother-of-pearl motifs framed in beaded muted rose gold.',
  },
  {
    id: 'aur-39',
    name: 'Argent Rivière Crystal Line Bracelet',
    category: 'Bracelets',
    type: 'Bracelet',
    material: 'Soft Silver',
    style: 'Luxury',
    price: 790,
    rating: 4.8,
    reviews: 39,
    isBestSeller: false,
    isNew: false,
    sizes: ['6.5"', '7.0"', '7.5"'],
    weight: '11.0g Rhodium 925 Silver',
    stone: 'White Sapphires & Topaz',
    image: PHOTOS.braceletGold,
    gallery: [PHOTOS.braceletGold, PHOTOS.silverRing, PHOTOS.braceletChain],
    description: 'Supple silver tennis line engineered with a double-safety box clasp.',
  },

  // 9. Luxury Sets (4)
  {
    id: 'aur-40',
    name: 'Parure Royale Champagne Ensemble',
    category: 'Luxury Sets',
    type: 'Necklace',
    material: 'Champagne Gold',
    style: 'Luxury',
    price: 4650,
    rating: 5.0,
    reviews: 34,
    isBestSeller: true,
    isNew: true,
    sizes: ['Standard Set'],
    weight: '26.4g 18k Gold Total',
    stone: '1.85ct GIA Diamonds (Necklace + Earrings)',
    image: PHOTOS.luxuryFlatlay,
    gallery: [PHOTOS.luxuryFlatlay, PHOTOS.goldNecklace1, PHOTOS.earringsDrop],
    description: 'Collector presentation box uniting our Sunburst Medallion Necklace and matching Diamond Drop Earrings.',
  },
  {
    id: 'aur-41',
    name: 'Reine des Perles Bridal Suite',
    category: 'Luxury Sets',
    type: 'Necklace',
    material: 'Pearl & Gold',
    style: 'Luxury',
    price: 3290,
    rating: 5.0,
    reviews: 29,
    isBestSeller: false,
    isNew: false,
    sizes: ['Standard Set'],
    weight: '48.0g Suite',
    stone: 'South Sea Pearls & 18k Gold',
    image: PHOTOS.pearlNecklace,
    gallery: [PHOTOS.pearlNecklace, PHOTOS.earringsPearl, PHOTOS.luxuryFlatlay],
    description: 'Matched South Sea Pearl Strand, Baroque Drop Earrings, and Silk Velvet Keepsake Coffret.',
  },
  {
    id: 'aur-42',
    name: 'Trois Ors Stacking Trio Set',
    category: 'Luxury Sets',
    type: 'Ring',
    material: 'Muted Rose Gold',
    style: 'Minimalist',
    price: 2180,
    rating: 4.9,
    reviews: 41,
    isBestSeller: false,
    isNew: true,
    sizes: ['5', '6', '7', '8'],
    weight: '13.5g Trio',
    stone: '0.45ct Pavé Diamonds',
    image: PHOTOS.goldRings1,
    gallery: [PHOTOS.goldRings1, PHOTOS.goldRingMinimal, PHOTOS.luxuryFlatlay],
    description: 'Three interlocking bands in Champagne Gold, Muted Rose Gold, and Platinum-Silver.',
  },
  {
    id: 'aur-43',
    name: 'Soirée Lumière Wrist & Neck Duo',
    category: 'Luxury Sets',
    type: 'Bracelet',
    material: 'Champagne Gold',
    style: 'Luxury',
    price: 2950,
    rating: 4.9,
    reviews: 22,
    isBestSeller: false,
    isNew: false,
    sizes: ['Standard Set'],
    weight: '21.0g 18k Gold',
    stone: '0.75ct Bezel Diamonds',
    image: PHOTOS.luxuryFlatlay,
    gallery: [PHOTOS.luxuryFlatlay, PHOTOS.braceletGold, PHOTOS.goldNecklace2],
    description: 'Paired Herringbone Chain Necklace and Hinged Bangle Cuff in warm 18k champagne gold.',
  },

  // 10. Engagement Rings (5)
  {
    id: 'aur-44',
    name: 'Promesse Solitaire Cathedral Ring',
    category: 'Engagement Rings',
    type: 'Ring',
    material: 'Champagne Gold',
    style: 'Luxury',
    price: 4950,
    rating: 5.0,
    reviews: 76,
    isBestSeller: true,
    isNew: false,
    sizes: ['5', '6', '7', '8'],
    weight: '4.9g 18k Champagne Gold',
    stone: '1.50ct GIA Round Brilliant (D-VVS2)',
    image: PHOTOS.diamondRing1,
    gallery: [PHOTOS.diamondRing1, PHOTOS.diamondRing2, PHOTOS.luxuryFlatlay],
    description: 'Timeless six-prong cathedral solitaire elevating a 1.50ct GIA-certified colorless diamond.',
  },
  {
    id: 'aur-45',
    name: 'Amour Pear-Cut Hidden Halo Ring',
    category: 'Engagement Rings',
    type: 'Ring',
    material: 'Muted Rose Gold',
    style: 'Luxury',
    price: 4480,
    rating: 5.0,
    reviews: 54,
    isBestSeller: false,
    isNew: true,
    sizes: ['5', '6', '7'],
    weight: '4.6g 18k Rose Gold',
    stone: '1.30ct GIA Pear Diamond + Hidden Halo',
    image: PHOTOS.diamondRing2,
    gallery: [PHOTOS.diamondRing2, PHOTOS.diamondRing1, PHOTOS.goldRings1],
    description: 'Romantic teardrop diamond with a secret diamond collar beneath the gallery in muted rose gold.',
  },
  {
    id: 'aur-46',
    name: 'Éternité Trois-Pierres Oval Ring',
    category: 'Engagement Rings',
    type: 'Ring',
    material: 'Soft Silver',
    style: 'Luxury',
    price: 5390,
    rating: 5.0,
    reviews: 48,
    isBestSeller: true,
    isNew: false,
    sizes: ['5', '6', '7', '8'],
    weight: '5.8g Platinum-Silver',
    stone: '1.80ct Total Weight Three-Stone Diamonds',
    image: PHOTOS.diamondRing2,
    gallery: [PHOTOS.diamondRing2, PHOTOS.silverRing, PHOTOS.diamondRing1],
    description: 'Past, present, and future symbolized by an oval center diamond flanked by half-moon side stones.',
  },
  {
    id: 'aur-47',
    name: 'Cœur Cushion-Cut Pavé Ring',
    category: 'Engagement Rings',
    type: 'Ring',
    material: 'Champagne Gold',
    style: 'Luxury',
    price: 4120,
    rating: 4.9,
    reviews: 36,
    isBestSeller: false,
    isNew: true,
    sizes: ['5', '6', '7', '8'],
    weight: '4.7g 18k Gold',
    stone: '1.20ct Cushion-Cut GIA Diamond',
    image: PHOTOS.diamondRing1,
    gallery: [PHOTOS.diamondRing1, PHOTOS.goldRings1, PHOTOS.diamondRing2],
    description: 'Soft pillow-edged cushion diamond set on a delicate French-pavé champagne gold band.',
  },
  {
    id: 'aur-48',
    name: 'Pureté Minimalist Tension Solitaire',
    category: 'Engagement Rings',
    type: 'Ring',
    material: 'Soft Silver',
    style: 'Minimalist',
    price: 3190,
    rating: 4.9,
    reviews: 31,
    isBestSeller: false,
    isNew: false,
    sizes: ['5', '6', '7', '8'],
    weight: '5.4g Platinum-Finish',
    stone: '1.00ct Round GIA Diamond',
    image: PHOTOS.silverRing,
    gallery: [PHOTOS.silverRing, PHOTOS.diamondRing2, PHOTOS.diamondRing1],
    description: 'Architectural tension-style setting suspending a 1.00ct round diamond in pure light.',
  },
];

/* Bespoke Atelier Preview Images */
const ATELIER_PREVIEWS = {
  Ring: PHOTOS.diamondRing1,
  Necklace: PHOTOS.goldNecklace1,
  Earrings: PHOTOS.earringsDrop,
  Bracelet: PHOTOS.braceletGold,
};

function App() {
  /* Navigation State synced with URL hash */
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(JEWELRY_CATALOG[0]);

  /* Catalog Filter & Search State */
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMaterial, setSelectedMaterial] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [onlyPopular, setOnlyPopular] = useState(false);
  const [onlyNew, setOnlyNew] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');

  /* Cart & Wishlist State (Persisted in localStorage) */
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('aurelle_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('aurelle_wishlist_v1');
      return saved ? JSON.parse(saved) : ['aur-11', 'aur-21'];
    } catch {
      return [];
    }
  });

  /* UI Interactive Feedback States */
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [pulseCart, setPulseCart] = useState(false);
  const [pulseWishlist, setPulseWishlist] = useState(false);

  /* Product Details Local Controls */
  const [pdpImageIdx, setPdpImageIdx] = useState(0);
  const [pdpSize, setPdpSize] = useState('');
  const [pdpQty, setPdpQty] = useState(1);

  /* Cart Promo & Checkout State */
  const [promoInput, setPromoInput] = useState('');
  const [discountRate, setDiscountRate] = useState(0);
  const [orderCompleted, setOrderCompleted] = useState(null);

  /* Home "Find Your Perfect Jewelry" Interactive Quiz State */
  const [finderMood, setFinderMood] = useState('Romantic');
  const [finderMetal, setFinderMetal] = useState('Champagne Gold');
  const [finderPiece, setFinderPiece] = useState('All');

  /* Special Feature: "Jewelry Atelier" Configurator State */
  const [atelierType, setAtelierType] = useState('Ring');
  const [atelierMetal, setAtelierMetal] = useState('Champagne Gold');
  const [atelierStyle, setAtelierStyle] = useState('Luxury');
  const [atelierStone, setAtelierStone] = useState('GIA Diamond');

  /* Home Newsletter & Contact Form States */
  const [homeNewsletterEmail, setHomeNewsletterEmail] = useState('');
  const [homeNewsletterDone, setHomeNewsletterDone] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    salon: 'Paris — Place Vendôme',
    topic: 'Private Jewelry Consultation',
    message: '',
  });

  /* Persist Cart & Wishlist */
  useEffect(() => {
    try {
      localStorage.setItem('aurelle_cart_v1', JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('aurelle_wishlist_v1', JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  /* Sync Browser Hash Navigation */
  useEffect(() => {
    const syncFromHash = () => {
      const raw = window.location.hash.replace('#/', '');
      if (!raw) return;
      if (raw.startsWith('product/')) {
        const prodId = raw.replace('product/', '');
        const found = JEWELRY_CATALOG.find((item) => item.id === prodId);
        if (found) {
          setSelectedProduct(found);
          setPdpImageIdx(0);
          setPdpSize(found.sizes ? found.sizes[0] : 'Standard');
          setPdpQty(1);
          setCurrentPage('product-details');
          return;
        }
      }
      const validPages = [
        'home',
        'shop',
        'rings',
        'necklaces',
        'earrings',
        'bracelets',
        'wishlist',
        'cart',
        'about',
        'contact',
      ];
      if (validPages.includes(raw)) {
        setCurrentPage(raw);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  /* Scroll Reveal Observer */
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-block');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentPage, selectedCategory, sortBy]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 3200);
  };

  /* Navigation Handler */
  const handleNavigate = (pageId) => {
    if (pageId === 'atelier') {
      setCurrentPage('home');
      window.location.hash = '#/home';
      setTimeout(() => {
        const el = document.getElementById('jewelry-atelier-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 90);
      return;
    }

    if (pageId === 'shop') {
      setSelectedCategory('All');
    } else if (pageId === 'rings') {
      setSelectedCategory('All');
    } else if (pageId === 'necklaces') {
      setSelectedCategory('All');
    } else if (pageId === 'earrings') {
      setSelectedCategory('Earrings');
    } else if (pageId === 'bracelets') {
      setSelectedCategory('Bracelets');
    }

    setCurrentPage(pageId);
    window.location.hash = `#/${pageId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategoryFromFooter = (cat) => {
    setSelectedCategory(cat);
    setSelectedMaterial('All');
    setPriceRange('All');
    setOnlyPopular(false);
    setOnlyNew(false);
    setCurrentPage('shop');
    window.location.hash = '#/shop';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProductDetails = (product) => {
    setSelectedProduct(product);
    setPdpImageIdx(0);
    setPdpSize(product.sizes && product.sizes.length ? product.sizes[0] : 'Standard');
    setPdpQty(1);
    setCurrentPage('product-details');
    window.location.hash = `#/product/${product.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* Cart Operations */
  const handleAddToCart = (product, quantity = 1, size = 'Standard') => {
    const chosenSize = size || (product.sizes ? product.sizes[0] : 'Standard');
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.size === chosenSize
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          material: product.material,
          size: chosenSize,
          quantity,
        },
      ];
    });
    setPulseCart(true);
    setTimeout(() => setPulseCart(false), 500);
    showToast(`Added "${product.name}" to your Shopping Bag`);
  };

  const handleUpdateCartQty = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (id, size) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.size === size)));
    showToast('Removed piece from your Shopping Bag');
  };

  /* Wishlist Operations */
  const handleToggleWishlist = (productId) => {
    const product = JEWELRY_CATALOG.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast(`Removed "${product?.name || 'piece'}" from Wishlist`);
        return prev.filter((id) => id !== productId);
      } else {
        setPulseWishlist(true);
        setTimeout(() => setPulseWishlist(false), 500);
        showToast(`Saved "${product?.name || 'piece'}" to Wishlist ♥`);
        return [...prev, productId];
      }
    });
  };

  const handleMoveWishlistToCart = (product) => {
    handleAddToCart(product, 1, product.sizes ? product.sizes[0] : 'Standard');
    setWishlist((prev) => prev.filter((id) => id !== product.id));
  };

  /* Derived Totals */
  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const shippingFee = cartSubtotal === 0 || cartSubtotal >= 650 ? 0 : 35;
  const discountAmount = Math.round(cartSubtotal * discountRate);
  const grandTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee);

  /* Filtered & Sorted Catalog for Shop & Category Pages */
  const filteredCatalog = useMemo(() => {
    let list = [...JEWELRY_CATALOG];

    // Page-level scoping
    if (currentPage === 'rings') {
      list = list.filter((p) =>
        ['Gold Rings', 'Silver Rings', 'Diamond Rings', 'Engagement Rings'].includes(p.category)
      );
      if (selectedCategory !== 'All') {
        list = list.filter((p) => p.category === selectedCategory);
      }
    } else if (currentPage === 'necklaces') {
      list = list.filter((p) =>
        ['Gold Necklaces', 'Silver Necklaces', 'Pearl Jewelry'].includes(p.category) &&
        p.type === 'Necklace'
      );
      if (selectedCategory !== 'All') {
        list = list.filter((p) => p.category === selectedCategory);
      }
    } else if (currentPage === 'earrings') {
      list = list.filter((p) => p.type === 'Earrings');
    } else if (currentPage === 'bracelets') {
      list = list.filter((p) => p.type === 'Bracelet');
    } else if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (selectedMaterial !== 'All') {
      list = list.filter((p) => p.material === selectedMaterial);
    }

    if (priceRange === 'under800') {
      list = list.filter((p) => p.price < 800);
    } else if (priceRange === '800to1800') {
      list = list.filter((p) => p.price >= 800 && p.price <= 1800);
    } else if (priceRange === '1800to3500') {
      list = list.filter((p) => p.price > 1800 && p.price <= 3500);
    } else if (priceRange === 'over3500') {
      list = list.filter((p) => p.price > 3500);
    }

    if (onlyPopular) {
      list = list.filter((p) => p.isBestSeller);
    }
    if (onlyNew) {
      list = list.filter((p) => p.isNew);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'newest') {
      list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }

    return list;
  }, [
    currentPage,
    selectedCategory,
    selectedMaterial,
    priceRange,
    onlyPopular,
    onlyNew,
    searchQuery,
    sortBy,
  ]);

  /* Home Curated Slices */
  const bestSellers = useMemo(
    () => JEWELRY_CATALOG.filter((p) => p.isBestSeller).slice(0, 4),
    []
  );
  const newArrivals = useMemo(
    () => JEWELRY_CATALOG.filter((p) => p.isNew).slice(0, 4),
    []
  );
  const trendingNow = useMemo(
    () => [JEWELRY_CATALOG[10], JEWELRY_CATALOG[15], JEWELRY_CATALOG[20], JEWELRY_CATALOG[34]],
    []
  );

  /* Interactive "Find Your Perfect Jewelry" Matches */
  const finderRecommendations = useMemo(() => {
    return JEWELRY_CATALOG.filter((item) => {
      const metalMatch =
        finderMetal === 'All' ||
        item.material === finderMetal ||
        (finderMetal === 'Champagne Gold' && item.material === 'Pearl & Gold');
      const pieceMatch = finderPiece === 'All' || item.type === finderPiece;
      const moodMatch =
        finderMood === 'Minimalist'
          ? item.style === 'Minimalist'
          : finderMood === 'Gala'
          ? item.style === 'Luxury'
          : true;
      return metalMatch && pieceMatch && moodMatch;
    }).slice(0, 4);
  }, [finderMood, finderMetal, finderPiece]);

  /* Special Feature: "Jewelry Atelier" Matching Creations & Estimate */
  const atelierMatches = useMemo(() => {
    const exact = JEWELRY_CATALOG.filter(
      (p) =>
        p.type === atelierType &&
        p.style === atelierStyle &&
        (p.material === atelierMetal ||
          (atelierMetal === 'Champagne Gold' && p.material === 'Pearl & Gold'))
    );
    if (exact.length >= 2) return exact.slice(0, 4);
    const fallback = JEWELRY_CATALOG.filter((p) => p.type === atelierType);
    return fallback.slice(0, 4);
  }, [atelierType, atelierMetal, atelierStyle]);

  const atelierEstimate = useMemo(() => {
    const baseByType = { Ring: 1250, Necklace: 1580, Earrings: 960, Bracelet: 1420 };
    const metalAdd = { 'Champagne Gold': 450, 'Soft Silver': 120, 'Muted Rose Gold': 490 };
    const styleAdd = { Minimalist: 0, Luxury: 780 };
    const stoneAdd = {
      'GIA Diamond': 1150,
      'South Sea Pearl': 540,
      'Champagne Sapphire': 680,
      'Pure Sculpted Metal': 0,
    };
    return (
      baseByType[atelierType] +
      metalAdd[atelierMetal] +
      styleAdd[atelierStyle] +
      stoneAdd[atelierStone]
    );
  }, [atelierType, atelierMetal, atelierStyle, atelierStone]);

  const handleCommissionBespoke = () => {
    const bespokeItem = {
      id: `bespoke-${atelierType}-${atelierMetal}-${atelierStyle}-${atelierStone}`,
      name: `Bespoke Atelier ${atelierStyle} ${atelierType} (${atelierStone})`,
      price: atelierEstimate,
      image: ATELIER_PREVIEWS[atelierType],
      category: 'Bespoke Jewelry Atelier',
      material: atelierMetal,
      sizes: ['Custom Fit'],
    };
    handleAddToCart(bespokeItem, 1, 'Custom Atelier Fit');
    setCartDrawerOpen(true);
  };

  /* ==================== RENDER: HOME PAGE ==================== */
  const renderHomePage = () => (
    <div>
      {/* 1. Grand Hero Section */}
      <section className="hero-section">
        <div className="hero-ornament-circle" />
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">Maison Aurelle • Collection 2026</span>
            <h1 className="hero-title">
              Sculpted Light in
              <span>Champagne Gold</span>
            </h1>
            <p className="hero-description">
              Discover hand-finished fine jewelry crafted in recycled 18k champagne gold,
              platinum-grade silver, and GIA-certified diamonds. Designed in Paris for effortless
              radiance from sunlit mornings to candlelit soirées.
            </p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-luxury"
                onClick={() => handleNavigate('shop')}
              >
                Explore Collection
                <span>→</span>
              </button>
              <button
                type="button"
                className="btn-outline-gold"
                onClick={() => handleNavigate('atelier')}
              >
                Enter Jewelry Atelier
              </button>
            </div>

            <div className="hero-metrics">
              <div className="hero-metric-item">
                <strong>18k</strong>
                <span>Recycled Champagne Gold</span>
              </div>
              <div className="hero-metric-item">
                <strong>GIA</strong>
                <span>Certified Natural Diamonds</span>
              </div>
              <div className="hero-metric-item">
                <strong>48+</strong>
                <span>Atelier Creations</span>
              </div>
            </div>
          </div>

          <div className="hero-visual-wrapper">
            <div className="hero-arch-frame">
              <img
                src={PHOTOS.goldNecklace1}
                alt="Maison Aurelle 18k Champagne Gold Medallion"
              />
            </div>
            <div className="hero-floating-card">
              <small>Signature Piece • 2026</small>
              <p>Soleil Sunburst 18k Medallion</p>
              <button
                type="button"
                className="btn-text-link"
                style={{ marginTop: '8px', fontSize: '0.72rem' }}
                onClick={() => handleOpenProductDetails(JEWELRY_CATALOG[20])}
              >
                View Creation ($1,480)
              </button>
            </div>
          </div>
        </div>
      </section>

      <hr className="gold-divider" />

      {/* 2. Featured Collections Mosaic */}
      <section className="section-block reveal-block">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">Curated Universes</span>
            <h2 className="section-title">
              Featured <em>Collections</em>
            </h2>
            <p className="section-subtitle">
              Four iconic silhouettes conceived by our Parisian goldsmiths.
            </p>
          </div>

          <div className="collections-mosaic">
            {[
              {
                title: 'Rings',
                subtitle: 'Solitaires & Signets',
                img: PHOTOS.diamondRing1,
                page: 'rings',
              },
              {
                title: 'Necklaces',
                subtitle: 'Medallions & Pearls',
                img: PHOTOS.pearlNecklace,
                page: 'necklaces',
              },
              {
                title: 'Earrings',
                subtitle: 'Sculpted Hoops & Drops',
                img: PHOTOS.earringsPearl,
                page: 'earrings',
              },
              {
                title: 'Bracelets',
                subtitle: 'Tennis Lines & Cuffs',
                img: PHOTOS.braceletGold,
                page: 'bracelets',
              },
            ].map((col) => (
              <div
                key={col.title}
                className="collection-editorial-card"
                onClick={() => handleNavigate(col.page)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleNavigate(col.page)}
              >
                <img src={col.img} alt={col.title} />
                <div className="collection-card-overlay">
                  <span>{col.subtitle}</span>
                  <h3>{col.title}</h3>
                  <span style={{ color: 'var(--ivory-soft)', letterSpacing: '0.14em' }}>
                    Discover →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Feature: "Find Your Perfect Jewelry" */}
      <section className="section-block reveal-block" style={{ paddingTop: '20px' }}>
        <div className="container">
          <div className="finder-box">
            <div className="section-header-center" style={{ marginBottom: '32px' }}>
              <span className="eyebrow">Personal Styling Concierge</span>
              <h2 className="section-title">
                Find Your <em>Perfect Jewelry</em>
              </h2>
              <p className="section-subtitle">
                Select your aesthetic mood, preferred precious metal, and silhouette to reveal
                pieces tailored to your signature style.
              </p>
            </div>

            <div className="finder-steps-grid">
              <div className="finder-group">
                <label>1. Aesthetic Mood</label>
                <div className="finder-pills">
                  {['Romantic', 'Minimalist', 'Gala'].map((mood) => (
                    <button
                      key={mood}
                      type="button"
                      className={`finder-pill ${finderMood === mood ? 'active' : ''}`}
                      onClick={() => setFinderMood(mood)}
                    >
                      {mood === 'Gala' ? 'Evening Gala' : mood}
                    </button>
                  ))}
                </div>
              </div>

              <div className="finder-group">
                <label>2. Precious Metal</label>
                <div className="finder-pills">
                  {['Champagne Gold', 'Soft Silver', 'Muted Rose Gold'].map((metal) => (
                    <button
                      key={metal}
                      type="button"
                      className={`finder-pill ${finderMetal === metal ? 'active' : ''}`}
                      onClick={() => setFinderMetal(metal)}
                    >
                      {metal}
                    </button>
                  ))}
                </div>
              </div>

              <div className="finder-group">
                <label>3. Jewelry Silhouette</label>
                <div className="finder-pills">
                  {['All', 'Ring', 'Necklace', 'Earrings', 'Bracelet'].map((piece) => (
                    <button
                      key={piece}
                      type="button"
                      className={`finder-pill ${finderPiece === piece ? 'active' : ''}`}
                      onClick={() => setFinderPiece(piece)}
                    >
                      {piece === 'All' ? 'Any Piece' : `${piece}s`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="products-grid">
              {(finderRecommendations.length > 0
                ? finderRecommendations
                : bestSellers
              ).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                  onSelectProduct={handleOpenProductDetails}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Best Sellers */}
      <section className="section-block reveal-block">
        <div className="container">
          <div className="section-header-split">
            <div>
              <span className="eyebrow">Most Coveted</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Maison <em>Best Sellers</em>
              </h2>
            </div>
            <button
              type="button"
              className="btn-text-link"
              onClick={() => {
                setOnlyPopular(true);
                setOnlyNew(false);
                handleNavigate('shop');
              }}
            >
              View All Best Sellers →
            </button>
          </div>

          <div className="products-grid">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onSelectProduct={handleOpenProductDetails}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. New Arrivals */}
      <section className="section-block section-pearl reveal-block">
        <div className="container">
          <div className="section-header-split">
            <div>
              <span className="eyebrow">Autumn / Winter 2026</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Fresh <em>New Arrivals</em>
              </h2>
            </div>
            <button
              type="button"
              className="btn-text-link"
              onClick={() => {
                setOnlyNew(true);
                setOnlyPopular(false);
                handleNavigate('shop');
              }}
            >
              Explore New Creations →
            </button>
          </div>

          <div className="products-grid">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onSelectProduct={handleOpenProductDetails}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. UNIQUE LUXURY CONFIGURATOR: "Jewelry Atelier" */}
      <section id="jewelry-atelier-section" className="section-block atelier-section reveal-block">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">Interactive Haute Joaillerie Studio</span>
            <h2 className="section-title">
              The <em>Jewelry Atelier</em>
            </h2>
            <p className="section-subtitle">
              Step inside our virtual Place Vendôme studio. Compose your desired silhouette,
              precious alloy, and aesthetic direction to preview a bespoke commission and curated
              ready-to-wear matches.
            </p>
          </div>

          <div className="atelier-studio-grid">
            {/* Left: Studio Controls */}
            <div className="atelier-controls-panel">
              <div className="atelier-control-group">
                <h4>I. Choose Jewelry Creation</h4>
                <div className="atelier-options-row four">
                  {['Ring', 'Necklace', 'Earrings', 'Bracelet'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={`atelier-option-tile ${atelierType === type ? 'selected' : ''}`}
                      onClick={() => setAtelierType(type)}
                    >
                      <span>{type}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="atelier-control-group">
                <h4>II. Select Precious Alloy</h4>
                <div className="atelier-options-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                  {[
                    { name: 'Champagne Gold', swatch: 'swatch-gold' },
                    { name: 'Soft Silver', swatch: 'swatch-silver' },
                    { name: 'Muted Rose Gold', swatch: 'swatch-rose' },
                  ].map((m) => (
                    <button
                      key={m.name}
                      type="button"
                      className={`atelier-option-tile ${atelierMetal === m.name ? 'selected' : ''}`}
                      onClick={() => setAtelierMetal(m.name)}
                    >
                      <span className={`metal-swatch ${m.swatch}`} />
                      <span>{m.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="atelier-control-group">
                <h4>III. Architectural Direction</h4>
                <div className="atelier-options-row">
                  {[
                    { id: 'Minimalist', desc: 'Clean Parisian lines & satin polish' },
                    { id: 'Luxury', desc: 'Opulent pavé & heirloom brilliance' },
                  ].map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      className={`atelier-option-tile ${atelierStyle === st.id ? 'selected' : ''}`}
                      onClick={() => setAtelierStyle(st.id)}
                    >
                      <strong>{st.id}</strong>
                      <small style={{ color: 'var(--taupe-body)', fontSize: '0.74rem' }}>
                        {st.desc}
                      </small>
                    </button>
                  ))}
                </div>
              </div>

              <div className="atelier-control-group" style={{ marginBottom: 0 }}>
                <h4>IV. Center Gemstone Signature</h4>
                <div className="atelier-options-row">
                  {[
                    'GIA Diamond',
                    'South Sea Pearl',
                    'Champagne Sapphire',
                    'Pure Sculpted Metal',
                  ].map((stone) => (
                    <button
                      key={stone}
                      type="button"
                      className={`atelier-option-tile ${atelierStone === stone ? 'selected' : ''}`}
                      onClick={() => setAtelierStone(stone)}
                    >
                      <span>{stone}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Live Atelier Blueprint & Bespoke Summary */}
            <div className="atelier-preview-panel">
              <div>
                <span className="atelier-blueprint-badge">
                  ✦ Atelier Dossier N° 2026-{atelierType.slice(0, 2).toUpperCase()}
                </span>

                <div className="atelier-preview-visual">
                  <img
                    src={ATELIER_PREVIEWS[atelierType]}
                    alt={`Bespoke ${atelierType}`}
                    className="atelier-preview-img"
                  />
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.85rem',
                        margin: '0 0 8px',
                        lineHeight: 1.15,
                      }}
                    >
                      {atelierStyle} {atelierType} in {atelierMetal}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--taupe-body)', margin: 0 }}>
                      Hand-forged to order in our Geneva workshop featuring {atelierStone} with
                      individual laser hallmarking.
                    </p>
                    <ul className="atelier-spec-list">
                      <li>
                        <strong>Alloy</strong>
                        {atelierMetal}
                      </li>
                      <li>
                        <strong>Gemstone</strong>
                        {atelierStone}
                      </li>
                      <li>
                        <strong>Crafting Time</strong>
                        10–14 Business Days
                      </li>
                      <li>
                        <strong>Atelier Estimate</strong>
                        ${atelierEstimate.toLocaleString()}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '14px',
                  paddingTop: '20px',
                  borderTop: '1px solid var(--pearl-border)',
                }}
              >
                <div>
                  <small style={{ color: 'var(--stone-muted)', display: 'block' }}>
                    Bespoke Atelier Valuation
                  </small>
                  <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem' }}>
                    ${atelierEstimate.toLocaleString()}
                  </strong>
                </div>
                <button
                  type="button"
                  className="btn-luxury"
                  onClick={handleCommissionBespoke}
                >
                  Commission Bespoke Piece
                </button>
              </div>
            </div>
          </div>

          {/* Matching Ready-to-Wear Pieces from Atelier Selection */}
          <div style={{ marginTop: '48px' }}>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.65rem',
                marginBottom: '20px',
              }}
            >
              Ready-to-Wear Creations Matching Your Atelier Profile
            </h3>
            <div className="products-grid">
              {atelierMatches.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                  onSelectProduct={handleOpenProductDetails}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Trending Now */}
      <section className="section-block reveal-block">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">Editorial Spotlight</span>
            <h2 className="section-title">
              Trending <em>Now</em>
            </h2>
          </div>

          <div className="products-grid">
            {trendingNow.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onSelectProduct={handleOpenProductDetails}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Our Craftsmanship */}
      <section className="section-block section-pearl reveal-block">
        <div className="container craft-grid">
          <div className="craft-image-stack">
            <img
              src={PHOTOS.luxuryFlatlay}
              alt="Maison Aurelle Goldsmith Craftsmanship"
              className="craft-main-img"
            />
            <img
              src={PHOTOS.diamondRing2}
              alt="Hand-set GIA Diamonds"
              className="craft-secondary-img"
            />
          </div>

          <div>
            <span className="eyebrow">Savoir-Faire • Since 1998</span>
            <h2 className="section-title">
              Our <em>Craftsmanship</em>
            </h2>
            <p style={{ color: 'var(--taupe-body)', marginBottom: '18px' }}>
              Every Maison Aurelle creation passes through the hands of seven master artisans—from
              initial gouache watercolor sketches in Paris to lost-wax casting and microscopic
              pavé stone setting in Geneva.
            </p>
            <p style={{ color: 'var(--taupe-body)', marginBottom: '28px' }}>
              We exclusively refine 100% RJC-certified recycled 18k champagne gold and source
              conflict-free GIA diamonds selected for exceptional fire and symmetry.
            </p>
            <button
              type="button"
              className="btn-outline-gold"
              onClick={() => handleNavigate('about')}
            >
              Read Our Maison Heritage
            </button>
          </div>
        </div>
      </section>

      {/* 9. Brand Advantages & Newsletter */}
      <section className="section-block reveal-block">
        <div className="container">
          <div className="advantages-grid" style={{ marginBottom: '68px' }}>
            {[
              {
                icon: '✦',
                title: 'GIA Certified Stones',
                desc: 'Every solitaire and diamond creation includes an official gemological dossier.',
              },
              {
                icon: '❖',
                title: 'Insured Express Courier',
                desc: 'Complimentary armored doorstep delivery in discreet luxury packaging.',
              },
              {
                icon: '✧',
                title: 'Lifetime Atelier Care',
                desc: 'Annual ultrasonic spa cleaning, rhodium refresh, and prong inspection.',
              },
              {
                icon: '♡',
                title: 'Silk Coffret & Engraving',
                desc: 'Complimentary interior calligraphy engraving and hand-tied silk ribbon.',
              },
            ].map((adv) => (
              <div key={adv.title} className="advantage-card">
                <div className="advantage-icon-ring">{adv.icon}</div>
                <h3>{adv.title}</h3>
                <p>{adv.desc}</p>
              </div>
            ))}
          </div>

          {/* Newsletter Invitation */}
          <div className="newsletter-banner">
            <span className="eyebrow">Private Salon Invitations</span>
            <h2 className="section-title">
              Join the <em>Aurelle Circle</em>
            </h2>
            <p className="section-subtitle">
              Receive early access to limited high-jewelry capsules, private trunk shows, and
              enjoy 10% welcome privilege with code <strong>AURELLE10</strong>.
            </p>
            <form
              className="newsletter-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (!homeNewsletterEmail.trim()) return;
                setHomeNewsletterDone(true);
                setHomeNewsletterEmail('');
              }}
            >
              <input
                type="email"
                className="newsletter-input"
                placeholder="Enter your email address"
                value={homeNewsletterEmail}
                onChange={(e) => setHomeNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-luxury">
                Subscribe
              </button>
            </form>
            {homeNewsletterDone && (
              <p style={{ color: 'var(--champagne-dark)', marginTop: '14px', fontWeight: 500 }}>
                ✓ Thank you. Your private invitation and code AURELLE10 are ready.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );

  /* ==================== RENDER: SHOP & CATEGORY PAGES ==================== */
  const renderCatalogPage = () => {
    const pageMeta = {
      shop: {
        eyebrow: 'Complete Haute Joaillerie Archive',
        title: 'All Jewelry Creations',
        desc: 'Explore 48 handcrafted rings, necklaces, earrings, bracelets, and bridal suites.',
        subCats: ALL_CATEGORIES,
      },
      rings: {
        eyebrow: 'Rings Collection',
        title: 'Sculpted Rings & Solitaires',
        desc: 'From everyday 18k champagne gold bands to GIA-certified engagement solitaires.',
        subCats: ['All', 'Gold Rings', 'Silver Rings', 'Diamond Rings', 'Engagement Rings'],
      },
      necklaces: {
        eyebrow: 'Necklaces Collection',
        title: 'Medallions, Chains & Pearls',
        desc: 'Luminous 18k gold chains, diamond rivières, and South Sea pearl strands.',
        subCats: ['All', 'Gold Necklaces', 'Silver Necklaces', 'Pearl Jewelry'],
      },
      earrings: {
        eyebrow: 'Earrings Collection',
        title: 'Huggies, Hoops & Chandelier Drops',
        desc: 'Feather-light architectural hoops, baroque pearls, and cascading diamonds.',
        subCats: [],
      },
      bracelets: {
        eyebrow: 'Bracelets Collection',
        title: 'Tennis Lines & Sculpted Cuffs',
        desc: 'Articulated diamond tennis bracelets and hinged 18k gold wrist cuffs.',
        subCats: [],
      },
    }[currentPage] || {
      eyebrow: 'Collection',
      title: 'Maison Aurelle',
      desc: '',
      subCats: ALL_CATEGORIES,
    };

    return (
      <div>
        <div className="collection-hero-banner">
          <div className="container">
            <span className="eyebrow">{pageMeta.eyebrow}</span>
            <h1 className="section-title">{pageMeta.title}</h1>
            <p className="section-subtitle">{pageMeta.desc}</p>
          </div>
        </div>

        <section className="section-block" style={{ paddingTop: '44px' }}>
          <div className="container">
            {/* Filters & Sorting Toolbar */}
            <div className="catalog-toolbar">
              {pageMeta.subCats.length > 0 && (
                <div className="category-pills-scroll">
                  {pageMeta.subCats.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}

              <div className="catalog-controls-row">
                <div className="filter-select-group">
                  <select
                    className="luxury-select"
                    value={selectedMaterial}
                    onChange={(e) => setSelectedMaterial(e.target.value)}
                    aria-label="Filter by Material"
                  >
                    <option value="All">All Materials</option>
                    <option value="Champagne Gold">18k Champagne Gold</option>
                    <option value="Soft Silver">Platinum &amp; Soft Silver</option>
                    <option value="Muted Rose Gold">Muted Rose Gold</option>
                    <option value="Pearl & Gold">Pearl &amp; Gold</option>
                  </select>

                  <select
                    className="luxury-select"
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    aria-label="Filter by Price"
                  >
                    <option value="All">All Prices</option>
                    <option value="under800">Under $800</option>
                    <option value="800to1800">$800 – $1,800</option>
                    <option value="1800to3500">$1,800 – $3,500</option>
                    <option value="over3500">$3,500 &amp; Above</option>
                  </select>

                  <button
                    type="button"
                    className={`filter-chip ${onlyPopular ? 'active' : ''}`}
                    onClick={() => setOnlyPopular((v) => !v)}
                  >
                    ★ Best Sellers
                  </button>

                  <button
                    type="button"
                    className={`filter-chip ${onlyNew ? 'active' : ''}`}
                    onClick={() => setOnlyNew((v) => !v)}
                  >
                    ✦ New Arrivals
                  </button>
                </div>

                <div className="filter-select-group">
                  <span style={{ fontSize: '0.82rem', color: 'var(--stone-muted)' }}>
                    {filteredCatalog.length} {filteredCatalog.length === 1 ? 'piece' : 'pieces'}
                  </span>
                  <select
                    className="luxury-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort products"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="newest">Newest Arrivals</option>
                  </select>
                </div>
              </div>
            </div>

            {filteredCatalog.length === 0 ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '64px 20px',
                  backgroundColor: 'var(--pearl-beige)',
                  borderRadius: 'var(--radius-lg)',
                }}
              >
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', margin: '0 0 10px' }}>
                  No pieces match your current filters
                </h3>
                <p style={{ color: 'var(--taupe-body)', marginBottom: '22px' }}>
                  Reset your filters to explore all handcrafted Maison Aurelle pieces.
                </p>
                <button
                  type="button"
                  className="btn-luxury"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedMaterial('All');
                    setPriceRange('All');
                    setOnlyPopular(false);
                    setOnlyNew(false);
                    setSearchQuery('');
                  }}
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="products-grid">
                {filteredCatalog.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onAddToCart={handleAddToCart}
                    onSelectProduct={handleOpenProductDetails}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    );
  };

  /* ==================== RENDER: PRODUCT DETAILS PAGE ==================== */
  const renderProductDetailsPage = () => {
    const product = selectedProduct || JEWELRY_CATALOG[0];
    const gallery = product.gallery || [product.image];
    const isSaved = wishlist.includes(product.id);
    const relatedProducts = JEWELRY_CATALOG.filter(
      (p) => p.id !== product.id && (p.category === product.category || p.type === product.type)
    ).slice(0, 4);

    return (
      <section className="section-block" style={{ paddingTop: '42px' }}>
        <div className="container">
          {/* Breadcrumb */}
          <div
            style={{
              display: 'flex',
              gap: '10px',
              alignItems: 'center',
              fontSize: '0.8rem',
              color: 'var(--stone-muted)',
              marginBottom: '28px',
            }}
          >
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}
            >
              Home
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => handleSelectCategoryFromFooter(product.category)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}
            >
              {product.category}
            </button>
            <span>/</span>
            <span style={{ color: 'var(--espresso-ink)', fontWeight: 500 }}>{product.name}</span>
          </div>

          <div className="pdp-grid">
            {/* Gallery */}
            <div className="pdp-gallery">
              <div className="pdp-thumbs">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`pdp-thumb-btn ${pdpImageIdx === idx ? 'active' : ''}`}
                    onClick={() => setPdpImageIdx(idx)}
                  >
                    <img src={imgUrl} alt={`${product.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>

              <div className="pdp-main-stage">
                <img
                  src={gallery[pdpImageIdx] || product.image}
                  alt={product.name}
                />
              </div>
            </div>

            {/* Product Info */}
            <div>
              <span className="eyebrow">{product.category}</span>
              <h1 className="section-title" style={{ fontSize: '2.65rem' }}>
                {product.name}
              </h1>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  marginBottom: '18px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2rem',
                    fontWeight: 600,
                    color: 'var(--champagne-dark)',
                  }}
                >
                  ${product.price.toLocaleString()}
                </span>
                <span style={{ fontSize: '0.86rem', color: 'var(--taupe-body)' }}>
                  ★ {product.rating.toFixed(1)} ({product.reviews} collector reviews)
                </span>
              </div>

              <p style={{ color: 'var(--taupe-body)', fontSize: '1rem', marginBottom: '24px' }}>
                {product.description}
              </p>

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <label
                    style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      fontWeight: 600,
                      color: 'var(--champagne-dark)',
                    }}
                  >
                    Select Size / Length
                  </label>
                  <div className="pdp-size-grid">
                    {product.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        className={`size-box-btn ${pdpSize === sz ? 'active' : ''}`}
                        onClick={() => setPdpSize(sz)}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity + Actions */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
                <div className="qty-stepper">
                  <button
                    type="button"
                    onClick={() => setPdpQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span>{pdpQty}</span>
                  <button
                    type="button"
                    onClick={() => setPdpQty((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="btn-luxury"
                  onClick={() => handleAddToCart(product, pdpQty, pdpSize)}
                >
                  Add to Shopping Bag — ${(product.price * pdpQty).toLocaleString()}
                </button>

                <button
                  type="button"
                  className="btn-outline-gold"
                  onClick={() => handleToggleWishlist(product.id)}
                >
                  {isSaved ? '♥ Saved in Wishlist' : '♡ Add to Wishlist'}
                </button>
              </div>

              {/* Specifications Card */}
              <div className="pdp-specs-card">
                <div>
                  <small style={{ color: 'var(--stone-muted)', textTransform: 'uppercase', fontSize: '0.7rem' }}>
                    Precious Material
                  </small>
                  <div style={{ fontWeight: 600 }}>{product.material}</div>
                </div>
                <div>
                  <small style={{ color: 'var(--stone-muted)', textTransform: 'uppercase', fontSize: '0.7rem' }}>
                    Gemstone &amp; Setting
                  </small>
                  <div style={{ fontWeight: 600 }}>{product.stone}</div>
                </div>
                <div>
                  <small style={{ color: 'var(--stone-muted)', textTransform: 'uppercase', fontSize: '0.7rem' }}>
                    Atelier Weight
                  </small>
                  <div style={{ fontWeight: 600 }}>{product.weight}</div>
                </div>
                <div>
                  <small style={{ color: 'var(--stone-muted)', textTransform: 'uppercase', fontSize: '0.7rem' }}>
                    Presentation
                  </small>
                  <div style={{ fontWeight: 600 }}>Silk Coffret &amp; GIA Certificate</div>
                </div>
              </div>
            </div>
          </div>

          {/* You May Also Like */}
          <div style={{ marginTop: '84px' }}>
            <div className="section-header-center">
              <span className="eyebrow">Curated Pairings</span>
              <h2 className="section-title">
                You May <em>Also Like</em>
              </h2>
            </div>
            <div className="products-grid">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  isWishlisted={wishlist.includes(item.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                  onSelectProduct={handleOpenProductDetails}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  };

  /* ==================== RENDER: WISHLIST PAGE ==================== */
  const renderWishlistPage = () => {
    const savedProducts = JEWELRY_CATALOG.filter((p) => wishlist.includes(p.id));

    return (
      <section className="section-block" style={{ paddingTop: '48px' }}>
        <div className="container">
          <div className="section-header-split">
            <div>
              <span className="eyebrow">Your Private Curation</span>
              <h1 className="section-title" style={{ marginBottom: 0 }}>
                Saved <em>Wishlist</em> ({savedProducts.length})
              </h1>
            </div>
            {savedProducts.length > 0 && (
              <button
                type="button"
                className="btn-luxury"
                onClick={() => {
                  savedProducts.forEach((p) =>
                    handleAddToCart(p, 1, p.sizes ? p.sizes[0] : 'Standard')
                  );
                  setWishlist([]);
                  setCartDrawerOpen(true);
                }}
              >
                Move All to Shopping Bag
              </button>
            )}
          </div>

          {savedProducts.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '72px 24px',
                backgroundColor: 'var(--pearl-beige)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--pearl-border)',
              }}
            >
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem', margin: '0 0 12px' }}>
                Your Wishlist is Awaiting Inspiration
              </h3>
              <p style={{ color: 'var(--taupe-body)', marginBottom: '26px' }}>
                Tap the heart emblem on any creation to curate your personal jewelry wardrobe.
              </p>
              <button
                type="button"
                className="btn-luxury"
                onClick={() => handleNavigate('shop')}
              >
                Explore the Collection
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {savedProducts.map((product) => (
                <div key={product.id} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <ProductCard
                    product={product}
                    isWishlisted={true}
                    onToggleWishlist={handleToggleWishlist}
                    onAddToCart={handleAddToCart}
                    onSelectProduct={handleOpenProductDetails}
                  />
                  <button
                    type="button"
                    className="btn-outline-gold"
                    style={{ width: '100%', padding: '10px 16px', fontSize: '0.75rem' }}
                    onClick={() => handleMoveWishlistToCart(product)}
                  >
                    Move to Shopping Bag →
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  };

  /* ==================== RENDER: SHOPPING CART PAGE ==================== */
  const renderCartPage = () => (
    <section className="section-block" style={{ paddingTop: '48px' }}>
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">Maison Aurelle Checkout</span>
            <h1 className="section-title" style={{ marginBottom: 0 }}>
              Your <em>Shopping Bag</em> ({totalCartItems})
            </h1>
          </div>
          <button
            type="button"
            className="btn-text-link"
            onClick={() => handleNavigate('shop')}
          >
            ← Continue Exploring
          </button>
        </div>

        {orderCompleted && (
          <div
            style={{
              backgroundColor: 'var(--pearl-beige)',
              border: '1px solid var(--champagne-gold)',
              borderRadius: 'var(--radius-lg)',
              padding: '32px',
              marginBottom: '32px',
              textAlign: 'center',
            }}
          >
            <span className="eyebrow">Order Confirmed</span>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', margin: '6px 0' }}>
              Thank You for Your Maison Aurelle Order
            </h3>
            <p style={{ color: 'var(--taupe-body)', margin: '0 0 14px' }}>
              Atelier Dossier Reference: <strong>{orderCompleted}</strong>. Our concierge is
              preparing your GIA certificates and silk gift coffret.
            </p>
            <button
              type="button"
              className="btn-outline-gold"
              onClick={() => setOrderCompleted(null)}
            >
              Dismiss Notice
            </button>
          </div>
        )}

        {cart.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '72px 24px',
              backgroundColor: 'var(--pearl-beige)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--pearl-border)',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem', margin: '0 0 12px' }}>
              Your Shopping Bag is Currently Empty
            </h3>
            <p style={{ color: 'var(--taupe-body)', marginBottom: '26px' }}>
              Discover 18k champagne gold creations, South Sea pearls, and GIA diamond solitaires.
            </p>
            <button
              type="button"
              className="btn-luxury"
              onClick={() => handleNavigate('shop')}
            >
              Discover Fine Jewelry
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            {/* Cart Line Items */}
            <div>
              {cart.map((item) => (
                <div key={`${item.id}-${item.size}`} className="cart-item-row">
                  <img
                    src={item.image}
                    alt={item.name}
                    onClick={() => {
                      const full = JEWELRY_CATALOG.find((p) => p.id === item.id);
                      if (full) handleOpenProductDetails(full);
                    }}
                  />
                  <div>
                    <small
                      style={{
                        fontSize: '0.72rem',
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: 'var(--champagne-dark)',
                      }}
                    >
                      {item.category} • {item.material}
                    </small>
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.4rem',
                        margin: '4px 0',
                      }}
                    >
                      {item.name}
                    </h3>
                    <p style={{ fontSize: '0.84rem', color: 'var(--taupe-body)', margin: '0 0 12px' }}>
                      Size: <strong>{item.size}</strong> • Unit Price: $
                      {item.price.toLocaleString()}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div className="qty-stepper">
                        <button
                          type="button"
                          onClick={() => handleUpdateCartQty(item.id, item.size, -1)}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => handleUpdateCartQty(item.id, item.size, 1)}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveCartItem(item.id, item.size)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--rose-gold)',
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          textDecoration: 'underline',
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem' }}>
                      ${(item.price * item.quantity).toLocaleString()}
                    </strong>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="summary-card">
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem', margin: '0 0 20px' }}>
                Order Summary
              </h3>

              <div className="summary-line">
                <span>Subtotal ({totalCartItems} pieces)</span>
                <span>${cartSubtotal.toLocaleString()}</span>
              </div>

              <div className="summary-line">
                <span>Insured Armored Courier</span>
                <span>{shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}</span>
              </div>

              <div className="summary-line">
                <span>Signature Silk Gift Coffret</span>
                <span>Included</span>
              </div>

              {discountAmount > 0 && (
                <div className="summary-line" style={{ color: 'var(--champagne-dark)', fontWeight: 600 }}>
                  <span>Private Privilege (10%)</span>
                  <span>−${discountAmount.toLocaleString()}</span>
                </div>
              )}

              {/* Promo Code */}
              <div style={{ display: 'flex', gap: '8px', margin: '18px 0' }}>
                <input
                  type="text"
                  placeholder="Code: AURELLE10"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  className="newsletter-input"
                  style={{ padding: '10px 14px', fontSize: '0.82rem' }}
                />
                <button
                  type="button"
                  className="btn-outline-gold"
                  style={{ padding: '10px 16px', fontSize: '0.74rem' }}
                  onClick={() => {
                    if (promoInput.trim().toUpperCase() === 'AURELLE10') {
                      setDiscountRate(0.1);
                      showToast('Privilege code AURELLE10 applied (10% off)');
                    } else {
                      showToast('Try privilege code AURELLE10');
                    }
                  }}
                >
                  Apply
                </button>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <span>${grandTotal.toLocaleString()}</span>
              </div>

              <button
                type="button"
                className="btn-luxury"
                style={{ width: '100%', marginTop: '22px' }}
                onClick={() => {
                  const ref = `AUR-${Math.floor(100000 + Math.random() * 900000)}`;
                  setOrderCompleted(ref);
                  setCart([]);
                  setDiscountRate(0);
                  showToast('Your Maison Aurelle order has been placed!');
                }}
              >
                Complete Insured Checkout
              </button>
            </aside>
          </div>
        )}
      </div>
    </section>
  );

  /* ==================== RENDER: ABOUT US PAGE ==================== */
  const renderAboutPage = () => (
    <div>
      <div className="collection-hero-banner">
        <div className="container">
          <span className="eyebrow">Our Heritage • Place Vendôme</span>
          <h1 className="section-title">
            The Story of <em>Maison Aurelle</em>
          </h1>
          <p className="section-subtitle">
            Founded in Paris with a devotion to warm champagne gold, architectural purity, and
            generational savoir-faire.
          </p>
        </div>
      </div>

      <section className="section-block">
        <div className="container craft-grid" style={{ marginBottom: '72px' }}>
          <div>
            <span className="eyebrow">1998 — 2026</span>
            <h2 className="section-title">
              Sculpting <em>Luminous Heirlooms</em>
            </h2>
            <p style={{ color: 'var(--taupe-body)', marginBottom: '16px' }}>
              Maison Aurelle began as an intimate Parisian design studio dedicated to softening the
              brilliance of high jewelry. Rather than stark metallic contrasts, our metallurgists
              developed a proprietary 18k Champagne Gold alloy—blending pure gold with warm silver
              and a whisper of copper to flatter every skin undertone.
            </p>
            <p style={{ color: 'var(--taupe-body)', marginBottom: '26px' }}>
              Today, our ateliers in Paris and Geneva unite traditional hand-engraving with
              sustainable traceable sourcing, crafting pieces meant to be worn effortlessly every
              day and cherished across generations.
            </p>
            <button
              type="button"
              className="btn-luxury"
              onClick={() => handleNavigate('atelier')}
            >
              Experience the Jewelry Atelier
            </button>
          </div>

          <div className="craft-image-stack">
            <img
              src={PHOTOS.goldNecklace1}
              alt="Maison Aurelle Paris Atelier"
              className="craft-main-img"
            />
            <img
              src={PHOTOS.earringsPearl}
              alt="South Sea Pearls"
              className="craft-secondary-img"
            />
          </div>
        </div>

        <div className="container advantages-grid">
          {[
            {
              icon: '100%',
              title: 'Recycled 18k Gold',
              desc: 'Certified Responsible Jewellery Council closed-loop precious metals.',
            },
            {
              icon: 'GIA',
              title: 'Top 2% Diamonds',
              desc: 'Hand-selected D–F color, VVS clarity diamonds with laser inscription.',
            },
            {
              icon: '7',
              title: 'Master Artisans',
              desc: 'Seven dedicated specialists touch every creation before hallmarking.',
            },
            {
              icon: '3',
              title: 'Global Salons',
              desc: 'Private viewing suites in Paris, Geneva, and Tashkent.',
            },
          ].map((stat) => (
            <div key={stat.title} className="advantage-card">
              <div className="advantage-icon-ring" style={{ fontWeight: 700, fontSize: '0.82rem' }}>
                {stat.icon}
              </div>
              <h3>{stat.title}</h3>
              <p>{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  /* ==================== RENDER: CONTACT PAGE ==================== */
  const renderContactPage = () => (
    <div>
      <div className="collection-hero-banner">
        <div className="container">
          <span className="eyebrow">Private Salons &amp; Concierge</span>
          <h1 className="section-title">
            Contact <em>Maison Aurelle</em>
          </h1>
          <p className="section-subtitle">
            Arrange a private bridal viewing, bespoke atelier commission, or personal styling
            consultation.
          </p>
        </div>
      </div>

      <section className="section-block">
        <div className="container">
          <div className="boutiques-grid">
            {[
              {
                city: 'Paris Flagship',
                address: '14 Place Vendôme, 75001 Paris, France',
                phone: '+33 (0)1 42 68 90 14',
                hours: 'Mon – Sat: 10:00 – 19:30',
              },
              {
                city: 'Geneva Atelier',
                address: '42 Rue du Rhône, 1204 Genève, Switzerland',
                phone: '+41 22 819 44 00',
                hours: 'Mon – Sat: 10:00 – 19:00',
              },
              {
                city: 'Tashkent Private Salon',
                address: '88 Amir Temur Avenue, Tashkent, Uzbekistan',
                phone: '+998 71 205 88 14',
                hours: 'Daily: 11:00 – 21:00',
              },
            ].map((salon) => (
              <div key={salon.city} className="boutique-card">
                <span className="eyebrow" style={{ marginBottom: '6px' }}>
                  Boutique Salon
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.55rem', margin: '0 0 10px' }}>
                  {salon.city}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--taupe-body)', margin: '0 0 8px' }}>
                  {salon.address}
                </p>
                <p style={{ fontSize: '0.88rem', color: 'var(--champagne-dark)', fontWeight: 600, margin: '0 0 6px' }}>
                  {salon.phone}
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--stone-muted)', margin: 0 }}>
                  {salon.hours}
                </p>
              </div>
            ))}
          </div>

          <div className="contact-form-card">
            <div className="section-header-center" style={{ marginBottom: '28px' }}>
              <span className="eyebrow">Concierge Desk</span>
              <h2 className="section-title" style={{ fontSize: '2.2rem' }}>
                Send a <em>Private Inquiry</em>
              </h2>
            </div>

            {contactSubmitted ? (
              <div style={{ textAlign: 'center', padding: '24px' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', margin: '0 0 10px' }}>
                  Your Message Has Been Received
                </h3>
                <p style={{ color: 'var(--taupe-body)', marginBottom: '20px' }}>
                  A dedicated Maison Aurelle Ambassador from our {contactForm.salon} salon will
                  respond within 2 hours.
                </p>
                <button
                  type="button"
                  className="btn-outline-gold"
                  onClick={() => setContactSubmitted(false)}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSubmitted(true);
                  showToast('Inquiry sent to Maison Aurelle Concierge');
                }}
              >
                <div className="form-grid-2">
                  <div className="luxury-field">
                    <label>Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Dildora Ne'matova"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    />
                  </div>
                  <div className="luxury-field">
                    <label>Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="luxury-field">
                    <label>Preferred Salon</label>
                    <select
                      value={contactForm.salon}
                      onChange={(e) => setContactForm({ ...contactForm, salon: e.target.value })}
                    >
                      <option>Paris — Place Vendôme</option>
                      <option>Geneva — Rue du Rhône</option>
                      <option>Tashkent — Amir Temur Salon</option>
                      <option>Virtual Video Consultation</option>
                    </select>
                  </div>
                  <div className="luxury-field">
                    <label>Subject</label>
                    <select
                      value={contactForm.topic}
                      onChange={(e) => setContactForm({ ...contactForm, topic: e.target.value })}
                    >
                      <option>Private Jewelry Consultation</option>
                      <option>Bespoke Atelier Commission</option>
                      <option>Bridal &amp; Engagement Diamonds</option>
                      <option>Order &amp; Worldwide Courier</option>
                    </select>
                  </div>
                </div>

                <div className="luxury-field">
                  <label>Your Message</label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Tell us about the occasion, preferred metal, or piece you are looking for..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  />
                </div>

                <div style={{ textAlign: 'center', marginTop: '10px' }}>
                  <button type="submit" className="btn-luxury">
                    Request Concierge Response
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="aurelle-app">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartCount={totalCartItems}
        wishlistCount={wishlist.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCartDrawer={() => setCartDrawerOpen(true)}
        pulseCart={pulseCart}
        pulseWishlist={pulseWishlist}
      />

      <main key={currentPage} className="aurelle-main">
        {currentPage === 'home' && renderHomePage()}
        {(currentPage === 'shop' ||
          currentPage === 'rings' ||
          currentPage === 'necklaces' ||
          currentPage === 'earrings' ||
          currentPage === 'bracelets') &&
          renderCatalogPage()}
        {currentPage === 'product-details' && renderProductDetailsPage()}
        {currentPage === 'wishlist' && renderWishlistPage()}
        {currentPage === 'cart' && renderCartPage()}
        {currentPage === 'about' && renderAboutPage()}
        {currentPage === 'contact' && renderContactPage()}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={handleSelectCategoryFromFooter}
      />

      {/* Slide-Over Quick Shopping Bag Drawer */}
      <div
        className={`cart-drawer-backdrop ${cartDrawerOpen ? 'open' : ''}`}
        onClick={() => setCartDrawerOpen(false)}
      />
      <aside
        className={`cart-drawer-panel ${cartDrawerOpen ? 'open' : ''}`}
        aria-label="Quick Shopping Bag"
      >
        <div className="cart-drawer-header">
          <div>
            <small
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--champagne-dark)',
              }}
            >
              Maison Aurelle
            </small>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.55rem', margin: 0 }}>
              Shopping Bag ({totalCartItems})
            </h3>
          </div>
          <button
            type="button"
            className="icon-action-btn"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Close Shopping Bag"
          >
            ✕
          </button>
        </div>

        <div className="cart-drawer-body">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 12px' }}>
              <p style={{ color: 'var(--taupe-body)', marginBottom: '20px' }}>
                Your shopping bag is currently empty.
              </p>
              <button
                type="button"
                className="btn-outline-gold"
                onClick={() => {
                  setCartDrawerOpen(false);
                  handleNavigate('shop');
                }}
              >
                Browse Collection
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`drawer-${item.id}-${item.size}`}
                style={{
                  display: 'flex',
                  gap: '14px',
                  paddingBottom: '16px',
                  marginBottom: '16px',
                  borderBottom: '1px solid var(--pearl-border)',
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: '72px',
                    height: '84px',
                    borderRadius: '8px',
                    objectFit: 'cover',
                  }}
                />
                <div style={{ flex: 1 }}>
                  <h4
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.12rem',
                      margin: '0 0 4px',
                    }}
                  >
                    {item.name}
                  </h4>
                  <small style={{ color: 'var(--stone-muted)', display: 'block', marginBottom: '8px' }}>
                    Size: {item.size} • ${item.price.toLocaleString()}
                  </small>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="qty-stepper" style={{ transform: 'scale(0.88)', transformOrigin: 'left' }}>
                      <button
                        type="button"
                        onClick={() => handleUpdateCartQty(item.id, item.size, -1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => handleUpdateCartQty(item.id, item.size, 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveCartItem(item.id, item.size)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--rose-gold)',
                        fontSize: '0.76rem',
                        cursor: 'pointer',
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '14px',
                fontFamily: 'var(--font-serif)',
                fontSize: '1.35rem',
                fontWeight: 600,
              }}
            >
              <span>Subtotal</span>
              <span>${cartSubtotal.toLocaleString()}</span>
            </div>
            <button
              type="button"
              className="btn-luxury"
              style={{ width: '100%' }}
              onClick={() => {
                setCartDrawerOpen(false);
                handleNavigate('cart');
              }}
            >
              View Full Bag &amp; Checkout
            </button>
          </div>
        )}
      </aside>

      {/* Luxury Toast Notification */}
      {toastMessage && (
        <div className="luxury-toast" role="status">
          <span style={{ color: 'var(--champagne-dark)', fontWeight: 700 }}>✦</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
