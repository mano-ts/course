export type Product = {
  id: string;
  name: string;
  description: string;
  price_cents: number;
  image_url?: string | null;
  category: string;
  in_stock: boolean;
};

export const seedProducts: Product[] = [
  {
    id: "p1",
    name: "Terracotta Pot (Medium)",
    description: "Classic breathable pot for herbs and houseplants.",
    price_cents: 1299,
    category: "Pots",
    in_stock: true
  },
  {
    id: "p2",
    name: "Pruning Shears",
    description: "Sharp, comfortable grip—great for roses and shrubs.",
    price_cents: 1899,
    category: "Tools",
    in_stock: true
  },
  {
    id: "p3",
    name: "Organic Potting Mix (10L)",
    description: "Rich, well-draining mix for healthy roots.",
    price_cents: 1499,
    category: "Soil",
    in_stock: true
  },
  {
    id: "p4",
    name: "Ceramic Planter (Green Glaze)",
    description: "A glossy green statement pot for your favorite plant.",
    price_cents: 3299,
    category: "Pots",
    in_stock: true
  },
  {
    id: "p5",
    name: "Marigold Flowers (Bundle)",
    description: "Bright and cheerful—perfect for borders and pots.",
    price_cents: 899,
    category: "Flowers",
    in_stock: true
  },
  {
    id: "p6",
    name: "Watering Can (2L)",
    description: "Smooth pour spout with a comfortable handle.",
    price_cents: 2199,
    category: "Tools",
    in_stock: true
  }
];

