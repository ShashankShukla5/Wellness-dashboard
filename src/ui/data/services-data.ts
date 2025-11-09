// Services overview metrics
export const servicesMetrics = {
  totalServices: {
    value: 47,
    change: 8.2,
    isPositive: true,
  },
  weeklyBookings: {
    value: 1247,
    change: 15.3,
    isPositive: true,
  },
  totalRevenue: {
    value: 156780,
    change: 12.8,
    isPositive: true,
  },
  avgUtilization: {
    value: 78.5,
    change: 5.2,
    isPositive: true,
  },
};

// Service categories
export const serviceCategories = [
  { id: "all", label: "All Services", count: 47 },
  { id: "spa", label: "Spa", count: 18 },
  { id: "fitness", label: "Fitness", count: 15 },
  { id: "events", label: "Events", count: 8 },
  { id: "other", label: "Other", count: 6 },
];

// Detailed services data
export const services = [
  {
    id: "srv_001",
    title: "Deep Tissue Massage",
    category: "spa",
    description: "Therapeutic massage targeting muscle tension and knots",
    tags: ["Relaxation", "Therapeutic"],
    price: 120,
    discountPrice: null,
    duration: 60,
    practitioner: "Lisa Rodriguez",
    kind: "appointment",
    cancellationPolicy: {
      hoursBeforeService: 24,
      chargePercentage: 50,
      description: "50% charge if cancelled within 24 hours",
    },
    bookingStats: {
      thisWeek: 23,
      lastWeek: 18,
      change: 27.8,
    },
    utilization: 85.2,
    revenue: {
      thisMonth: 8640,
      lastMonth: 7200,
      change: 20.0,
    },
    rating: 4.8,
    reviewCount: 156,
    status: "active",
    capacity: 1,
    roomRequired: "Treatment Room",
    equipment: ["Massage Table", "Essential Oils"],
    isPopular: true,
    isFavorite: false,
    needsAttention: false,
    variants: [
      { id: "v1", duration: 60, price: 120, label: "60 minutes" },
      { id: "v2", duration: 90, price: 165, label: "90 minutes" },
    ],

    availableAddOns: [
      {
        id: "hot_stones",
        name: "Hot Stone Enhancement",
        duration: 20,
        price: 35,
      },
      {
        id: "aromatherapy",
        name: "Aromatherapy Enhancement",
        duration: 10,
        price: 25,
      },
      { id: "cupping", name: "Cupping Therapy", duration: 20, price: 45 },
    ],
  },
  {
    id: "srv_002",
    title: "Hot Stone Therapy",
    category: "spa",
    description: "Relaxing massage using heated volcanic stones",
    tags: ["Relaxation", "Luxury"],
    price: 180,
    discountPrice: 144,
    duration: 90,
    practitioner: "Emma Wilson",
    kind: "appointment",
    cancellationPolicy: {
      hoursBeforeService: 48,
      chargePercentage: 75,
      description: "75% charge if cancelled within 48 hours",
    },
    bookingStats: {
      thisWeek: 8,
      lastWeek: 12,
      change: -33.3,
    },
    utilization: 42.1,
    revenue: {
      thisMonth: 2880,
      lastMonth: 4320,
      change: -33.3,
    },
    rating: 4.6,
    reviewCount: 89,
    status: "active",
    capacity: 1,
    roomRequired: "Treatment Room",
    equipment: ["Massage Table", "Hot Stones", "Heating Unit"],
    isPopular: false,
    isFavorite: false,
    needsAttention: true,
    variants: [
      { id: "v1", duration: 90, price: 144, label: "90 minutes (Special)" },
      { id: "v2", duration: 120, price: 220, label: "120 minutes" },
    ],

    availableAddOns: [
      {
        id: "aromatherapy",
        name: "Aromatherapy Enhancement",
        duration: 10,
        price: 25,
      },
      { id: "reflexology", name: "Foot Reflexology", duration: 30, price: 50 },
    ],
  },
  {
    id: "srv_003",
    title: "Personal Training",
    category: "fitness",
    description: "One-on-one fitness coaching and workout planning",
    tags: ["Strength", "Cardio"],
    price: 85,
    discountPrice: null,
    duration: 60,
    practitioner: "John Smith",
    kind: "appointment",
    cancellationPolicy: {
      hoursBeforeService: 12,
      chargePercentage: 100,
      description: "Full charge if cancelled within 12 hours",
    },
    bookingStats: {
      thisWeek: 34,
      lastWeek: 28,
      change: 21.4,
    },
    utilization: 92.3,
    revenue: {
      thisMonth: 11900,
      lastMonth: 9520,
      change: 25.0,
    },
    rating: 4.9,
    reviewCount: 203,
    status: "active",
    capacity: 1,
    roomRequired: "Gym Floor",
    equipment: ["Free Weights", "Cardio Equipment"],
    isPopular: true,
    isFavorite: true,
    needsAttention: false,
    variants: [
      { id: "v1", duration: 60, price: 85, label: "60 minutes" },
      { id: "v2", duration: 90, price: 120, label: "90 minutes" },
      { id: "v3", duration: 30, price: 50, label: "30 minutes" },
    ],

    availableAddOns: [
      {
        id: "nutrition_consult",
        name: "Nutrition Consultation",
        duration: 30,
        price: 75,
      },
      {
        id: "stretching",
        name: "Assisted Stretching",
        duration: 30,
        price: 40,
      },
      {
        id: "recovery_smoothie",
        name: "Recovery Smoothie",
        duration: 0,
        price: 12,
      },
    ],
  },
  {
    id: "srv_004",
    title: "Yoga Flow Class",
    category: "fitness",
    description: "Dynamic vinyasa flow for all skill levels",
    tags: ["Flexibility", "Mindfulness"],
    price: 25,
    discountPrice: null,
    duration: 75,
    practitioner: "Sarah Mitchell",
    kind: "group_class",
    cancellationPolicy: {
      hoursBeforeService: 4,
      chargePercentage: 0,
      description: "No charge if cancelled 4+ hours before class",
    },
    bookingStats: {
      thisWeek: 89,
      lastWeek: 76,
      change: 17.1,
    },
    utilization: 74.2,
    revenue: {
      thisMonth: 6750,
      lastMonth: 5700,
      change: 18.4,
    },
    rating: 4.7,
    reviewCount: 134,
    status: "active",
    capacity: 20,
    roomRequired: "Studio A",
    equipment: ["Yoga Mats", "Blocks", "Straps"],
    isPopular: true,
    isFavorite: false,
    needsAttention: false,
    variants: [
      { id: "v1", duration: 60, price: 20, label: "Beginner (60 min)" },
      { id: "v2", duration: 75, price: 25, label: "Standard (75 min)" },
      { id: "v3", duration: 90, price: 30, label: "Advanced (90 min)" },
    ],
  },
  {
    id: "srv_005",
    title: "HIIT Bootcamp",
    category: "fitness",
    description: "High-intensity interval training for maximum results",
    tags: ["HIIT", "Strength", "45min"],
    price: 30,
    discountPrice: null,
    duration: 45,
    practitioner: "Mike Johnson",
    kind: "group_class",
    cancellationPolicy: {
      hoursBeforeService: 2,
      chargePercentage: 50,
      description: "50% charge if cancelled within 2 hours",
    },
    bookingStats: {
      thisWeek: 67,
      lastWeek: 71,
      change: -5.6,
    },
    utilization: 83.8,
    revenue: {
      thisMonth: 6030,
      lastMonth: 6390,
      change: -5.6,
    },
    rating: 4.5,
    reviewCount: 98,
    status: "active",
    capacity: 15,
    roomRequired: "Fitness Studio",
    equipment: ["Kettlebells", "Battle Ropes", "Medicine Balls"],
    isPopular: false,
    isFavorite: false,
    needsAttention: false,
  },
  {
    id: "srv_006",
    title: "Couples Spa Package",
    category: "events",
    description: "Romantic spa experience for two with champagne",
    tags: ["Couples", "Luxury", "120min"],
    price: 350,
    discountPrice: 280,
    duration: 120,
    practitioner: "Multiple",
    kind: "appointment",
    cancellationPolicy: {
      hoursBeforeService: 72,
      chargePercentage: 100,
      description: "Full charge if cancelled within 72 hours",
    },
    bookingStats: {
      thisWeek: 5,
      lastWeek: 3,
      change: 66.7,
    },
    utilization: 31.3,
    revenue: {
      thisMonth: 4200,
      lastMonth: 2450,
      change: 71.4,
    },
    rating: 4.9,
    reviewCount: 42,
    status: "active",
    capacity: 2,
    roomRequired: "Couples Suite",
    equipment: ["Dual Massage Tables", "Champagne Service"],
    isPopular: false,
    isFavorite: true,
    needsAttention: false,
  },
  {
    id: "srv_007",
    title: "Corporate Wellness Day",
    category: "events",
    description: "Full-day wellness program for corporate groups",
    tags: ["Corporate", "Group", "480min"],
    price: 2500,
    discountPrice: null,
    duration: 480,
    practitioner: "Team",
    kind: "appointment",
    cancellationPolicy: {
      hoursBeforeService: 168,
      chargePercentage: 100,
      description: "Full charge if cancelled within 7 days",
    },
    bookingStats: {
      thisWeek: 2,
      lastWeek: 1,
      change: 100.0,
    },
    utilization: 25.0,
    revenue: {
      thisMonth: 15000,
      lastMonth: 7500,
      change: 100.0,
    },
    rating: 4.8,
    reviewCount: 18,
    status: "active",
    capacity: 50,
    roomRequired: "Event Space",
    equipment: ["Presentation Setup", "Catering", "Activity Stations"],
    isPopular: false,
    isFavorite: false,
    needsAttention: false,
  },
  {
    id: "srv_008",
    title: "Pilates Reformer",
    category: "fitness",
    description: "Equipment-based Pilates for core strength and flexibility",
    tags: ["Pilates", "Equipment", "50min"],
    price: 55,
    discountPrice: null,
    duration: 50,
    practitioner: "Amanda Foster",
    kind: "group_class",
    cancellationPolicy: {
      hoursBeforeService: 6,
      chargePercentage: 25,
      description: "25% charge if cancelled within 6 hours",
    },
    bookingStats: {
      thisWeek: 28,
      lastWeek: 32,
      change: -12.5,
    },
    utilization: 70.0,
    revenue: {
      thisMonth: 4620,
      lastMonth: 5280,
      change: -12.5,
    },
    rating: 4.6,
    reviewCount: 87,
    status: "active",
    capacity: 6,
    roomRequired: "Pilates Studio",
    equipment: ["Reformer Machines", "Props"],
    isPopular: false,
    isFavorite: false,
    needsAttention: false,
  },
  {
    id: "srv_009",
    title: "Facial Treatment",
    category: "spa",
    description: "Customized facial treatment for all skin types",
    tags: ["Skincare", "Relaxation"],
    price: 95,
    discountPrice: null,
    duration: 60,
    practitioner: "Jennifer Adams",
    kind: "appointment",
    cancellationPolicy: {
      hoursBeforeService: 24,
      chargePercentage: 50,
      description: "50% charge if cancelled within 24 hours",
    },
    bookingStats: {
      thisWeek: 19,
      lastWeek: 16,
      change: 18.8,
    },
    utilization: 79.2,
    revenue: {
      thisMonth: 5700,
      lastMonth: 4560,
      change: 25.0,
    },
    rating: 4.7,
    reviewCount: 112,
    status: "active",
    capacity: 1,
    roomRequired: "Facial Room",
    equipment: ["Facial Bed", "Steamer", "Skincare Products"],
    isPopular: false,
    isFavorite: false,
    needsAttention: false,
    variants: [
      { id: "v1", duration: 45, price: 75, label: "Express Facial" },
      { id: "v2", duration: 60, price: 95, label: "Classic Facial" },
      { id: "v3", duration: 90, price: 135, label: "Deluxe Anti-Aging" },
    ],

    availableAddOns: [
      { id: "led_therapy", name: "LED Light Therapy", duration: 15, price: 30 },
      {
        id: "eye_treatment",
        name: "Eye Treatment Add-on",
        duration: 15,
        price: 25,
      },
      {
        id: "neck_decollete",
        name: "Neck & Décolleté Treatment",
        duration: 20,
        price: 35,
      },
    ],
  },
  {
    id: "srv_010",
    title: "Aqua Fitness",
    category: "fitness",
    description: "Low-impact water-based fitness class",
    tags: ["Water", "Low-Impact", "45min"],
    price: 20,
    discountPrice: null,
    duration: 45,
    practitioner: "Robert Taylor",
    kind: "group_class",
    cancellationPolicy: {
      hoursBeforeService: 3,
      chargePercentage: 0,
      description: "No charge if cancelled 3+ hours before class",
    },
    bookingStats: {
      thisWeek: 42,
      lastWeek: 38,
      change: 10.5,
    },
    utilization: 52.5,
    revenue: {
      thisMonth: 2520,
      lastMonth: 2280,
      change: 10.5,
    },
    rating: 4.3,
    reviewCount: 76,
    status: "inactive",
    capacity: 16,
    roomRequired: "Pool Area",
    equipment: ["Pool Noodles", "Water Weights"],
    isPopular: false,
    isFavorite: false,
    needsAttention: true,
  },
];

// Quick stats for dashboard
export const quickStats = {
  popularServices: services.filter((s) => s.isPopular).length,
  needingAttention: services.filter((s) => s.needsAttention).length,
  averageRating: (
    services.reduce((sum, s) => sum + s.rating, 0) / services.length
  ).toFixed(1),
  totalCapacity: services.reduce((sum, s) => sum + s.capacity, 0),
};

// Service status configuration
export const serviceStatusConfig = {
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
};

// Utility functions
export const getServicesByCategory = (categoryId: string) => {
  if (categoryId === "all") return services;
  return services.filter((service) => service.category === categoryId);
};

export const searchServices = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return services.filter(
    (service) =>
      service.title.toLowerCase().includes(lowercaseQuery) ||
      service.description.toLowerCase().includes(lowercaseQuery) ||
      service.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery)) ||
      service.practitioner.toLowerCase().includes(lowercaseQuery)
  );
};

export const getServicesNeedingAttention = () => {
  return services.filter((service) => service.needsAttention);
};

export const getFavoriteServices = () => {
  return services.filter((service) => service.isFavorite);
};
