// POS Products and Services with Enhanced Barcode Support
export const posProducts = [
  // F&B - Smoothies
  {
    id: "fnb_001",
    name: "Green Power Smoothie",
    category: "smoothies",
    price: 8.99,
    barcode: "123456789020",
    barcodes: [
      {
        id: "bc_fnb001_1",
        value: "123456789020",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 234,
      },
    ],

    sku: "GPS-001-16OZ",
    stock: 0, // Made to order
    description: "Spinach, kale, apple, banana, ginger",
    image: "https://github.com/polymet-ai.png",
    prepTime: 3, // minutes
    isPopular: true,
  },
  {
    id: "fnb_002",
    name: "Berry Blast Smoothie",
    category: "smoothies",
    price: 9.49,
    barcode: "123456789021",
    barcodes: [
      {
        id: "bc_fnb002_1",
        value: "123456789021",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 189,
      },
    ],

    sku: "BBS-002-16OZ",
    stock: 0,
    description: "Mixed berries, banana, yogurt, honey",
    image: "https://github.com/polymet-ai.png",
    prepTime: 3,
    isPopular: true,
  },
  {
    id: "fnb_003",
    name: "Tropical Paradise Smoothie",
    category: "smoothies",
    price: 9.99,
    barcode: "123456789022",
    barcodes: [
      {
        id: "bc_fnb003_1",
        value: "123456789022",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 156,
      },
    ],

    sku: "TPS-003-16OZ",
    stock: 0,
    description: "Mango, pineapple, coconut, lime",
    image: "https://github.com/polymet-ai.png",
    prepTime: 3,
  },

  // F&B - Protein Shakes
  {
    id: "fnb_004",
    name: "Chocolate Protein Shake",
    category: "protein-shakes",
    price: 7.99,
    barcode: "123456789023",
    barcodes: [
      {
        id: "bc_fnb004_1",
        value: "123456789023",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 298,
      },
    ],

    sku: "CPS-004-16OZ",
    stock: 0,
    description: "Whey protein, chocolate, banana, almond milk",
    image: "https://github.com/polymet-ai.png",
    prepTime: 2,
    isPopular: true,
  },
  {
    id: "fnb_005",
    name: "Vanilla Recovery Shake",
    category: "protein-shakes",
    price: 7.99,
    barcode: "123456789024",
    barcodes: [
      {
        id: "bc_fnb005_1",
        value: "123456789024",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 267,
      },
    ],

    sku: "VRS-005-16OZ",
    stock: 0,
    description: "Vanilla protein, oats, berries, coconut water",
    image: "https://github.com/polymet-ai.png",
    prepTime: 2,
    isPopular: true,
  },
  {
    id: "fnb_006",
    name: "Peanut Butter Power Shake",
    category: "protein-shakes",
    price: 8.49,
    barcode: "123456789025",
    barcodes: [
      {
        id: "bc_fnb006_1",
        value: "123456789025",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 178,
      },
    ],

    sku: "PBPS-006-16OZ",
    stock: 0,
    description: "Peanut butter, protein, banana, oat milk",
    image: "https://github.com/polymet-ai.png",
    prepTime: 2,
  },

  // F&B - Coffee & Hot Beverages
  {
    id: "fnb_007",
    name: "Espresso",
    category: "coffee",
    price: 2.99,
    barcode: "123456789026",
    barcodes: [
      {
        id: "bc_fnb007_1",
        value: "123456789026",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 445,
      },
    ],

    sku: "ESP-007-2OZ",
    stock: 0,
    description: "Double shot espresso",
    image: "https://github.com/polymet-ai.png",
    prepTime: 1,
    isPopular: true,
  },
  {
    id: "fnb_008",
    name: "Americano",
    category: "coffee",
    price: 3.49,
    barcode: "123456789027",
    barcodes: [
      {
        id: "bc_fnb008_1",
        value: "123456789027",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 356,
      },
    ],

    sku: "AME-008-12OZ",
    stock: 0,
    description: "Espresso with hot water",
    image: "https://github.com/polymet-ai.png",
    prepTime: 2,
    isPopular: true,
  },
  {
    id: "fnb_009",
    name: "Cappuccino",
    category: "coffee",
    price: 4.49,
    barcode: "123456789028",
    barcodes: [
      {
        id: "bc_fnb009_1",
        value: "123456789028",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 289,
      },
    ],

    sku: "CAP-009-8OZ",
    stock: 0,
    description: "Espresso with steamed milk and foam",
    image: "https://github.com/polymet-ai.png",
    prepTime: 3,
    isPopular: true,
  },
  {
    id: "fnb_010",
    name: "Latte",
    category: "coffee",
    price: 4.99,
    barcode: "123456789029",
    barcodes: [
      {
        id: "bc_fnb010_1",
        value: "123456789029",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 378,
      },
    ],

    sku: "LAT-010-12OZ",
    stock: 0,
    description: "Espresso with steamed milk",
    image: "https://github.com/polymet-ai.png",
    prepTime: 3,
    isPopular: true,
  },
  {
    id: "fnb_011",
    name: "Matcha Latte",
    category: "coffee",
    price: 5.49,
    barcode: "123456789030",
    barcodes: [
      {
        id: "bc_fnb011_1",
        value: "123456789030",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 234,
      },
    ],

    sku: "MAT-011-12OZ",
    stock: 0,
    description: "Premium matcha with steamed milk",
    image: "https://github.com/polymet-ai.png",
    prepTime: 3,
  },

  // F&B - Cold Beverages
  {
    id: "fnb_012",
    name: "Cold Brew Coffee",
    category: "cold-beverages",
    price: 4.49,
    barcode: "123456789031",
    barcodes: [
      {
        id: "bc_fnb012_1",
        value: "123456789031",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 267,
      },
    ],

    sku: "CBR-012-16OZ",
    stock: 0,
    description: "Smooth cold brew coffee",
    image: "https://github.com/polymet-ai.png",
    prepTime: 1,
    isPopular: true,
  },
  {
    id: "fnb_013",
    name: "Iced Tea - Green",
    category: "cold-beverages",
    price: 3.49,
    barcode: "123456789032",
    barcodes: [
      {
        id: "bc_fnb013_1",
        value: "123456789032",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 198,
      },
    ],

    sku: "IGT-013-16OZ",
    stock: 0,
    description: "Refreshing green tea with lemon",
    image: "https://github.com/polymet-ai.png",
    prepTime: 1,
  },
  {
    id: "fnb_014",
    name: "Coconut Water",
    category: "cold-beverages",
    price: 3.99,
    barcode: "123456789033",
    barcodes: [
      {
        id: "bc_fnb014_1",
        value: "123456789033",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 145,
      },
    ],

    sku: "COW-014-16OZ",
    stock: 24,
    description: "Pure coconut water",
    image: "https://github.com/polymet-ai.png",
    prepTime: 0,
  },

  // F&B - Healthy Snacks
  {
    id: "fnb_015",
    name: "Acai Bowl",
    category: "healthy-snacks",
    price: 12.99,
    barcode: "123456789034",
    barcodes: [
      {
        id: "bc_fnb015_1",
        value: "123456789034",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 167,
      },
    ],

    sku: "ACB-015-BOWL",
    stock: 0,
    description: "Acai with granola, berries, and honey",
    image: "https://github.com/polymet-ai.png",
    prepTime: 5,
    isPopular: true,
  },
  {
    id: "fnb_016",
    name: "Energy Balls (3 pack)",
    category: "healthy-snacks",
    price: 6.99,
    barcode: "123456789035",
    barcodes: [
      {
        id: "bc_fnb016_1",
        value: "123456789035",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 123,
      },
    ],

    sku: "ENB-016-3PK",
    stock: 18,
    description: "Dates, nuts, coconut energy balls",
    image: "https://github.com/polymet-ai.png",
    prepTime: 0,
  },
  {
    id: "fnb_017",
    name: "Greek Yogurt Parfait",
    category: "healthy-snacks",
    price: 7.99,
    barcode: "123456789036",
    barcodes: [
      {
        id: "bc_fnb017_1",
        value: "123456789036",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 89,
      },
    ],

    sku: "GYP-017-CUP",
    stock: 0,
    description: "Greek yogurt with berries and granola",
    image: "https://github.com/polymet-ai.png",
    prepTime: 2,
  },

  // Original Products (Supplements & Equipment)
  {
    id: "prod_001",
    name: "Protein Powder - Vanilla",
    category: "supplements",
    price: 45.99,
    barcode: "123456789012",
    barcodes: [
      {
        id: "bc_p001_1",
        value: "123456789012",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 89,
      },
      {
        id: "bc_p001_2",
        value: "1234567890125",
        format: "ean-13",
        isPrimary: false,
        isValid: true,
        source: "imported",
        scanCount: 34,
      },
    ],

    sku: "WPP-003-VAN-2LB",
    stock: 24,
    image: "https://github.com/polymet-ai.png",
  },
  {
    id: "prod_002",
    name: "Yoga Mat - Premium",
    category: "equipment",
    price: 89.99,
    barcode: "123456789013",
    barcodes: [
      {
        id: "bc_p002_1",
        value: "123456789013",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "scanned",
        scanCount: 45,
      },
    ],

    sku: "YMP-004-PUR-6MM",
    stock: 12,
    image: "https://github.com/polymet-ai.png",
  },
  {
    id: "prod_003",
    name: "Energy Drink",
    category: "beverages",
    price: 4.99,
    barcode: "123456789014",
    barcodes: [
      {
        id: "bc_p003_1",
        value: "123456789014",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 156,
      },
      {
        id: "bc_p003_2",
        value: "2234567890124",
        format: "ean-13",
        isPrimary: false,
        isValid: true,
        source: "imported",
        scanCount: 67,
      },
    ],

    sku: "PWE-009-BER-16OZ",
    stock: 48,
    image: "https://github.com/polymet-ai.png",
  },
  {
    id: "prod_004",
    name: "Gym Towel",
    category: "accessories",
    price: 19.99,
    barcode: "123456789015",
    barcodes: [
      {
        id: "bc_p004_1",
        value: "123456789015",
        format: "upc-a",
        isPrimary: true,
        isValid: true,
        source: "manual",
        scanCount: 23,
      },
    ],

    sku: "GT-NW-001-WHT",
    stock: 36,
    image: "https://github.com/polymet-ai.png",
  },
];

// Barcode lookup utility function
export const findProductByBarcode = (barcodeValue: string) => {
  return posProducts.find((product) => {
    // Check primary barcode for backward compatibility
    if (product.barcode === barcodeValue) return true;

    // Check all barcodes if available
    if (product.barcodes) {
      return product.barcodes.some((barcode) => barcode.value === barcodeValue);
    }

    return false;
  });
};

// SKU lookup utility function
export const findProductBySKU = (skuValue: string) => {
  return posProducts.find((product) => product.sku === skuValue);
};

// Hardware integration status
export const barcodeHardwareStatus = {
  connected: true,
  deviceName: "Zebra DS2208",
  connectionType: "USB",
  lastScan: "2025-01-15T14:30:00Z",
  totalScansToday: 234,
  supportedFormats: [
    "UPC-A",
    "UPC-E",
    "EAN-13",
    "EAN-8",
    "Code 128",
    "Code 39",
  ],
};

export const posServices = [
  {
    id: "serv_001",
    name: "Personal Training Session",
    category: "fitness",
    price: 85.0,
    duration: 60,
    practitioner: "John Smith",
  },
  {
    id: "serv_002",
    name: "Deep Tissue Massage",
    category: "spa",
    price: 120.0,
    duration: 75,
    practitioner: "Lisa Rodriguez",
  },
  {
    id: "serv_003",
    name: "Yoga Class",
    category: "fitness",
    price: 25.0,
    duration: 90,
    practitioner: "Emma Wilson",
  },
  {
    id: "serv_004",
    name: "Nutrition Consultation",
    category: "wellness",
    price: 75.0,
    duration: 45,
    practitioner: "Dr. Amanda Foster",
  },
];

// Add-on services for extending existing services
export const posAddOns = [
  {
    id: "addon_001",
    name: "Extended Time - 15 min",
    category: "time-extension",
    price: 15.0,
    duration: 15,
    description: "Add 15 minutes to any service",
    applicableServices: ["serv_001", "serv_002", "serv_004"], // PT, Massage, Consultation
  },
  {
    id: "addon_002",
    name: "Extended Time - 30 min",
    category: "time-extension",
    price: 25.0,
    duration: 30,
    description: "Add 30 minutes to any service",
    applicableServices: ["serv_001", "serv_002", "serv_003", "serv_004"],
  },
  {
    id: "addon_003",
    name: "Hot Stone Add-on",
    category: "spa-enhancement",
    price: 35.0,
    description: "Add hot stone therapy to massage",
    applicableServices: ["serv_002"], // Only for massages
  },
  {
    id: "addon_004",
    name: "Aromatherapy Add-on",
    category: "spa-enhancement",
    price: 20.0,
    description: "Add aromatherapy to spa services",
    applicableServices: ["serv_002"],
  },
  {
    id: "addon_005",
    name: "Nutritional Supplement",
    category: "wellness-enhancement",
    price: 12.0,
    description: "Post-workout supplement recommendation",
    applicableServices: ["serv_001", "serv_003"], // PT and Yoga
  },
  {
    id: "addon_006",
    name: "Equipment Rental",
    category: "equipment",
    price: 8.0,
    description: "Rent specialized equipment for session",
    applicableServices: ["serv_001", "serv_003"],
  },
];

export const posMemberships = [
  {
    id: "mem_001",
    name: "Monthly Premium",
    category: "membership",
    price: 149.99,
    duration: "1 month",
    benefits: [
      "Unlimited access",
      "Guest passes",
      "Personal training discount",
    ],
  },
  {
    id: "mem_002",
    name: "Annual Premium",
    category: "membership",
    price: 1499.99,
    duration: "12 months",
    benefits: [
      "Unlimited access",
      "Guest passes",
      "Personal training discount",
      "Spa discount",
    ],
  },
  {
    id: "mem_003",
    name: "Day Pass",
    category: "membership",
    price: 29.99,
    duration: "1 day",
    benefits: ["Full facility access"],
  },
];

// POS Members for quick selection
export const posMembers = [
  {
    id: "mem_001",
    firstName: "Richard",
    lastName: "Harris",
    email: "richard.harris@email.com",
    phone: "(555) 123-4567",
    avatar: "https://github.com/yusufhilmi.png",
    membershipType: "Premium",
    creditBalance: 45.5,
    totalVisits: 127,
    lastVisit: "2025-01-14",
  },
  {
    id: "mem_002",
    firstName: "Sarah",
    lastName: "Mitchell",
    email: "sarah.mitchell@email.com",
    phone: "(555) 234-5678",
    avatar: "https://github.com/kdrnp.png",
    membershipType: "Basic",
    creditBalance: 0,
    totalVisits: 89,
    lastVisit: "2025-01-13",
  },
  {
    id: "mem_003",
    firstName: "Michael",
    lastName: "Chen",
    email: "michael.chen@email.com",
    phone: "(555) 345-6789",
    avatar: "https://github.com/yahyabedirhan.png",
    membershipType: "Premium",
    creditBalance: 120.0,
    totalVisits: 203,
    lastVisit: "2025-01-15",
  },
  {
    id: "mem_004",
    firstName: "Jennifer",
    lastName: "Adams",
    email: "jennifer.adams@email.com",
    phone: "(555) 456-7890",
    avatar: "https://github.com/denizbuyuktas.png",
    membershipType: "Premium",
    creditBalance: 25.75,
    totalVisits: 156,
    lastVisit: "2025-01-14",
  },
];

// Payment methods
export const paymentMethods = [
  {
    id: "card",
    name: "Card",
    icon: "CreditCardIcon",
    description: "Credit/Debit Card",
  },
  {
    id: "cash",
    name: "Cash",
    icon: "BanknoteIcon",
    description: "Cash Payment",
  },
  {
    id: "split",
    name: "Split",
    icon: "SplitIcon",
    description: "Split Payment",
  },
  {
    id: "account",
    name: "On Account",
    icon: "UserIcon",
    description: "Member Credit",
  },
];

// Predefined discounts
export const predefinedDiscounts = [
  {
    id: "member_10",
    name: "Member 10%",
    type: "percentage",
    value: 10,
    description: "Standard member discount",
  },
  {
    id: "student_15",
    name: "Student 15%",
    type: "percentage",
    value: 15,
    description: "Student discount",
  },
  {
    id: "senior_20",
    name: "Senior 20%",
    type: "percentage",
    value: 20,
    description: "Senior citizen discount",
  },
  {
    id: "staff_25",
    name: "Staff 25%",
    type: "percentage",
    value: 25,
    description: "Staff discount",
  },
];

// Daily revenue tracking
export const dailyRevenue = {
  target: 2350,
  current: 1847,
  percentage: 78.5,
  transactions: 23,
  averageTransaction: 80.3,
};

// Cart item interface for TypeScript
export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
  type: "product" | "service" | "membership" | "addon" | "custom";
  practitioner?: string;
  duration?: number;
  description?: string;
  applicableServices?: string[];
  sku?: string;
  barcode?: string;
  scannedBarcode?: {
    value: string;
    format: string;
    timestamp: string;
  };
}

// Transaction interface
export interface Transaction {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentMethod: string;
  memberId?: string;
  timestamp: Date;
  status: "completed" | "pending" | "refunded";
}
