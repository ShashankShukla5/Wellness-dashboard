// Retail overview metrics
export const retailMetrics = {
  totalProducts: {
    value: 157,
    change: 12.4,
    isPositive: true,
  },
  weeklySales: {
    value: 2847,
    change: 18.7,
    isPositive: true,
  },
  totalRevenue: {
    value: 89420,
    change: 15.2,
    isPositive: true,
  },
  avgMargin: {
    value: 42.8,
    change: 3.1,
    isPositive: true,
  },
};

// Product categories
export const productCategories = [
  { id: "all", label: "All Products", count: 157 },
  { id: "spa", label: "Spa", count: 46 },
  { id: "fitness", label: "Fitness", count: 38 },
  { id: "events", label: "Events", count: 28 },
  { id: "retail", label: "Retail", count: 25 },
  { id: "other", label: "Other", count: 20 },
];

// Detailed products data
export const products = [
  {
    id: "prd_001",
    title: "Nuera Wellness T-Shirt",
    category: "spa",
    description: "Premium cotton blend t-shirt with wellness center branding",
    tags: ["Branded", "Cotton", "Unisex"],
    price: 28.99,
    discountPrice: null,
    costPrice: 12.5,
    sku: "NWT-001-BLK-M",
    barcode: "1234567890123",
    salesStats: {
      thisWeek: 34,
      lastWeek: 28,
      change: 21.4,
    },
    inventory: {
      trackInventory: true,
      allowOverselling: false,
      stock: 145,
      lowStockThreshold: 20,
      reorderPoint: 50,
    },
    revenue: {
      thisMonth: 2890,
      lastMonth: 2320,
      change: 24.6,
    },
    rating: 4.6,
    reviewCount: 89,
    status: "active",
    supplier: "Local Apparel Co.",
    brand: "Nuera Wellness",
    isPopular: true,
    isFavorite: false,
    needsAttention: false,
    variants: [
      {
        id: "v1",
        size: "S",
        color: "Black",
        price: 28.99,
        sku: "NWT-001-BLK-S",
        stock: 25,
      },
      {
        id: "v2",
        size: "M",
        color: "Black",
        price: 28.99,
        sku: "NWT-001-BLK-M",
        stock: 45,
      },
      {
        id: "v3",
        size: "L",
        color: "Black",
        price: 28.99,
        sku: "NWT-001-BLK-L",
        stock: 35,
      },
      {
        id: "v4",
        size: "XL",
        color: "Black",
        price: 28.99,
        sku: "NWT-001-BLK-XL",
        stock: 20,
      },
      {
        id: "v5",
        size: "M",
        color: "White",
        price: 28.99,
        sku: "NWT-001-WHT-M",
        stock: 20,
      },
    ],
  },
  {
    id: "prd_002",
    title: "Hydrating Facial Cream",
    category: "spa",
    description:
      "Luxurious moisturizing cream with hyaluronic acid and vitamins",
    tags: ["Skincare", "Moisturizer", "Anti-Aging"],
    price: 89.99,
    discountPrice: 71.99,
    costPrice: 35.0,
    sku: "HFC-002-50ML",
    barcode: "1234567890124",
    salesStats: {
      thisWeek: 18,
      lastWeek: 22,
      change: -18.2,
    },
    inventory: {
      trackInventory: true,
      allowOverselling: false,
      stock: 67,
      lowStockThreshold: 15,
      reorderPoint: 30,
    },
    revenue: {
      thisMonth: 5760,
      lastMonth: 7040,
      change: -18.2,
    },
    rating: 4.8,
    reviewCount: 156,
    status: "active",
    supplier: "Premium Skincare Ltd.",
    brand: "SpaLux",
    isPopular: true,
    isFavorite: true,
    needsAttention: false,
    variants: [
      { id: "v1", size: "30ml", price: 71.99, sku: "HFC-002-30ML", stock: 25 },
      { id: "v2", size: "50ml", price: 89.99, sku: "HFC-002-50ML", stock: 42 },
    ],
  },
  {
    id: "prd_003",
    title: "Whey Protein Powder - Vanilla",
    category: "fitness",
    description: "Premium whey protein isolate with natural vanilla flavoring",
    tags: ["Protein", "Vanilla", "Post-Workout"],
    price: 45.99,
    discountPrice: null,
    costPrice: 22.0,
    sku: "WPP-003-VAN-2LB",
    barcode: "1234567890125",
    salesStats: {
      thisWeek: 42,
      lastWeek: 38,
      change: 10.5,
    },
    inventory: {
      trackInventory: true,
      allowOverselling: false,
      stock: 89,
      lowStockThreshold: 25,
      reorderPoint: 50,
    },
    revenue: {
      thisMonth: 6440,
      lastMonth: 5830,
      change: 10.5,
    },
    rating: 4.7,
    reviewCount: 203,
    status: "active",
    supplier: "NutriMax Supplements",
    brand: "FitFuel",
    isPopular: true,
    isFavorite: false,
    needsAttention: false,
    variants: [
      {
        id: "v1",
        flavor: "Vanilla",
        size: "2lb",
        price: 45.99,
        sku: "WPP-003-VAN-2LB",
        stock: 45,
      },
      {
        id: "v2",
        flavor: "Chocolate",
        size: "2lb",
        price: 45.99,
        sku: "WPP-003-CHO-2LB",
        stock: 44,
      },
      {
        id: "v3",
        flavor: "Vanilla",
        size: "5lb",
        price: 89.99,
        sku: "WPP-003-VAN-5LB",
        stock: 22,
      },
    ],
  },
  {
    id: "prd_011",
    title: "Aromatherapy Candle Set",
    category: "spa",
    description:
      "Luxury soy candle set with calming lavender and eucalyptus scents",
    tags: ["Aromatherapy", "Soy Candles", "Relaxation"],
    price: 54.99,
    discountPrice: 44.99,
    costPrice: 18.0,
    sku: "ACS-011-LAV-SET",
    barcode: "1234567890133",
    salesStats: {
      thisWeek: 26,
      lastWeek: 22,
      change: 18.2,
    },
    inventory: {
      trackInventory: true,
      allowOverselling: false,
      stock: 73,
      lowStockThreshold: 20,
      reorderPoint: 40,
    },
    revenue: {
      thisMonth: 3420,
      lastMonth: 2890,
      change: 18.3,
    },
    rating: 4.8,
    reviewCount: 142,
    status: "active",
    supplier: "Zen Aromatics Ltd.",
    brand: "ZenScent",
    isPopular: true,
    isFavorite: false,
    needsAttention: false,
    variants: [
      {
        id: "v1",
        scent: "Lavender",
        size: "Set of 3",
        price: 54.99,
        sku: "ACS-011-LAV-SET",
        stock: 35,
      },
      {
        id: "v2",
        scent: "Eucalyptus",
        size: "Set of 3",
        price: 54.99,
        sku: "ACS-011-EUC-SET",
        stock: 38,
      },
    ],
  },
  {
    id: "prd_004",
    title: "Yoga Mat - Premium",
    category: "fitness",
    description: "Non-slip yoga mat with alignment guides and carrying strap",
    tags: ["Yoga", "Non-Slip", "Premium"],
    price: 79.99,
    discountPrice: null,
    costPrice: 32.0,
    sku: "YMP-004-PUR-6MM",
    barcode: "1234567890126",
    salesStats: {
      thisWeek: 15,
      lastWeek: 12,
      change: 25.0,
    },
    inventory: {
      trackInventory: true,
      allowOverselling: false,
      stock: 34,
      lowStockThreshold: 10,
      reorderPoint: 25,
    },
    revenue: {
      thisMonth: 2400,
      lastMonth: 1920,
      change: 25.0,
    },
    rating: 4.5,
    reviewCount: 87,
    status: "active",
    supplier: "Zen Equipment Co.",
    brand: "ZenFlow",
    isPopular: false,
    isFavorite: false,
    needsAttention: false,
    variants: [
      {
        id: "v1",
        color: "Purple",
        thickness: "6mm",
        price: 79.99,
        sku: "YMP-004-PUR-6MM",
        stock: 15,
      },
      {
        id: "v2",
        color: "Blue",
        thickness: "6mm",
        price: 79.99,
        sku: "YMP-004-BLU-6MM",
        stock: 19,
      },
    ],
  },
  {
    id: "prd_005",
    title: "Resistance Band Set",
    category: "equipment",
    description: "Complete resistance band set with multiple resistance levels",
    tags: ["Resistance", "Home Workout", "Portable"],
    price: 34.99,
    discountPrice: 27.99,
    costPrice: 14.5,
    sku: "RBS-005-SET",
    barcode: "1234567890127",
    salesStats: {
      thisWeek: 28,
      lastWeek: 31,
      change: -9.7,
    },
    inventory: {
      trackInventory: true,
      allowOverselling: false,
      stock: 78,
      lowStockThreshold: 20,
      reorderPoint: 40,
    },
    revenue: {
      thisMonth: 2240,
      lastMonth: 2480,
      change: -9.7,
    },
    rating: 4.4,
    reviewCount: 134,
    status: "active",
    supplier: "Fitness Gear Pro",
    brand: "FlexFit",
    isPopular: false,
    isFavorite: false,
    needsAttention: false,
  },
  {
    id: "prd_006",
    title: "Essential Oil Blend - Relaxation",
    category: "skincare",
    description: "Calming essential oil blend with lavender and chamomile",
    tags: ["Essential Oils", "Relaxation", "Aromatherapy"],
    price: 24.99,
    discountPrice: null,
    costPrice: 8.5,
    sku: "EOB-006-REL-10ML",
    barcode: "1234567890128",
    salesStats: {
      thisWeek: 22,
      lastWeek: 19,
      change: 15.8,
    },
    inventory: {
      trackInventory: true,
      allowOverselling: false,
      stock: 156,
      lowStockThreshold: 30,
      reorderPoint: 60,
    },
    revenue: {
      thisMonth: 1750,
      lastMonth: 1500,
      change: 16.7,
    },
    rating: 4.9,
    reviewCount: 98,
    status: "active",
    supplier: "Pure Essence Co.",
    brand: "AromaZen",
    isPopular: true,
    isFavorite: true,
    needsAttention: false,
  },
  {
    id: "prd_007",
    title: "Water Bottle - Insulated",
    category: "retail",
    description:
      "Stainless steel insulated water bottle with wellness center logo",
    tags: ["Branded", "Insulated", "Stainless Steel"],
    price: 32.99,
    discountPrice: null,
    costPrice: 15.0,
    sku: "WBI-007-BLK-24OZ",
    barcode: "1234567890129",
    salesStats: {
      thisWeek: 25,
      lastWeek: 23,
      change: 8.7,
    },
    inventory: {
      trackInventory: true,
      allowOverselling: false,
      stock: 92,
      lowStockThreshold: 15,
      reorderPoint: 35,
    },
    revenue: {
      thisMonth: 2310,
      lastMonth: 2145,
      change: 7.7,
    },
    rating: 4.6,
    reviewCount: 76,
    status: "active",
    supplier: "Hydro Gear Inc.",
    brand: "Nuera Wellness",
    isPopular: false,
    isFavorite: false,
    needsAttention: false,
    variants: [
      {
        id: "v1",
        color: "Black",
        size: "24oz",
        price: 32.99,
        sku: "WBI-007-BLK-24OZ",
        stock: 45,
      },
      {
        id: "v2",
        color: "White",
        size: "24oz",
        price: 32.99,
        sku: "WBI-007-WHT-24OZ",
        stock: 47,
      },
    ],
  },
  {
    id: "prd_008",
    title: "Workout Leggings - High Waist",
    category: "apparel",
    description: "High-performance leggings with moisture-wicking fabric",
    tags: ["Leggings", "High-Waist", "Moisture-Wicking"],
    price: 68.99,
    discountPrice: null,
    costPrice: 28.0,
    sku: "WLH-008-BLK-M",
    barcode: "1234567890130",
    salesStats: {
      thisWeek: 19,
      lastWeek: 16,
      change: 18.8,
    },
    inventory: {
      trackInventory: true,
      allowOverselling: false,
      stock: 67,
      lowStockThreshold: 15,
      reorderPoint: 30,
    },
    revenue: {
      thisMonth: 4140,
      lastMonth: 3450,
      change: 20.0,
    },
    rating: 4.7,
    reviewCount: 112,
    status: "active",
    supplier: "ActiveWear Pro",
    brand: "FlexFit",
    isPopular: true,
    isFavorite: false,
    needsAttention: false,
    variants: [
      {
        id: "v1",
        size: "XS",
        color: "Black",
        price: 68.99,
        sku: "WLH-008-BLK-XS",
        stock: 12,
      },
      {
        id: "v2",
        size: "S",
        color: "Black",
        price: 68.99,
        sku: "WLH-008-BLK-S",
        stock: 18,
      },
      {
        id: "v3",
        size: "M",
        color: "Black",
        price: 68.99,
        sku: "WLH-008-BLK-M",
        stock: 22,
      },
      {
        id: "v4",
        size: "L",
        color: "Black",
        price: 68.99,
        sku: "WLH-008-BLK-L",
        stock: 15,
      },
    ],
  },
  {
    id: "prd_009",
    title: "Pre-Workout Energy Drink",
    category: "supplements",
    description:
      "Natural pre-workout energy drink with caffeine and B-vitamins",
    tags: ["Pre-Workout", "Energy", "Natural"],
    price: 3.99,
    discountPrice: null,
    costPrice: 1.2,
    sku: "PWE-009-BER-16OZ",
    barcode: "1234567890131",
    salesStats: {
      thisWeek: 156,
      lastWeek: 142,
      change: 9.9,
    },
    inventory: {
      trackInventory: true,
      allowOverselling: false,
      stock: 234,
      lowStockThreshold: 50,
      reorderPoint: 100,
    },
    revenue: {
      thisMonth: 1870,
      lastMonth: 1700,
      change: 10.0,
    },
    rating: 4.3,
    reviewCount: 89,
    status: "active",
    supplier: "Energy Plus Co.",
    brand: "PowerBoost",
    isPopular: true,
    isFavorite: false,
    needsAttention: false,
  },
  {
    id: "prd_010",
    title: "Foam Roller - High Density",
    category: "equipment",
    description: "High-density foam roller for muscle recovery and massage",
    tags: ["Recovery", "Massage", "High-Density"],
    price: 42.99,
    discountPrice: null,
    costPrice: 18.5,
    sku: "FRH-010-BLU-18IN",
    barcode: "1234567890132",
    salesStats: {
      thisWeek: 8,
      lastWeek: 12,
      change: -33.3,
    },
    inventory: {
      trackInventory: true,
      allowOverselling: false,
      stock: 23,
      lowStockThreshold: 10,
      reorderPoint: 25,
    },
    revenue: {
      thisMonth: 1290,
      lastMonth: 1935,
      change: -33.3,
    },
    rating: 4.5,
    reviewCount: 67,
    status: "active",
    supplier: "Recovery Tools Inc.",
    brand: "RecoverPro",
    isPopular: false,
    isFavorite: false,
    needsAttention: true,
  },
];

// Quick stats for dashboard
export const quickStats = {
  popularProducts: products.filter((p) => p.isPopular).length,
  needingAttention: products.filter((p) => p.needsAttention).length,
  averageRating: (
    products.reduce((sum, p) => sum + p.rating, 0) / products.length
  ).toFixed(1),
  totalInventoryValue: products.reduce(
    (sum, p) => sum + p.price * p.inventory.stock,
    0
  ),
  lowStockItems: products.filter(
    (p) => p.inventory.stock <= p.inventory.lowStockThreshold
  ).length,
};

// Product status configuration
export const productStatusConfig = {
  active: {
    label: "Active",
    color: "bg-green-100 text-green-800 border-green-200",
    dot: "bg-green-500",
  },
  inactive: {
    label: "Inactive",
    color: "bg-gray-100 text-gray-800 border-gray-200",
    dot: "bg-gray-500",
  },
  draft: {
    label: "Draft",
    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
    dot: "bg-yellow-500",
  },
  discontinued: {
    label: "Discontinued",
    color: "bg-red-100 text-red-800 border-red-200",
    dot: "bg-red-500",
  },
};

// Utility functions
export const getProductsByCategory = (categoryId: string) => {
  if (categoryId === "all") return products;
  return products.filter((product) => product.category === categoryId);
};

export const searchProducts = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(
    (product) =>
      product.title.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery) ||
      product.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery)) ||
      product.brand.toLowerCase().includes(lowercaseQuery) ||
      product.sku.toLowerCase().includes(lowercaseQuery)
  );
};

export const getProductsNeedingAttention = () => {
  return products.filter((product) => product.needsAttention);
};

export const getFavoriteProducts = () => {
  return products.filter((product) => product.isFavorite);
};

export const getLowStockProducts = () => {
  return products.filter(
    (product) => product.inventory.stock <= product.inventory.lowStockThreshold
  );
};
