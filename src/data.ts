import { Handbag, Review } from './types';

export const INITIAL_PRODUCTS: Handbag[] = [
  {
    id: 'luxe-1',
    name: 'Classic Black Leather Handbag',
    price: 2999,
    originalPrice: 3999,
    discount: 25,
    rating: 4.8,
    reviewsCount: 142,
    features: ['Premium leather', 'Spacious design', 'Daily use', 'Gold hardware accents', 'Removable strap'],
    description: 'Expertly crafted from full-grain luxury leather, this classic black handbag combines timeless elegance with daily practicality. It features a spacious interior compartment with organizational pockets and double top handles for a comfortable carry.',
    images: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'Office Bags',
    stock: 12
  },
  {
    id: 'luxe-2',
    name: 'Rose Gold Party Handbag',
    price: 2499,
    originalPrice: 2999,
    discount: 16,
    rating: 4.9,
    reviewsCount: 98,
    features: ['Stylish look', 'Party wear', 'Lightweight', 'Metalic shimmer finish', 'Elegant chain strap'],
    description: 'Shine at any evening occasion with this stunning Rose Gold Party Handbag. Boasting a metallic shimmer finish and a dainty golden shoulder chain, this lightweight bag safely secures your night-out essentials in ultra-stylish fashion.',
    images: [
      'https://images.unsplash.com/photo-1566150905458-1bf1fc15aeb9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1598532187856-3c0f14a8bd0b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'Party Bags',
    stock: 8
  },
  {
    id: 'luxe-3',
    name: 'Luxury Tote Handbag',
    price: 3499,
    originalPrice: 4499,
    discount: 22,
    rating: 4.7,
    reviewsCount: 164,
    features: ['Large capacity', 'Office style', 'Premium finish', 'Padded laptop slot', 'Magnetic closure'],
    description: 'The ultimate professional accessory. This luxury tote offers a massive carrying capacity, complete with a specialized laptop slot and elegant inner lining. Perfectly designed for the modern working woman who refuses to compromise on style.',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'Tote Bags',
    stock: 15
  },
  {
    id: 'luxe-4',
    name: 'Designer Shoulder Bag',
    price: 2799,
    originalPrice: 3499,
    discount: 20,
    rating: 4.6,
    reviewsCount: 84,
    features: ['Trendy design', 'Adjustable strap', 'Textured faux-leather', 'Internal zip divider'],
    description: 'Add a contemporary touch to your outfit with our signature Designer Shoulder Bag. Defined by its unique modern shape, structured silhouette, and comfortable adjustable strap, this bag flows effortlessly from day to night.',
    images: [
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1598532187856-3c0f14a8bd0b?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'Designer Bags',
    stock: 10
  },
  {
    id: 'luxe-5',
    name: 'Women Casual Handbag',
    price: 1999,
    originalPrice: 2499,
    discount: 20,
    rating: 4.5,
    reviewsCount: 112,
    features: ['Comfortable', 'Everyday use', 'Soft-touch vegan leather', 'Quick-access back pocket'],
    description: 'Soft, versatile, and relaxed. This women’s casual handbag is the quintessential companion for brunch, errands, or a casual weekend stroll. Crafted with soft-touch leather and comfortable double handles.',
    images: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'Tote Bags',
    stock: 20
  },
  {
    id: 'luxe-6',
    name: 'Premium Sling Bag',
    price: 2299,
    originalPrice: 2799,
    discount: 17,
    rating: 4.7,
    reviewsCount: 130,
    features: ['Compact', 'Fashionable', 'Multi-pocket organization', 'Sleek metal zipper'],
    description: 'Go hands-free with the sleek and fashionable Premium Sling Bag. Designed for women on the move, it provides multiple compartments for smart phone, cards, lipstick, and keys while giving your silhouette a chic modern accent.',
    images: [
      'https://images.unsplash.com/photo-1598532187856-3c0f14a8bd0b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1566150905458-1bf1fc15aeb9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'Sling Bags',
    stock: 14
  },
  {
    id: 'luxe-7',
    name: 'Elegant Evening Clutch',
    price: 1899,
    originalPrice: 2299,
    discount: 17,
    rating: 4.8,
    reviewsCount: 75,
    features: ['Party collection', 'Stylish finish', 'Satin inner lining', 'Detachable chain'],
    description: 'The definition of sophisticated minimal glam. Our Elegant Evening Clutch features a satin-lined interior, structured shell design, and high-gloss metallic finish. Perfect for weddings, galas, and special milestones.',
    images: [
      'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1598532187856-3c0f14a8bd0b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1566150905458-1bf1fc15aeb9?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'Party Bags',
    stock: 9
  },
  {
    id: 'luxe-8',
    name: 'Luxury Brown Handbag',
    price: 3199,
    originalPrice: 3999,
    discount: 20,
    rating: 4.9,
    reviewsCount: 156,
    features: ['Classic design', 'Durable material', 'Vintage brown patina', 'Reinforced stitching'],
    description: 'Exude retro luxury with this gorgeous Brown patina Handbag. Tailored with heavy-duty reinforced stitching and structured side walls, this bag matures beautifully with age, developing an elegant customized character.',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'Designer Bags',
    stock: 11
  }
];

export const CATEGORIES = [
  {
    name: 'Office Bags',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=500',
    description: 'Professional, structured, and spacious designs for work.'
  },
  {
    name: 'Party Bags',
    image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc15aeb9?auto=format&fit=crop&q=80&w=500',
    description: 'Glittering, compact clutches and luxury wristlets.'
  },
  {
    name: 'Sling Bags',
    image: 'https://images.unsplash.com/photo-1598532187856-3c0f14a8bd0b?auto=format&fit=crop&q=80&w=500',
    description: 'Stylish hands-free crossbodies for active lifestyles.'
  },
  {
    name: 'Tote Bags',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=500',
    description: 'Everday spacious carry-alls made with high-quality vegan leather.'
  },
  {
    name: 'Designer Bags',
    image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=500',
    description: 'Statement pieces with signature hardware and high fashion cuts.'
  }
];

export const SERVICES = [
  {
    title: 'Premium Quality',
    description: 'Handcrafted bags made of 100% top-grain materials with luxurious attention to detail.',
    icon: 'Sparkles'
  },
  {
    title: 'Fast Delivery',
    description: 'Free & insured shipping to your doorstep, within 3-5 business days across India.',
    icon: 'Truck'
  },
  {
    title: 'Secure Payment',
    description: 'Multiple layered, encrypted gateways accepting cards, net banking, & unified UPI.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Easy Returns',
    description: 'No questions asked! Return or exchange items easily within a 7-day period.',
    icon: 'RotateCcw'
  },
  {
    title: 'Customer Support',
    description: 'Dedicated 24/7 client relations department for elite personalized assistance.',
    icon: 'Headphones'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r-1',
    productId: 'luxe-1',
    customerName: 'Priya Sharma',
    rating: 5,
    comment: 'Absolutely stunning! The leather is incredibly soft and looks super premium. Fits my office laptop and notepad easily.',
    date: '2026-06-15'
  },
  {
    id: 'r-2',
    productId: 'luxe-1',
    customerName: 'Aishwarya Sen',
    rating: 4,
    comment: 'A highly functional leather handbag. The gold stitching and gold zippers look beautiful. Extremely luxurious buy!',
    date: '2026-06-20'
  },
  {
    id: 'r-3',
    productId: 'luxe-2',
    customerName: 'Deepika K.',
    rating: 5,
    comment: 'Wore it for my friend’s wedding reception. It matched my outfit perfectly and the shimmer looks outstanding under warm lights!',
    date: '2026-06-18'
  },
  {
    id: 'r-4',
    productId: 'luxe-3',
    customerName: 'Neha Patel',
    rating: 5,
    comment: 'Perfect for professional work. I can carry my water bottle, tablet, wallet, and some makeup. Highly recommended tote bag.',
    date: '2026-06-22'
  }
];
