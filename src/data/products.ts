export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  rating: number;
  reviewsCount: number;
  images: string[];
  description: string;
  details: string[];
  inStock: boolean;
  colors: { name: string; hex: string }[];
  isFeatured: boolean;
  isNew?: boolean;
  isTrending?: boolean;
  discount?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  size: "large" | "medium" | "small"; // For bento grid layout styling
}

export const CATEGORIES: Category[] = [
  {
    id: "cat-1",
    name: "Acoustics & Sound",
    slug: "acoustics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
    description: "Immersive studio-grade audio gear designed for absolute clarity.",
    size: "large",
  },
  {
    id: "cat-2",
    name: "Workspace Desk Setup",
    slug: "desk-setup",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=800&auto=format&fit=crop",
    description: "Minimalist keyboards, ergonomic stands, and organizational hubs.",
    size: "medium",
  },
  {
    id: "cat-3",
    name: "Wearables & Timepieces",
    slug: "wearables",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
    description: "Titanium watches and tech-integrated apparel.",
    size: "medium",
  },
  {
    id: "cat-4",
    name: "Lighting & Ambience",
    slug: "lighting",
    image: "https://images.unsplash.com/photo-1507646227500-4d389b0012be?q=80&w=800&auto=format&fit=crop",
    description: "Smart lightbars and glowing accents to redefine your space.",
    size: "large",
  },
];

const BASE_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "AeroPulse ANC Headphones",
    price: 349,
    originalPrice: 399,
    category: "acoustics",
    rating: 4.8,
    reviewsCount: 124,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Experience absolute audio isolation with custom-engineered 40mm dynamic drivers, hybrid Active Noise Cancellation, and high-fidelity spatial audio tracking.",
    details: [
      "Hybrid Active Noise Cancellation up to 40dB",
      "Custom 40mm dynamic sound drivers",
      "Up to 45 hours of battery life with ANC off",
      "Sleek anodized aluminum earcups",
      "Ultra-soft memory foam cushion lining"
    ],
    inStock: true,
    colors: [
      { name: "Silver Obsidian", hex: "#e4e4e7" },
      { name: "Matte Black", hex: "#18181b" },
      { name: "Midnight Indigo", hex: "#312e81" }
    ],
    isFeatured: true,
    isNew: true,
    discount: 12,
  },
  {
    id: "prod-2",
    name: "Vortex Mechanical Keyboard",
    price: 189,
    category: "desk-setup",
    rating: 4.9,
    reviewsCount: 88,
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A solid CNC-milled aluminum 75% mechanical keyboard featuring hot-swappable tactile switches, pre-lubed stabilizers, and customizable RGB ambient backlighting.",
    details: [
      "Gasket mounted structure for muted clacks",
      "Hot-swappable Kailh Cream Tactile Switches",
      "Double-shot PBT cherry profile keycaps",
      "Full CNC-machined aerospace aluminum casing",
      "Coiled aviator Type-C cable included"
    ],
    inStock: true,
    colors: [
      { name: "Graphite Charcoal", hex: "#27272a" },
      { name: "Chalk White", hex: "#fafafa" }
    ],
    isFeatured: true,
    isTrending: true,
  },
  {
    id: "prod-3",
    name: "Chronos Titanium Watch",
    price: 599,
    originalPrice: 699,
    category: "wearables",
    rating: 4.7,
    reviewsCount: 42,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A precision-engineered mechanical timepiece forged in Grade 5 Titanium, powered by a Japanese automatic movement with a 42-hour power reserve.",
    details: [
      "Case and band crafted in Grade 5 Titanium",
      "Miyota 9015 automatic movement",
      "Anti-reflective sapphire crystal face",
      "Water resistant up to 10 ATM (100 meters)",
      "Super-LumiNova hands and dial markings"
    ],
    inStock: true,
    colors: [
      { name: "Titanium Silver", hex: "#a1a1aa" },
      { name: "Stealth DLC Dark", hex: "#09090b" }
    ],
    isFeatured: true,
    discount: 14,
  },
  {
    id: "prod-4",
    name: "Lumina Smart Lightbar",
    price: 129,
    category: "lighting",
    rating: 4.6,
    reviewsCount: 201,
    images: [
      "https://images.unsplash.com/photo-1507646227500-4d389b0012be?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Redefine your workspace atmosphere with monitor-mounted or freestanding lightbars featuring sound-sync reactive RGB, temperature adjustable white glow, and wireless controller.",
    details: [
      "Sound-reactive mic for visual equalizer mode",
      "Asymmetric optical design prevents screen glare",
      "16 million colors + 2700K-6500K tuning",
      "Magnetic desktop controller pod",
      "Fully compatible with HomeKit, Alexa, and Google Assistant"
    ],
    inStock: true,
    colors: [
      { name: "Anodized Black", hex: "#09090b" }
    ],
    isFeatured: false,
    isTrending: true,
  },
  {
    id: "prod-5",
    name: "Apex Aluminium Laptop Stand",
    price: 79,
    originalPrice: 95,
    category: "desk-setup",
    rating: 4.8,
    reviewsCount: 154,
    images: [
      "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A sleek, heavy-duty aluminium alloy stand that raises your laptop screen to eye level while optimizing cooling airflow with its minimalist open-back construct.",
    details: [
      "Premium bead-blasted aluminum finish",
      "Ergonomic 15-degree fixed viewing angle",
      "Silicone protective padding prevents scratches",
      "Integrated cable management slot",
      "Supports laptops up to 17 inches"
    ],
    inStock: true,
    colors: [
      { name: "Silver Metal", hex: "#d4d4d8" },
      { name: "Space Grey", hex: "#52525b" }
    ],
    isFeatured: false,
    discount: 16,
  },
  {
    id: "prod-6",
    name: "Spectre Carbon Fiber Wallet",
    price: 65,
    category: "wearables",
    rating: 4.5,
    reviewsCount: 310,
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop"
    ],
    description: "An ultra-thin, RFID-blocking minimalist wallet made from aerospace-grade 3K carbon fiber plates bound by elastic tension straps.",
    details: [
      "Holds 1 to 12 cards without stretching out",
      "Integrated spring steel cash clip",
      "RFID-blocking wireless theft protection",
      "Weight: only 1.6 ounces",
      "Aerospace-grade 3K matte carbon fiber weave"
    ],
    inStock: true,
    colors: [
      { name: "Carbon Weave", hex: "#27272a" },
      { name: "Forged Amber", hex: "#b45309" }
    ],
    isFeatured: false,
    isTrending: false,
  },
  {
    id: "prod-7",
    name: "Alpha Pods Pro Studio",
    price: 199,
    category: "acoustics",
    rating: 4.9,
    reviewsCount: 450,
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Wireless earbuds with a custom high-excursion driver and high dynamic range amplifier, yielding exceptionally detailed and balanced audio.",
    details: [
      "Adaptive EQ automatically tunes music to your ears",
      "IPX4 sweat and water resistance",
      "Up to 6 hours listening time per charge (30 hrs with case)",
      "Smart capacitive touch sensor stem controls",
      "QI wireless charging compatible case"
    ],
    inStock: true,
    colors: [
      { name: "Pearl White", hex: "#f8fafc" },
      { name: "Obsidian Black", hex: "#0f172a" }
    ],
    isFeatured: true,
    isNew: true,
  },
  {
    id: "prod-8",
    name: "Helix MagSafe Charging Base",
    price: 89,
    originalPrice: 110,
    category: "desk-setup",
    rating: 4.4,
    reviewsCount: 65,
    images: [
      "https://images.unsplash.com/photo-1622445262465-2481c4574875?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A weighted, solid steel multi-device wireless charger providing up to 15W high-speed charging for MagSafe iPhones, Apple Watches, and AirPods simultaneously.",
    details: [
      "Solid zinc alloy weighted anti-slip base",
      "15W wireless MagSafe fast charging",
      "Adjustable viewing angle mount",
      "Status LED indicator lights",
      "Includes 30W USB-C PD power adapter"
    ],
    inStock: false,
    colors: [
      { name: "Midnight Matte", hex: "#1c1917" },
      { name: "Satin Silver", hex: "#e2e8f0" }
    ],
    isFeatured: false,
    discount: 19,
  },
  {
    id: "prod-9",
    name: "Alpha SoundBar Studio",
    price: 299,
    originalPrice: 349,
    category: "acoustics",
    rating: 4.7,
    reviewsCount: 74,
    images: [
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608248597481-496100c80836?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A premium TV and desktop soundbar featuring spatial surround acoustics, custom balanced woofers, and high-quality Bluetooth 5.2 connectivity.",
    details: [
      "3D Spatial Surround Sound Engine",
      "Integrated dual bass reflex ports",
      "Optic and Type-C input support",
      "Anodized aluminum grille finish",
      "Compact footprint for desk integration"
    ],
    inStock: true,
    colors: [
      { name: "Space Grey", hex: "#4b5563" },
      { name: "Graphite Black", hex: "#111827" }
    ],
    isFeatured: true,
    discount: 14,
  },
  {
    id: "prod-10",
    name: "Zenith Ergonomic Task Chair",
    price: 649,
    category: "desk-setup",
    rating: 4.9,
    reviewsCount: 39,
    images: [
      "https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1688538741334-08a65cc312df?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Re-engineered from the ground up for ultimate spine support. The Zenith features self-adjusting lumbar adaptation, full-mesh breathability, and carbon fiber reinforcement.",
    details: [
      "Self-adaptive dynamic lumbar support bracket",
      "Highly breathable mesh fabric backrest",
      "4D multidirectional adjustable armrests",
      "Carbon-fiber reinforced polymer structural base",
      "Smooth silent polyurethane floor casters"
    ],
    inStock: true,
    colors: [
      { name: "Carbon Black", hex: "#18181b" },
      { name: "Alabaster White", hex: "#f4f4f5" }
    ],
    isFeatured: true,
    isTrending: true,
  },
  {
    id: "prod-11",
    name: "Nomad Horween Leather Desk Mat",
    price: 69,
    originalPrice: 79,
    category: "desk-setup",
    rating: 4.8,
    reviewsCount: 112,
    images: [
      "https://images.unsplash.com/photo-1632292224971-0d45778bd364?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Handcrafted from legendary Horween Leather Co. hides. Developing a rich patina over time, this desk protector features natural micro-felt non-slip backings.",
    details: [
      "Authentic Horween vegetable-tanned leather",
      "Natural wool felt cushioning bottom layer",
      "Water-resistant wax finish coating",
      "Size: 30cm x 60cm setup profile",
      "Hand-stitched perimeter detailing"
    ],
    inStock: true,
    colors: [
      { name: "Rust Brown", hex: "#78350f" },
      { name: "Tan Tan", hex: "#b45309" },
      { name: "Slate Grey", hex: "#3f3f46" }
    ],
    isFeatured: false,
    isNew: true,
    discount: 12,
  },
  {
    id: "prod-12",
    name: "Nebula Walnut Ambient Projector",
    price: 149,
    category: "lighting",
    rating: 4.7,
    reviewsCount: 95,
    images: [
      "https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Transform your ceiling with celestial star clusters. Milled from a solid block of American Walnut, this smart projector blends organic materials with smart laser projection.",
    details: [
      "Solid American Walnut sustainably-sourced base",
      "High-precision multi-coated glass optical lens",
      "Sound-sensitive ambient pulse animation modes",
      "Companion app control for colors and speeds",
      "Safe low-power eye-friendly laser emitter"
    ],
    inStock: true,
    colors: [
      { name: "Walnut Dark", hex: "#451a03" },
      { name: "Maple Light", hex: "#fef3c7" }
    ],
    isFeatured: true,
    isTrending: true,
  },
  {
    id: "prod-13",
    name: "Alpha Titanium Smart Ring",
    price: 299,
    category: "wearables",
    rating: 4.6,
    reviewsCount: 57,
    images: [
      "https://images.unsplash.com/photo-1613141411244-0e4ac259d217?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Discreet biometrics tracker forged in pure titanium. Monitors sleep stages, skin temperature fluctuations, heart rate variability, and step activity without screen distraction.",
    details: [
      "Ultra-light Grade 5 Titanium casing",
      "Scratch-resistant DLC (Diamond-Like Carbon) shield",
      "Up to 7 days battery life on one charge",
      "Water resistant up to 50 meters depth",
      "Fully compatible with Apple Health & Google Fit"
    ],
    inStock: true,
    colors: [
      { name: "Raw Titanium", hex: "#94a3b8" },
      { name: "Polished Gold", hex: "#ca8a04" },
      { name: "Stealth Matte", hex: "#1e293b" }
    ],
    isFeatured: false,
    isNew: true,
  },
  {
    id: "prod-14",
    name: "AeroStream Walnut Desk Fan",
    price: 99,
    originalPrice: 120,
    category: "desk-setup",
    rating: 4.5,
    reviewsCount: 82,
    images: [
      "https://images.unsplash.com/photo-1618944847023-38aa001235f0?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A super-silent USB desk fan combining modern aerodynamics with natural materials. Features a brushless motor, wooden framing, and continuous speed dial.",
    details: [
      "Custom double-blade propeller system",
      "Silent brushless DC motor under 28dB",
      "Sustainably-milled wooden aesthetic stand",
      "Smooth stepless speed adjustment control",
      "USB-C powered with low voltage operation"
    ],
    inStock: true,
    colors: [
      { name: "Walnut Brown", hex: "#451a03" },
      { name: "Ash Blonde", hex: "#e2e8f0" }
    ],
    isFeatured: false,
    discount: 17,
  },
  {
    id: "prod-15",
    name: "Onyx Carbon Mechanical Mouse",
    price: 119,
    category: "desk-setup",
    rating: 4.8,
    reviewsCount: 143,
    images: [
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1625600243103-1dc6824c6c8a?q=80&w=800&auto=format&fit=crop"
    ],
    description: "An ultra-light wireless mouse with a carbon-fiber outer skeleton. Boasts a high-precision 26K DPI optical sensor and magnetic scroll encoder.",
    details: [
      "Real carbon-fiber weight-reduction shell",
      "High-speed 2.4GHz + Bluetooth dual connection",
      "High-precision 26,000 DPI Optical Sensor",
      "Huano blue-shell pink-dot mechanical clicks",
      "Weighs only 48 grams for fluid glide"
    ],
    inStock: true,
    colors: [
      { name: "Carbon Black", hex: "#0f172a" },
      { name: "Chalk Matte", hex: "#cbd5e1" }
    ],
    isFeatured: true,
    isTrending: true,
  },
  {
    id: "prod-16",
    name: "Horizon Smart Audio Glasses",
    price: 389,
    category: "wearables",
    rating: 4.6,
    reviewsCount: 68,
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Premium polarized sunglasses combined with open-ear directional audio speaker arrays. Stream audio and access assistants while keeping ears completely unblocked.",
    details: [
      "Zeiss polarized anti-scratch UV lenses",
      "Open-ear micro directional sound drivers",
      "Integrated dual beamforming voice microphones",
      "Sleek lightweight acetate hand-polished frames",
      "Up to 5.5 hours audio stream per charge"
    ],
    inStock: true,
    colors: [
      { name: "Gloss Black", hex: "#020617" },
      { name: "Tortoise Amber", hex: "#b45309" }
    ],
    isFeatured: false,
    isNew: false,
  }
];

const generateExtraProducts = (): Product[] => {
  const extras: Product[] = [];
  const adjectives = [
    "Apex", "Zenith", "Vortex", "Aero", "Lumina", "Spectre", "Helix", "Chronos", 
    "Eclipse", "Horizon", "Nova", "Stellar", "Quantum", "Nexus", "Element", "Prism",
    "Carbon", "Vector", "Vertex", "Pulse", "Sonic", "Hydro", "Phantom", "Giga",
    "Sigma", "Delta", "Alpha", "Prime", "Ultra", "Max", "Mini", "Pro", "Air", "Flow"
  ];
  const nouns = [
    "Headset", "Keyboard", "Keycap Set", "Desk Pad", "Laptop Stand", "Monitor Mount", 
    "Desk Fan", "Smart Ring", "Smart Glasses", "Speaker Bar", "Charger Base", "Desk Shelf", 
    "Cable Organizer", "Wrist Rest", "Ambient Lightbar", "Travel Case", "Audio Hub",
    "Mechanical Mouse", "Ergonomic Chair", "Desk Light", "Sound Muffler", "Device Tray"
  ];
  const categories = ["acoustics", "desk-setup", "wearables", "lighting"];
  
  // Unsplash images for high-quality variations
  const imagesByCategory: Record<string, string[]> = {
    acoustics: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=800&auto=format&fit=crop"
    ],
    "desk-setup": [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1632292224971-0d45778bd364?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800&auto=format&fit=crop"
    ],
    wearables: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1613141411244-0e4ac259d217?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800&auto=format&fit=crop"
    ],
    lighting: [
      "https://images.unsplash.com/photo-1507646227500-4d389b0012be?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?q=80&w=800&auto=format&fit=crop"
    ]
  };

  // Generate products prod-17 to prod-116 (100 products total generated)
  for (let i = 17; i <= 116; i++) {
    const adj = adjectives[i % adjectives.length];
    const noun = nouns[i % nouns.length];
    const category = categories[i % categories.length];
    const name = `${adj} ${noun} Series`;
    const price = Math.floor(29 + (i * 11) % 550);
    const originalPrice = i % 4 === 0 ? Math.floor(price * 1.25) : undefined;
    const rating = Number((4.2 + (i % 8) * 0.1).toFixed(1));
    const reviewsCount = Math.floor(5 + (i * 17) % 350);
    
    const catImages = imagesByCategory[category];
    const productImages = [
      catImages[i % catImages.length],
      catImages[(i + 2) % catImages.length]
    ];

    const description = `Unmatched performance meets minimal design. The ${name} is engineered using premium workspace architecture parameters, giving your setup a complete futuristic upgrade.`;
    const details = [
      `Sustainably sourced premium material casing`,
      `High-precision engineering fit and finish`,
      `Designed with an ergonomic geometric layout`,
      `Seamless integration with the ALPHA ecosystems`,
      `Includes 2-year ALPHA factory warranty coverage`
    ];

    extras.push({
      id: `prod-${i}`,
      name,
      price,
      originalPrice,
      category,
      rating,
      reviewsCount,
      images: productImages,
      description,
      details,
      inStock: i % 11 !== 0,
      colors: [
        { name: "Stealth Graphite", hex: "#1f2937" },
        { name: "Pure Silver", hex: "#e5e7eb" }
      ],
      isFeatured: i % 12 === 0,
      isNew: i % 9 === 0,
      isTrending: i % 7 === 0,
      discount: originalPrice ? Math.floor(((originalPrice - price) / originalPrice) * 100) : undefined
    });
  }
  return extras;
};

export const PRODUCTS: Product[] = [...BASE_PRODUCTS, ...generateExtraProducts()];
