// ──────────────────────────────────────────────
// PRODUCT DATA — Replace with real API calls
// Backend REST endpoint: GET /api/products
// ──────────────────────────────────────────────

export const CATEGORIES = {
  ART: "art",
  WEARS: "wears",
};

export const artProducts = [
  {
    id: "art-001",
    category: CATEGORIES.ART,
    title: "Echoes of the Savanna",
    artist: "Kwame Otieno",
    price: 185.0,
    originalPrice: 220.0,
    description:
      "A sweeping charcoal and ink composition capturing the raw silence of an African dusk. Large-format, hand-drawn on 300gsm cotton paper.",
    dimensions: "60cm × 80cm",
    medium: "Charcoal & Ink on Cotton Paper",
    edition: "Original",
    inStock: true,
    featured: true,
    tags: ["charcoal", "landscape", "africa", "original"],
    image: "https://placehold.co/600x750/0a0a0f/c9a84c?text=Echoes+of+the+Savanna",
    images: [
      "https://placehold.co/600x750/0a0a0f/c9a84c?text=Echoes+of+the+Savanna",
      "https://placehold.co/600x750/111120/c9a84c?text=Detail+View",
      "https://placehold.co/600x750/0d0d1a/c9a84c?text=Framed+View",
    ],
  },
  {
    id: "art-002",
    category: CATEGORIES.ART,
    title: "Ancestral Faces",
    artist: "Amara Diallo",
    price: 240.0,
    originalPrice: null,
    description:
      "A powerful portrait series blending traditional mask motifs with contemporary figure drawing. Each face tells the story of a continent's spirit.",
    dimensions: "50cm × 70cm",
    medium: "Mixed Media — Acrylic & Ink",
    edition: "Limited Print — 3/50",
    inStock: true,
    featured: true,
    tags: ["portrait", "masks", "acrylic", "mixed media"],
    image: "https://placehold.co/600x750/0d0d1a/d4af37?text=Ancestral+Faces",
    images: [
      "https://placehold.co/600x750/0d0d1a/d4af37?text=Ancestral+Faces",
      "https://placehold.co/600x750/0a0a0f/d4af37?text=Close+Up",
    ],
  },
  {
    id: "art-003",
    category: CATEGORIES.ART,
    title: "Urban Griot",
    artist: "Tunde Fashola",
    price: 130.0,
    originalPrice: null,
    description:
      "Street life and oral tradition collide in this bold graphic composition. Ink on heavyweight paper, a celebration of the modern African storyteller.",
    dimensions: "42cm × 59cm (A2)",
    medium: "Pen & Ink",
    edition: "Original",
    inStock: true,
    featured: false,
    tags: ["ink", "urban", "graphic", "storytelling"],
    image: "https://placehold.co/600x750/111120/b8952a?text=Urban+Griot",
    images: ["https://placehold.co/600x750/111120/b8952a?text=Urban+Griot"],
  },
  {
    id: "art-004",
    category: CATEGORIES.ART,
    title: "Red Clay Memory",
    artist: "Fatou Sow",
    price: 310.0,
    originalPrice: 350.0,
    description:
      "Earth pigments and raw linen carry the weight of collective memory. A tactile, deeply personal work that feels as ancient as it is now.",
    dimensions: "70cm × 90cm",
    medium: "Earth Pigments on Raw Linen",
    edition: "Original",
    inStock: false,
    featured: true,
    tags: ["earth pigment", "linen", "abstract", "texture"],
    image: "https://placehold.co/600x750/0a0a0f/c9a84c?text=Red+Clay+Memory",
    images: ["https://placehold.co/600x750/0a0a0f/c9a84c?text=Red+Clay+Memory"],
  },
  {
    id: "art-005",
    category: CATEGORIES.ART,
    title: "The Women of Benin",
    artist: "Chisom Eze",
    price: 175.0,
    originalPrice: null,
    description:
      "Inspired by the bronze plaques of the Benin Kingdom, this graphite study is monumental in scale of feeling if not dimension.",
    dimensions: "30cm × 42cm",
    medium: "Graphite on Acid-free Paper",
    edition: "Original",
    inStock: true,
    featured: false,
    tags: ["graphite", "benin", "historical", "portrait"],
    image: "https://placehold.co/600x750/111120/c9a84c?text=Women+of+Benin",
    images: ["https://placehold.co/600x750/111120/c9a84c?text=Women+of+Benin"],
  },
  {
    id: "art-006",
    category: CATEGORIES.ART,
    title: "Harmattan Abstract",
    artist: "Kofi Mensah",
    price: 200.0,
    originalPrice: null,
    description:
      "Capturing the dusty haze and feverish energy of the harmattan season through abstract expressionism. A large, commanding work.",
    dimensions: "80cm × 100cm",
    medium: "Acrylic on Canvas",
    edition: "Original",
    inStock: true,
    featured: false,
    tags: ["abstract", "acrylic", "canvas", "season"],
    image: "https://placehold.co/600x750/0d0d1a/d4af37?text=Harmattan+Abstract",
    images: ["https://placehold.co/600x750/0d0d1a/d4af37?text=Harmattan+Abstract"],
  },
];

export const wearProducts = [
  {
    id: "wear-001",
    category: CATEGORIES.WEARS,
    title: "Kente Royale Dashiki",
    artist: "House of Joy Collective",
    price: 95.0,
    originalPrice: 120.0,
    description:
      "A hand-woven Kente-inspired dashiki in deep gold and black. Loose-fit, breathable, and made for both ceremony and everyday elegance.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    material: "100% Cotton",
    inStock: true,
    featured: true,
    tags: ["kente", "dashiki", "unisex", "ceremony"],
    image: "https://placehold.co/600x750/0a0a0f/c9a84c?text=Kente+Royale+Dashiki",
    images: ["https://placehold.co/600x750/0a0a0f/c9a84c?text=Kente+Royale+Dashiki"],
  },
  {
    id: "wear-002",
    category: CATEGORIES.WEARS,
    title: "Ankara Wrap Dress",
    artist: "House of Joy Collective",
    price: 110.0,
    originalPrice: null,
    description:
      "Bold Ankara print in a flowing wrap silhouette. Adjustable tie waist, midi length. Every fabric is unique — yours will be one of a kind.",
    sizes: ["XS", "S", "M", "L", "XL"],
    material: "Ankara Cotton",
    inStock: true,
    featured: true,
    tags: ["ankara", "dress", "women", "print"],
    image: "https://placehold.co/600x750/0d0d1a/d4af37?text=Ankara+Wrap+Dress",
    images: ["https://placehold.co/600x750/0d0d1a/d4af37?text=Ankara+Wrap+Dress"],
  },
  {
    id: "wear-003",
    category: CATEGORIES.WEARS,
    title: "Adire Indigo Agbada",
    artist: "House of Joy Collective",
    price: 160.0,
    originalPrice: null,
    description:
      "Traditional tie-and-dye indigo Adire fabric shaped into a three-piece Agbada set. Regal, flowing, and deeply rooted in Yoruba heritage.",
    sizes: ["M", "L", "XL", "XXL"],
    material: "Hand-dyed Adire Cotton",
    inStock: true,
    featured: false,
    tags: ["adire", "agbada", "men", "yoruba"],
    image: "https://placehold.co/600x750/111120/c9a84c?text=Adire+Indigo+Agbada",
    images: ["https://placehold.co/600x750/111120/c9a84c?text=Adire+Indigo+Agbada"],
  },
  {
    id: "wear-004",
    category: CATEGORIES.WEARS,
    title: "Mudcloth Bomber Jacket",
    artist: "House of Joy Collective",
    price: 145.0,
    originalPrice: 180.0,
    description:
      "West African Bogolan (mudcloth) panels sewn into a contemporary bomber silhouette. Where heritage meets street style.",
    sizes: ["S", "M", "L", "XL"],
    material: "Bogolan / Mudcloth",
    inStock: true,
    featured: false,
    tags: ["mudcloth", "bogolan", "bomber", "streetwear"],
    image: "https://placehold.co/600x750/0a0a0f/d4af37?text=Mudcloth+Bomber",
    images: ["https://placehold.co/600x750/0a0a0f/d4af37?text=Mudcloth+Bomber"],
  },
];

export const allProducts = [...artProducts, ...wearProducts];

export const getProductById = (id) => allProducts.find((p) => p.id === id);
export const getFeaturedProducts = () => allProducts.filter((p) => p.featured);
export const getProductsByCategory = (category) =>
  allProducts.filter((p) => p.category === category);
