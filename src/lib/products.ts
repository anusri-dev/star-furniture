export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  gallery: string[];
  description: string;
  material: string;
  sizes: string[];
  colours: { name: string; hex: string }[];
  bestSeller?: boolean;
  featured?: boolean;
}

export type ProductCategory =
  | 'Sofas'
  | 'Beds'
  | 'Dining Tables'
  | 'Dining Chairs'
  | 'Coffee Tables'
  | 'Wardrobes'
  | 'Office Furniture'
  | 'TV Units';

export const categories: {
  name: ProductCategory;
  description: string;
  image: string;
  icon: string;
}[] = [
  { name: 'Sofas', description: 'Plush comfort meets sculptural form', image: 'https://images.pexels.com/photos/8135275/pexels-photo-8135275.jpeg?auto=compress&cs=tinysrgb&w=800', icon: 'Sofa' },
  { name: 'Beds', description: 'Restful nights in timeless frames', image: 'https://images.pexels.com/photos/7546276/pexels-photo-7546276.jpeg?auto=compress&cs=tinysrgb&w=800', icon: 'BedDouble' },
  { name: 'Dining Tables', description: 'Gather around solid hardwood', image: 'https://images.pexels.com/photos/24461264/pexels-photo-24461264.jpeg?auto=compress&cs=tinysrgb&w=800', icon: 'Table' },
  { name: 'Dining Chairs', description: 'Ergonomic elegance for every meal', image: 'https://images.pexels.com/photos/29917912/pexels-photo-29917912.jpeg?auto=compress&cs=tinysrgb&w=800', icon: 'Armchair' },
  { name: 'Coffee Tables', description: 'The centrepiece of your living space', image: 'https://images.pexels.com/photos/7607461/pexels-photo-7607461.jpeg?auto=compress&cs=tinysrgb&w=800', icon: 'Coffee' },
  { name: 'Wardrobes', description: 'Organised luxury for your wardrobe', image: 'https://images.pexels.com/photos/30465909/pexels-photo-30465909.jpeg?auto=compress&cs=tinysrgb&w=800', icon: 'DoorOpen' },
  { name: 'Office Furniture', description: 'Productivity in refined surroundings', image: 'https://images.pexels.com/photos/13075330/pexels-photo-13075330.jpeg?auto=compress&cs=tinysrgb&w=800', icon: 'Briefcase' },
  { name: 'TV Units', description: 'Media consoles that anchor the room', image: 'https://images.pexels.com/photos/6020432/pexels-photo-6020432.jpeg?auto=compress&cs=tinysrgb&w=800', icon: 'MonitorPlay' },
];

export const products: Product[] = [
  {
    id: 'arasu-three-seater-sofa',
    name: 'Arasu Three-Seater Sofa',
    category: 'Sofas',
    price: 72500,
    image: 'https://images.pexels.com/photos/8135275/pexels-photo-8135275.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/8135275/pexels-photo-8135275.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/34688219/pexels-photo-34688219.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/6758245/pexels-photo-6758245.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Arasu is our signature three-seater, defined by deep feather-blend cushions and a low, sculptural silhouette. Hand-upholstered in premium cotton-linen, it invites you to sink in and stay a while. A kiln-dried teak frame ensures it holds its shape for decades.',
    material: 'Kiln-dried teak frame, premium cotton-linen, feather-blend cushions',
    sizes: ['Two-Seater (180cm)', 'Three-Seater (215cm)', 'L-Shape (280cm)'],
    colours: [
      { name: 'Oat', hex: '#D2C2A2' },
      { name: 'Taupe', hex: '#8B7B6B' },
      { name: 'Charcoal', hex: '#3A3A3A' },
      { name: 'Forest', hex: '#3D4A3D' },
    ],
    bestSeller: true,
    featured: true,
  },
  {
    id: 'maanila-velvet-sofa',
    name: 'Maanila Velvet Sofa',
    category: 'Sofas',
    price: 89999,
    image: 'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8135496/pexels-photo-8135496.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Maanila brings old-world glamour into a modern frame. Its plush velvet upholstery is hand-tailored with channelled back detailing, while solid brass legs add a quiet shimmer. A statement piece that grounds any room.',
    material: 'Solid beech frame, premium velvet, brass-finished legs',
    sizes: ['Two-Seater (175cm)', 'Three-Seater (210cm)'],
    colours: [
      { name: 'Terracotta', hex: '#B06A4D' },
      { name: 'Emerald', hex: '#2C5F4A' },
      { name: 'Midnight', hex: '#1F2530' },
    ],
    bestSeller: true,
  },
  {
    id: 'selva-lounge-sofa',
    name: 'Selva Lounge Sofa',
    category: 'Sofas',
    price: 115000,
    image: 'https://images.pexels.com/photos/20653874/pexels-photo-20653874.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/20653874/pexels-photo-20653874.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/29012619/pexels-photo-29012619.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Selva is our most generous lounge sofa, with extra-deep seating and removable feather-down backrests. Modular by design, it adapts to any living configuration. Upholstered in a soft-boucle weave that ages beautifully.',
    material: 'Teak frame, boucle weave, feather-down cushions',
    sizes: ['Three-Seater (220cm)', 'Modular L (300cm)', 'Modular U (360cm)'],
    colours: [
      { name: 'Ivory', hex: '#E8E2D5' },
      { name: 'Sand', hex: '#C4B49A' },
      { name: 'Slate', hex: '#5A5F5E' },
    ],
  },
  {
    id: 'thendral-upholstered-bed',
    name: 'Thendral Upholstered Bed',
    category: 'Beds',
    price: 58999,
    image: 'https://images.pexels.com/photos/7546276/pexels-photo-7546276.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/7546276/pexels-photo-7546276.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7535063/pexels-photo-7535063.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/6903157/pexels-photo-6903157.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Thendral bed features a tall, channelled headboard upholstered in soft-touch fabric. Its low-profile base sits on recessed teak legs, giving it a floating, serene presence. Built on a reinforced slatted base for lasting support.',
    material: 'Teak frame, chenille upholstery, reinforced slatted base',
    sizes: ['Queen (160cm)', 'King (180cm)', 'Super King (200cm)'],
    colours: [
      { name: 'Pearl', hex: '#E0DACF' },
      { name: 'Mushroom', hex: '#A89B8A' },
      { name: 'Navy', hex: '#2A3548' },
    ],
    bestSeller: true,
    featured: true,
  },
  {
    id: 'venkat-teak-bed',
    name: 'Venkat Teak Bed Frame',
    category: 'Beds',
    price: 45999,
    image: 'https://images.pexels.com/photos/8135505/pexels-photo-8135505.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/8135505/pexels-photo-8135505.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/11296150/pexels-photo-11296150.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'Clean lines and honest materials define the Venkat teak bed. Crafted from solid teak with a natural matte oil finish, it brings warmth and calm to any bedroom. A slatted headboard adds quiet architectural detail.',
    material: 'Solid teak wood, natural oil finish',
    sizes: ['Double (140cm)', 'Queen (160cm)', 'King (180cm)'],
    colours: [
      { name: 'Natural Teak', hex: '#C4A882' },
      { name: 'Smoked Teak', hex: '#7A5E48' },
    ],
  },
  {
    id: 'dhrona-panel-bed',
    name: 'Dhrona Panel Bed',
    category: 'Beds',
    price: 72500,
    image: 'https://images.pexels.com/photos/4682136/pexels-photo-4682136.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/4682136/pexels-photo-4682136.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7546276/pexels-photo-7546276.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Dhrona is a classic panel bed with a modern sensibility. Its tall headboard is wrapped in premium leather with hand-stitched detailing, while the frame showcases solid walnut construction. A piece designed to be passed down.',
    material: 'Solid walnut, full-grain leather, hand-stitched',
    sizes: ['Queen (160cm)', 'King (180cm)', 'Super King (200cm)'],
    colours: [
      { name: 'Cognac', hex: '#8B5A3C' },
      { name: 'Espresso', hex: '#3D2B1F' },
      { name: 'Black', hex: '#1C1C1C' },
    ],
  },
  {
    id: 'paramparai-dining-table',
    name: 'Paramparai Dining Table',
    category: 'Dining Tables',
    price: 82999,
    image: 'https://images.pexels.com/photos/24461264/pexels-photo-24461264.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/24461264/pexels-photo-24461264.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7195569/pexels-photo-7195569.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3773579/pexels-photo-3773579.png?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Paramparai dining table is crafted from a single slab of solid teak, with visible grain that tells its own story. A hand-rubbed oil finish protects while deepening the natural tone. Seats six comfortably, eight for special occasions.',
    material: 'Solid teak, hand-rubbed oil finish, blackened steel base',
    sizes: ['6-Seater (200cm)', '8-Seater (240cm)', '10-Seater (300cm)'],
    colours: [
      { name: 'Natural', hex: '#C4A882' },
      { name: 'Smoked', hex: '#6B5644' },
      { name: 'Charred', hex: '#2A2017' },
    ],
    bestSeller: true,
    featured: true,
  },
  {
    id: 'makrana-round-dining-table',
    name: 'Makrana Round Dining Table',
    category: 'Dining Tables',
    price: 95000,
    image: 'https://images.pexels.com/photos/7195569/pexels-photo-7195569.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/7195569/pexels-photo-7195569.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7180275/pexels-photo-7180275.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Makrana table pairs a genuine Makrana marble top with a sculpted teak pedestal base. Each piece of marble is unique, with its own veining pattern. The round form encourages conversation and suits smaller dining spaces beautifully.',
    material: 'Makrana marble top, teak pedestal base',
    sizes: ['4-Seater (110cm)', '6-Seater (140cm)'],
    colours: [
      { name: 'White Marble', hex: '#E8E4DD' },
      { name: 'Beige Marble', hex: '#D4C8B8' },
    ],
  },
  {
    id: 'akil-extending-table',
    name: 'Akil Extending Dining Table',
    category: 'Dining Tables',
    price: 89999,
    image: 'https://images.pexels.com/photos/6827327/pexels-photo-6827327.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/6827327/pexels-photo-6827327.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/5998031/pexels-photo-5998031.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Akil extending table adapts to your needs, with a hidden butterfly leaf that extends the surface from 180cm to 240cm. Solid walnut throughout, with a smooth mechanical extension system that operates with one hand.',
    material: 'Solid walnut, brass extension mechanism',
    sizes: ['6-Seater (180cm)', 'Extended 8-Seater (240cm)'],
    colours: [
      { name: 'Natural Walnut', hex: '#6B4A35' },
      { name: 'Dark Walnut', hex: '#3D2B1F' },
    ],
  },
  {
    id: 'soolam-dining-chair',
    name: 'Soolam Dining Chair',
    category: 'Dining Chairs',
    price: 18999,
    image: 'https://images.pexels.com/photos/29917912/pexels-photo-29917912.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/29917912/pexels-photo-29917912.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7180275/pexels-photo-7180275.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Soolam chair is a modern take on the classic Windsor form. A steam-bent backrest and turned spindles provide comfort and airflow, while a contoured seat cradles you through long dinners. Sold individually.',
    material: 'Steam-bent ash, turned spindle backrest, contoured seat',
    sizes: ['Standard (seat height 45cm)', 'Counter (seat height 65cm)'],
    colours: [
      { name: 'Natural Ash', hex: '#D4B896' },
      { name: 'Black Stain', hex: '#2A2017' },
      { name: 'Sage', hex: '#8A9A82' },
    ],
    bestSeller: true,
  },
  {
    id: 'magizh-upholstered-chair',
    name: 'Magizh Upholstered Dining Chair',
    category: 'Dining Chairs',
    price: 24999,
    image: 'https://images.pexels.com/photos/3935326/pexels-photo-3935326.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/3935326/pexels-photo-3935326.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/27952969/pexels-photo-27952969.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Magizh pairs a solid teak frame with a fully upholstered seat and back in soft-touch fabric. A wrap-around skirt gives it a contemporary silhouette, while high-resilience foam ensures comfort through extended gatherings.',
    material: 'Teak frame, upholstery fabric, high-resilience foam',
    sizes: ['Standard (seat height 46cm)'],
    colours: [
      { name: 'Linen', hex: '#D4C8B8' },
      { name: 'Rust', hex: '#B06A4D' },
      { name: 'Olive', hex: '#6B6B4A' },
    ],
  },
  {
    id: 'odu-cantilever-chair',
    name: 'Odu Cantilever Chair',
    category: 'Dining Chairs',
    price: 21999,
    image: 'https://images.pexels.com/photos/27952969/pexels-photo-27952969.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/27952969/pexels-photo-27952969.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/29917912/pexels-photo-29917912.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Odu cantilever chair brings Bauhaus clarity to the dining table. A continuous bentwood frame provides a gentle flex that responds to your movement. The veneered seat and back are shaped for ergonomic support.',
    material: 'Bentwood frame, veneered seat and back',
    sizes: ['Standard (seat height 44cm)'],
    colours: [
      { name: 'Natural', hex: '#C4A882' },
      { name: 'Black', hex: '#2A2017' },
    ],
  },
  {
    id: 'maram-coffee-table',
    name: 'Maram Coffee Table',
    category: 'Coffee Tables',
    price: 32500,
    image: 'https://images.pexels.com/photos/7607461/pexels-photo-7607461.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/7607461/pexels-photo-7607461.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/12277201/pexels-photo-12277201.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Maram coffee table celebrates raw, natural form. Each piece is carved from reclaimed teak root, preserving the original grain and natural edges. A clear glass top lets the sculpture beneath shine through. Every table is one of a kind.',
    material: 'Reclaimed teak root, tempered glass top',
    sizes: ['Round (90cm)', 'Oval (120 × 70cm)'],
    colours: [{ name: 'Natural Teak', hex: '#8B6B4A' }],
    bestSeller: true,
    featured: true,
  },
  {
    id: 'vattam-coffee-table',
    name: 'Vattam Coffee Table',
    category: 'Coffee Tables',
    price: 45999,
    image: 'https://images.pexels.com/photos/36585041/pexels-photo-36585041.png?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/36585041/pexels-photo-36585041.png?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7607461/pexels-photo-7607461.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Vattam table pairs a honed travertine top with a sculptural arch base in blackened steel. The result is a piece that feels both ancient and contemporary. The weight of the stone grounds a room, while the arch creates a sense of air beneath.',
    material: 'Honed travertine, blackened steel base',
    sizes: ['Rectangular (110 × 60cm)', 'Round (80cm)'],
    colours: [
      { name: 'Cream Travertine', hex: '#D4C8B8' },
      { name: 'Walnut Travertine', hex: '#7A5E48' },
    ],
  },
  {
    id: 'eetti-nesting-tables',
    name: 'Eetti Nesting Coffee Tables',
    category: 'Coffee Tables',
    price: 24999,
    image: 'https://images.pexels.com/photos/5490904/pexels-photo-5490904.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/5490904/pexels-photo-5490904.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/12277201/pexels-photo-12277201.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'A set of two nesting tables that work together or apart. Solid teak tops with slender blackened steel legs. Slide the smaller table beneath the larger to save space, or separate them to serve different zones of the room.',
    material: 'Solid teak tops, blackened steel legs',
    sizes: ['Large (90 × 55cm)', 'Small (60 × 40cm)'],
    colours: [
      { name: 'Natural Teak', hex: '#C4A882' },
      { name: 'Smoked Teak', hex: '#7A5E48' },
    ],
  },
  {
    id: 'jyothi-sliding-wardrobe',
    name: 'Jyothi Sliding Wardrobe',
    category: 'Wardrobes',
    price: 89999,
    image: 'https://images.pexels.com/photos/30465909/pexels-photo-30465909.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/30465909/pexels-photo-30465909.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/27562211/pexels-photo-27562211.png?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Jyothi wardrobe features floor-to-ceiling mirrored sliding doors that expand the sense of space in any bedroom. Inside, a fully configurable interior includes hanging rails, adjustable shelving, and soft-close drawers with felt lining.',
    material: 'Teak veneer carcass, mirrored doors, soft-close hardware',
    sizes: ['Single (120cm)', 'Double (200cm)', 'Triple (280cm)'],
    colours: [
      { name: 'Teak', hex: '#C4A882' },
      { name: 'Graphite', hex: '#3A3A3A' },
      { name: 'White', hex: '#E8E4DD' },
    ],
    bestSeller: true,
  },
  {
    id: 'vimanam-wood-wardrobe',
    name: 'Vimanam Solid Wood Wardrobe',
    category: 'Wardrobes',
    price: 105000,
    image: 'https://images.pexels.com/photos/6903207/pexels-photo-6903207.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/6903207/pexels-photo-6903207.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/6527064/pexels-photo-6527064.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Vimanam is a heirloom-grade wardrobe built from solid acacia wood. Its double doors open to reveal a roomy interior with a central chest of drawers, hanging space, and overhead shelving. Hand-finished with natural oils that deepen over time.',
    material: 'Solid acacia wood, natural oil finish, brass handles',
    sizes: ['Double Door (180cm)', 'Triple Door (240cm)'],
    colours: [
      { name: 'Natural Acacia', hex: '#C4A882' },
      { name: 'Smoked Acacia', hex: '#7A5E48' },
    ],
  },
  {
    id: 'thakshana-walk-in-wardrobe',
    name: 'Thakshana Walk-In Wardrobe',
    category: 'Wardrobes',
    price: 125000,
    image: 'https://images.pexels.com/photos/27562211/pexels-photo-27562211.png?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/27562211/pexels-photo-27562211.png?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/30465909/pexels-photo-30465909.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'A fully modular walk-in wardrobe system, configured to your space. Glass-fronted display cabinets, integrated LED lighting, adjustable shelving, and velvet-lined jewellery drawers. Designed and installed by our in-house team.',
    material: 'Laminate and glass, integrated LED, aluminium framing',
    sizes: ['2m Linear', '4m Linear', 'Custom Configuration'],
    colours: [
      { name: 'Champagne', hex: '#D4C4A8' },
      { name: 'Smoke', hex: '#5A5A5A' },
      { name: 'Walnut', hex: '#6B4A35' },
    ],
  },
  {
    id: 'malai-executive-desk',
    name: 'Malai Executive Desk',
    category: 'Office Furniture',
    price: 72500,
    image: 'https://images.pexels.com/photos/13075330/pexels-photo-13075330.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/13075330/pexels-photo-13075330.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3847582/pexels-photo-3847582.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Malai is a commanding executive desk in solid walnut, with a leather-inlaid top and cable management integrated into the frame. Two pedestals offer deep storage with soft-close drawers and a lockable filing cabinet.',
    material: 'Solid walnut, leather inlay, soft-close drawers',
    sizes: ['160cm', '200cm'],
    colours: [
      { name: 'Walnut', hex: '#6B4A35' },
      { name: 'Espresso', hex: '#3D2B1F' },
    ],
    bestSeller: true,
    featured: true,
  },
  {
    id: 'ezhuthu-writing-desk',
    name: 'Ezhuthu Writing Desk',
    category: 'Office Furniture',
    price: 32500,
    image: 'https://images.pexels.com/photos/15062127/pexels-photo-15062127.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/15062127/pexels-photo-15062127.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/36123565/pexels-photo-36123565.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Ezhuthu is a minimalist writing desk with a slender profile and a single hidden drawer. Its teak veneer top sits on a powder-coated steel frame. Perfect for a study nook or a compact home office.',
    material: 'Teak veneer top, powder-coated steel frame',
    sizes: ['120cm', '150cm'],
    colours: [
      { name: 'Teak / Black', hex: '#C4A882' },
      { name: 'Teak / White', hex: '#E8E4DD' },
    ],
  },
  {
    id: 'noolagam-bookcase',
    name: 'Noolagam Bookcase',
    category: 'Office Furniture',
    price: 45999,
    image: 'https://images.pexels.com/photos/6265942/pexels-photo-6265942.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/6265942/pexels-photo-6265942.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/373904/pexels-photo-373904.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Noolagam is a floor-to-ceiling bookcase with a ladder rail in solid brass. Adjustable shelves in teak veneer hold everything from books to objects. The frame is wall-anchored for stability and finished in a matte lacquer.',
    material: 'Teak veneer shelves, blackened steel frame, brass ladder',
    sizes: ['180cm wide', '240cm wide', '300cm wide'],
    colours: [
      { name: 'Teak / Black', hex: '#C4A882' },
      { name: 'Smoked / Black', hex: '#7A5E48' },
    ],
  },
  {
    id: 'vetri-media-console',
    name: 'Vetri Media Console',
    category: 'TV Units',
    price: 42999,
    image: 'https://images.pexels.com/photos/6020432/pexels-photo-6020432.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/6020432/pexels-photo-6020432.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/36871613/pexels-photo-36871613.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Vetri console is a wall-mounted media unit with a solid teak front and push-to-open doors. Cable management is built into the rear, and the cantilevered design keeps the floor clear. Accommodates up to 75-inch displays.',
    material: 'Solid teak, wall-mounted bracket, push-to-open hardware',
    sizes: ['160cm', '200cm'],
    colours: [
      { name: 'Natural Teak', hex: '#C4A882' },
      { name: 'Smoked Teak', hex: '#7A5E48' },
    ],
    bestSeller: true,
  },
  {
    id: 'meymarai-tv-unit',
    name: 'Meymarai TV Unit',
    category: 'TV Units',
    price: 28999,
    image: 'https://images.pexels.com/photos/19866446/pexels-photo-19866446.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/19866446/pexels-photo-19866446.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/37834298/pexels-photo-37834298.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'A clean, floating TV unit in teak veneer with two soft-close drawers and an open media bay. The wall-mounted design creates a sense of lightness. Integrated cable ports keep leads neatly out of sight.',
    material: 'Teak veneer, soft-close drawers, wall-mounted',
    sizes: ['140cm', '180cm'],
    colours: [
      { name: 'Natural Teak', hex: '#C4A882' },
      { name: 'White', hex: '#E8E4DD' },
    ],
  },
  {
    id: 'thoon-tv-cabinet',
    name: 'Thoon TV Cabinet',
    category: 'TV Units',
    price: 36999,
    image: 'https://images.pexels.com/photos/14715846/pexels-photo-14715846.jpeg?auto=compress&cs=tinysrgb&w=900',
    gallery: [
      'https://images.pexels.com/photos/14715846/pexels-photo-14715846.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/9646741/pexels-photo-9646741.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description: 'The Thoon is a freestanding TV cabinet in solid ash with a slatted front detail. Three cupboard compartments and a central open shelf provide ample storage. The slatted doors allow remote-control signals to pass through.',
    material: 'Solid ash, slatted door detail, adjustable shelves',
    sizes: ['160cm', '200cm'],
    colours: [
      { name: 'Natural Ash', hex: '#D4B896' },
      { name: 'Black Ash', hex: '#2A2017' },
    ],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.bestSeller);
}

export function getFeatured(): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelated(product: Product, count = 4): Product[] {
  const sameCategory = products.filter((p) => p.category === product.category && p.id !== product.id);
  const others = products.filter((p) => p.category !== product.category && p.id !== product.id);
  return [...sameCategory, ...others].slice(0, count);
}

export function formatPrice(price: number): string {
  return `\u20B9${price.toLocaleString('en-IN')}`;
}
