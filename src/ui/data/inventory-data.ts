// Inventory metrics and overview data
export const inventoryMetrics = {
  totalValue: {
    value: 3521.47,
    change: 8.2,
    isPositive: true,
  },
  activeAlerts: {
    value: 3,
    change: -25.0,
    isPositive: true,
  },
  avgWaste: {
    value: 2.4,
    change: -0.8,
    isPositive: true,
  },
  totalItems: {
    value: 247,
    change: 12.5,
    isPositive: true,
  },
};

// Inventory categories
export const inventoryCategories = [
  {
    id: "all",
    label: "All Items",
    count: 247,
    color: "bg-slate-100 text-slate-700",
  },
  {
    id: "spa-consumables",
    label: "Spa Consumables",
    count: 89,
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: "fitness-equipment",
    label: "Fitness Equipment",
    count: 67,
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: "maintenance",
    label: "Maintenance",
    count: 45,
    color: "bg-orange-100 text-orange-700",
  },
  {
    id: "cleaning",
    label: "Cleaning Supplies",
    count: 32,
    color: "bg-green-100 text-green-700",
  },
  {
    id: "office",
    label: "Office Supplies",
    count: 14,
    color: "bg-gray-100 text-gray-700",
  },
];

// Alert types and status configuration
export const alertStatusConfig = {
  critical: {
    label: "Critical",
    color: "bg-red-50 text-red-700 border-red-200",
    dot: "bg-red-500",
  },
  warning: {
    label: "Warning",
    color: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
  info: {
    label: "Info",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    dot: "bg-blue-500",
  },
};

// Stock level configuration
export const stockLevelConfig = {
  critical: {
    label: "Critical",
    color: "text-red-600 bg-red-50",
    threshold: 10,
  },
  low: {
    label: "Low",
    color: "text-amber-600 bg-amber-50",
    threshold: 25,
  },
  good: {
    label: "Good",
    color: "text-green-600 bg-green-50",
    threshold: 50,
  },
  excellent: {
    label: "Excellent",
    color: "text-blue-600 bg-blue-50",
    threshold: 100,
  },
};

// Sample inventory items
export const inventoryItems = [
  {
    id: "inv_001",
    name: "Disinfectant Spray - Multi-Surface",
    category: "maintenance",
    categoryLabel: "Maintenance",
    location: "Maintenance Storage",
    stockLevel: "critical",
    currentStock: 2,
    minStock: 10,
    maxStock: 50,
    unit: "bottles",
    costPerUnit: 15.46,
    totalValue: 30.92,
    supplier: "CleanPro Solutions",
    lastRestocked: "2024-01-15",
    usageRules: [
      {
        id: "rule_001_1",
        service: "deep-clean",
        location: "scan-to-assign",
        locationAssignment: "scan-to-assign",
        usage: 0.2,
        frequency: "daily",
        allowMobileScanning: true,
      },
    ],

    dailyUsage: 3.2,
    monthlyUsage: 96,
    monthlyCost: 30.92,
    wastePercentage: 5.2,
    alertType: "critical",
    alertMessage: "Stock critically low - reorder immediately",
    needsAttention: true,
    barcode: "123456789012",
    expiryDate: "2024-12-31",
  },
  {
    id: "inv_002",
    name: "Massage Oil - Relaxation Blend",
    category: "spa-consumables",
    categoryLabel: "Spa Consumables",
    location: "Spa Storage Room",
    stockLevel: "good",
    currentStock: 15,
    minStock: 5,
    maxStock: 30,
    unit: "bottles",
    costPerUnit: 14.8,
    totalValue: 222.0,
    supplier: "Aromatherapy Essentials",
    lastRestocked: "2024-01-20",
    usageRules: [
      {
        id: "rule_002_1",
        service: "deep-tissue-massage",
        location: "spa-room-1",
        locationAssignment: "specific",
        usage: 0.5,
        frequency: "per session",
      },
      {
        id: "rule_002_2",
        service: "relaxation-massage",
        location: "any-room",
        locationAssignment: "any-room",
        usage: 0.3,
        frequency: "per session",
      },
    ],

    dailyUsage: 1.8,
    monthlyUsage: 54,
    monthlyCost: 222.0,
    wastePercentage: 2.1,
    alertType: null,
    alertMessage: null,
    needsAttention: false,
    barcode: "234567890123",
    expiryDate: "2025-06-30",
  },
  {
    id: "inv_003",
    name: "Resistance Bands Set",
    category: "fitness-equipment",
    categoryLabel: "Fitness Equipment",
    location: "Fitness Equipment Storage",
    stockLevel: "low",
    currentStock: 8,
    minStock: 15,
    maxStock: 40,
    unit: "sets",
    costPerUnit: 24.99,
    totalValue: 199.92,
    supplier: "FitPro Equipment",
    lastRestocked: "2024-01-10",
    usageRules: [
      {
        id: "rule_003_1",
        service: "strength-training",
        location: "any-room",
        locationAssignment: "any-room",
        usage: 1,
        frequency: "per session",
      },
    ],

    dailyUsage: 3.5,
    monthlyUsage: 105,
    monthlyCost: 199.92,
    wastePercentage: 1.2,
    alertType: "warning",
    alertMessage: "Stock running low - consider reordering",
    needsAttention: true,
    barcode: "345678901234",
    expiryDate: null,
  },
  {
    id: "inv_004",
    name: "Towels - Premium Cotton",
    category: "spa-consumables",
    categoryLabel: "Spa Consumables",
    location: "Laundry Room",
    stockLevel: "excellent",
    currentStock: 120,
    minStock: 30,
    maxStock: 150,
    unit: "pieces",
    costPerUnit: 12.5,
    totalValue: 1500.0,
    supplier: "Luxury Linens Co",
    lastRestocked: "2024-01-25",
    usageRules: [
      {
        id: "rule_004_1",
        service: "all-services",
        location: "any-room",
        locationAssignment: "any-room",
        usage: 2,
        frequency: "per client",
      },
    ],

    dailyUsage: 45,
    monthlyUsage: 1350,
    monthlyCost: 562.5,
    wastePercentage: 0.8,
    alertType: null,
    alertMessage: null,
    needsAttention: false,
    barcode: "456789012345",
    expiryDate: null,
  },
  {
    id: "inv_005",
    name: "Yoga Mats - Eco-Friendly",
    category: "fitness-equipment",
    categoryLabel: "Fitness Equipment",
    location: "Yoga Studio Storage",
    stockLevel: "good",
    currentStock: 35,
    minStock: 20,
    maxStock: 60,
    unit: "mats",
    costPerUnit: 28.99,
    totalValue: 1014.65,
    supplier: "EcoFit Solutions",
    lastRestocked: "2024-01-18",
    usageRules: [
      {
        id: "rule_005_1",
        service: "yoga-classes",
        location: "yoga-studio",
        locationAssignment: "specific",
        usage: 1,
        frequency: "per participant",
      },
    ],

    dailyUsage: 25,
    monthlyUsage: 750,
    monthlyCost: 362.38,
    wastePercentage: 0.5,
    alertType: null,
    alertMessage: null,
    needsAttention: false,
    barcode: "567890123456",
    expiryDate: null,
  },
  {
    id: "inv_006",
    name: "Hand Sanitizer - 70% Alcohol",
    category: "cleaning",
    categoryLabel: "Cleaning Supplies",
    location: "Reception Desk",
    stockLevel: "good",
    currentStock: 24,
    minStock: 10,
    maxStock: 50,
    unit: "bottles",
    costPerUnit: 8.99,
    totalValue: 215.76,
    supplier: "HygienePro",
    lastRestocked: "2024-01-22",
    usageRules: [
      {
        id: "rule_006_1",
        service: "general-use",
        location: "scan-to-assign",
        locationAssignment: "scan-to-assign",
        usage: 0.1,
        frequency: "per visitor",
        allowMobileScanning: true,
      },
    ],

    dailyUsage: 2.8,
    monthlyUsage: 84,
    monthlyCost: 25.17,
    wastePercentage: 1.5,
    alertType: null,
    alertMessage: null,
    needsAttention: false,
    barcode: "678901234567",
    expiryDate: "2025-01-31",
  },
];

// Quick stats for dashboard
export const inventoryQuickStats = {
  criticalItems: inventoryItems.filter((item) => item.stockLevel === "critical")
    .length,
  lowStockItems: inventoryItems.filter((item) => item.stockLevel === "low")
    .length,
  totalAlerts: inventoryItems.filter((item) => item.needsAttention).length,
  averageWaste: 2.4,
  monthlySpend: inventoryItems.reduce((sum, item) => sum + item.monthlyCost, 0),
  topCategory: "Spa Consumables",
};

// Usage analytics data
export const usageAnalytics = {
  dailyTrends: [
    { date: "2024-01-20", usage: 145.2, cost: 89.5 },
    { date: "2024-01-21", usage: 152.8, cost: 94.2 },
    { date: "2024-01-22", usage: 138.5, cost: 85.3 },
    { date: "2024-01-23", usage: 167.3, cost: 103.4 },
    { date: "2024-01-24", usage: 159.7, cost: 98.7 },
    { date: "2024-01-25", usage: 144.9, cost: 89.8 },
    { date: "2024-01-26", usage: 171.2, cost: 105.9 },
  ],

  categoryBreakdown: [
    { category: "Spa Consumables", percentage: 45.2, value: 1589.47 },
    { category: "Fitness Equipment", percentage: 28.7, value: 1010.18 },
    { category: "Maintenance", percentage: 15.3, value: 538.79 },
    { category: "Cleaning Supplies", percentage: 8.1, value: 285.23 },
    { category: "Office Supplies", percentage: 2.7, value: 97.8 },
  ],
};

// Helper functions
export const getItemsByCategory = (categoryId: string) => {
  if (categoryId === "all") return inventoryItems;
  return inventoryItems.filter((item) => item.category === categoryId);
};

export const searchItems = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return inventoryItems.filter(
    (item) =>
      item.name.toLowerCase().includes(lowercaseQuery) ||
      item.categoryLabel.toLowerCase().includes(lowercaseQuery) ||
      item.location.toLowerCase().includes(lowercaseQuery) ||
      item.supplier.toLowerCase().includes(lowercaseQuery)
  );
};

export const getCriticalItems = () => {
  return inventoryItems.filter((item) => item.stockLevel === "critical");
};

export const getLowStockItems = () => {
  return inventoryItems.filter(
    (item) => item.stockLevel === "low" || item.stockLevel === "critical"
  );
};

export const getItemsNeedingAttention = () => {
  return inventoryItems.filter((item) => item.needsAttention);
};

export const calculateStockLevel = (
  current: number,
  min: number,
  max: number
) => {
  const percentage = (current / max) * 100;
  if (percentage <= 20) return "critical";
  if (percentage <= 40) return "low";
  if (percentage <= 80) return "good";
  return "excellent";
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
