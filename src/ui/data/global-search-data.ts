export interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  type:
    | "member"
    | "service"
    | "product"
    | "report"
    | "booking"
    | "inventory"
    | "staff"
    | "location";
  url: string;
  metadata?: string;
  tags?: string[];
}

// Comprehensive search data covering all platform content
export const globalSearchData: SearchResult[] = [
  // Members
  {
    id: "mem_001",
    title: "Sarah Johnson",
    subtitle: "Premium Member • Last visit: Today",
    type: "member",
    url: "/members/M001",
    metadata: "sarah.johnson@email.com • (555) 123-4567",
    tags: ["premium", "active", "yoga", "personal training", "massage"],
  },
  {
    id: "mem_002",
    title: "Michael Chen",
    subtitle: "Standard Member • Last visit: Yesterday",
    type: "member",
    url: "/members/M002",
    metadata: "michael.chen@email.com • (555) 234-5678",
    tags: ["standard", "crossfit", "swimming", "nutrition"],
  },
  {
    id: "mem_003",
    title: "Emily Rodriguez",
    subtitle: "Basic Member • Last visit: 2 weeks ago",
    type: "member",
    url: "/members/M003",
    metadata: "emily.rodriguez@email.com • (555) 345-6789",
    tags: ["basic", "pilates", "spa", "suspended"],
  },
  {
    id: "mem_004",
    title: "David Thompson",
    subtitle: "Premium Member • Last visit: Today",
    type: "member",
    url: "/members/M004",
    metadata: "david.thompson@email.com • (555) 456-7890",
    tags: ["premium", "personal training", "sauna", "massage", "active"],
  },
  {
    id: "mem_005",
    title: "Lisa Wang",
    subtitle: "Standard Member • Last visit: 5 days ago",
    type: "member",
    url: "/members/M005",
    metadata: "lisa.wang@email.com • (555) 567-8901",
    tags: ["standard", "yoga", "dance", "meditation", "overdue"],
  },

  // Services
  {
    id: "srv_001",
    title: "Deep Tissue Massage",
    subtitle: "Spa Service • 75 min • $120",
    type: "service",
    url: "/services",
    metadata: "Lisa Rodriguez • Treatment Room 1-3",
    tags: ["spa", "massage", "therapy", "relaxation", "deep tissue"],
  },
  {
    id: "srv_002",
    title: "Personal Training",
    subtitle: "Fitness Service • 60 min • $85",
    type: "service",
    url: "/services",
    metadata: "John Smith • Fitness Floor",
    tags: ["fitness", "training", "personal", "strength", "cardio"],
  },
  {
    id: "srv_003",
    title: "Yoga Class",
    subtitle: "Group Class • 90 min • $25",
    type: "service",
    url: "/services",
    metadata: "Emma Wilson • Yoga Studio",
    tags: ["yoga", "group", "class", "flexibility", "mindfulness"],
  },
  {
    id: "srv_004",
    title: "Hot Stone Therapy",
    subtitle: "Spa Service • 90 min • $150",
    type: "service",
    url: "/services",
    metadata: "Lisa Rodriguez • Treatment Room 2",
    tags: ["spa", "massage", "hot stone", "therapy", "relaxation"],
  },
  {
    id: "srv_005",
    title: "Pilates Session",
    subtitle: "Fitness Service • 60 min • $65",
    type: "service",
    url: "/services",
    metadata: "David Park • Pilates Studio",
    tags: ["pilates", "fitness", "core", "flexibility", "strength"],
  },
  {
    id: "srv_006",
    title: "Nutrition Consultation",
    subtitle: "Wellness Service • 45 min • $95",
    type: "service",
    url: "/services",
    metadata: "Dr. Amanda Foster • Consultation Room",
    tags: ["nutrition", "consultation", "wellness", "diet", "health"],
  },

  // Products
  {
    id: "prd_001",
    title: "Protein Powder - Vanilla",
    subtitle: "Supplement • $45.99",
    type: "product",
    url: "/retail",
    metadata: "In Stock: 24 • SKU: SUP-001",
    tags: ["supplement", "protein", "vanilla", "fitness", "nutrition"],
  },
  {
    id: "prd_002",
    title: "Yoga Mat - Premium",
    subtitle: "Equipment • $89.99",
    type: "product",
    url: "/retail",
    metadata: "In Stock: 12 • SKU: EQP-002",
    tags: ["yoga", "mat", "equipment", "premium", "exercise"],
  },
  {
    id: "prd_003",
    title: "Nuera Wellness T-Shirt",
    subtitle: "Apparel • $28.99",
    type: "product",
    url: "/retail",
    metadata: "In Stock: 45 • SKU: APP-001",
    tags: ["apparel", "tshirt", "branded", "cotton", "wellness"],
  },
  {
    id: "prd_004",
    title: "Essential Oil Blend - Relaxation",
    subtitle: "Aromatherapy • $24.99",
    type: "product",
    url: "/retail",
    metadata: "In Stock: 18 • SKU: ARO-001",
    tags: ["essential oil", "aromatherapy", "relaxation", "spa", "wellness"],
  },
  {
    id: "prd_005",
    title: "Resistance Bands Set",
    subtitle: "Equipment • $34.99",
    type: "product",
    url: "/retail",
    metadata: "In Stock: 8 • SKU: EQP-003",
    tags: ["resistance bands", "equipment", "fitness", "strength", "portable"],
  },

  // Reports
  {
    id: "rpt_001",
    title: "Monthly Revenue Report",
    subtitle: "Financial Report • January 2024",
    type: "report",
    url: "/insights/reports",
    metadata: "Generated: 2 days ago • PDF Available",
    tags: ["revenue", "financial", "monthly", "analytics", "performance"],
  },
  {
    id: "rpt_002",
    title: "Member Engagement Analysis",
    subtitle: "Analytics Report • Q4 2023",
    type: "report",
    url: "/insights/reports",
    metadata: "Generated: 1 week ago • Interactive Dashboard",
    tags: ["engagement", "members", "analytics", "quarterly", "retention"],
  },
  {
    id: "rpt_003",
    title: "Service Utilization Report",
    subtitle: "Operations Report • December 2023",
    type: "report",
    url: "/insights/reports",
    metadata: "Generated: 3 days ago • Excel Export",
    tags: ["utilization", "services", "operations", "efficiency", "booking"],
  },
  {
    id: "rpt_004",
    title: "Inventory Usage Analytics",
    subtitle: "Supply Chain Report • Q4 2023",
    type: "report",
    url: "/insights/reports",
    metadata: "Generated: 5 days ago • Cost Analysis",
    tags: ["inventory", "usage", "supply chain", "cost", "efficiency"],
  },

  // Bookings
  {
    id: "bkg_001",
    title: "Today's Appointments",
    subtitle: "8 appointments scheduled",
    type: "booking",
    url: "/bookings",
    metadata: "Front Desk Management",
    tags: ["appointments", "today", "schedule", "front desk", "daily"],
  },
  {
    id: "bkg_002",
    title: "Weekly Schedule",
    subtitle: "View all upcoming bookings",
    type: "booking",
    url: "/bookings",
    metadata: "Scheduler View",
    tags: ["weekly", "schedule", "upcoming", "calendar", "bookings"],
  },
  {
    id: "bkg_003",
    title: "Class Bookings",
    subtitle: "Group class reservations",
    type: "booking",
    url: "/bookings",
    metadata: "Group Activities",
    tags: ["class", "group", "reservations", "yoga", "pilates"],
  },

  // Inventory
  {
    id: "inv_001",
    title: "Massage Oil - Relaxation",
    subtitle: "Spa Supplies • Low Stock Alert",
    type: "inventory",
    url: "/inventory",
    metadata: "3 bottles remaining • Reorder needed",
    tags: ["massage oil", "spa", "supplies", "low stock", "relaxation"],
  },
  {
    id: "inv_002",
    title: "Towels - Premium Cotton",
    subtitle: "Facility Supplies • Good Stock",
    type: "inventory",
    url: "/inventory",
    metadata: "45 units available • Next delivery: Feb 15",
    tags: ["towels", "cotton", "facility", "supplies", "premium"],
  },
  {
    id: "inv_003",
    title: "Disinfectant Spray",
    subtitle: "Cleaning Supplies • Critical Stock",
    type: "inventory",
    url: "/inventory",
    metadata: "2 bottles remaining • Urgent reorder",
    tags: ["disinfectant", "cleaning", "supplies", "critical", "hygiene"],
  },
  {
    id: "inv_004",
    title: "Yoga Blocks",
    subtitle: "Equipment • Good Stock",
    type: "inventory",
    url: "/inventory",
    metadata: "24 blocks available • Studio supplies",
    tags: ["yoga blocks", "equipment", "yoga", "studio", "props"],
  },

  // Staff (if applicable)
  {
    id: "stf_001",
    title: "Lisa Rodriguez",
    subtitle: "Massage Therapist • Full-time",
    type: "staff",
    url: "/staff",
    metadata: "Specialties: Deep Tissue, Hot Stone • 5 years experience",
    tags: [
      "massage therapist",
      "spa",
      "deep tissue",
      "hot stone",
      "experienced",
    ],
  },
  {
    id: "stf_002",
    title: "John Smith",
    subtitle: "Personal Trainer • Full-time",
    type: "staff",
    url: "/staff",
    metadata: "Specialties: Strength, Cardio • Certified NASM",
    tags: ["personal trainer", "fitness", "strength", "cardio", "certified"],
  },
  {
    id: "stf_003",
    title: "Emma Wilson",
    subtitle: "Yoga Instructor • Part-time",
    type: "staff",
    url: "/staff",
    metadata: "Specialties: Hatha, Vinyasa • 200hr YTT",
    tags: ["yoga instructor", "hatha", "vinyasa", "certified", "mindfulness"],
  },

  // Locations/Rooms
  {
    id: "loc_001",
    title: "Treatment Room 1",
    subtitle: "Spa Room • Available",
    type: "location",
    url: "/facilities",
    metadata: "Capacity: 2 • Equipment: Massage table, Hot stones",
    tags: ["treatment room", "spa", "massage", "private", "available"],
  },
  {
    id: "loc_002",
    title: "Yoga Studio",
    subtitle: "Group Class Room • 20 capacity",
    type: "location",
    url: "/facilities",
    metadata: "Equipment: Mats, Blocks, Straps • Sound system",
    tags: ["yoga studio", "group class", "yoga", "meditation", "mindfulness"],
  },
  {
    id: "loc_003",
    title: "Fitness Floor",
    subtitle: "Open Gym Area • Equipment available",
    type: "location",
    url: "/facilities",
    metadata: "Cardio machines, Free weights, Functional training",
    tags: ["fitness floor", "gym", "cardio", "weights", "training"],
  },
];

// Search function
export const searchGlobalData = (
  query: string,
  limit: number = 8
): SearchResult[] => {
  if (query.trim().length < 2) return [];

  const searchTerms = query.toLowerCase().split(" ");

  return globalSearchData
    .filter((item) => {
      const searchableText = [
        item.title,
        item.subtitle,
        item.metadata || "",
        ...(item.tags || []),
      ]
        .join(" ")
        .toLowerCase();

      return searchTerms.every((term) => searchableText.includes(term));
    })
    .sort((a, b) => {
      // Prioritize exact title matches
      const aExactMatch = a.title.toLowerCase().includes(query.toLowerCase());
      const bExactMatch = b.title.toLowerCase().includes(query.toLowerCase());

      if (aExactMatch && !bExactMatch) return -1;
      if (!aExactMatch && bExactMatch) return 1;

      return 0;
    })
    .slice(0, limit);
};

// Get results by type
export const getResultsByType = (results: SearchResult[]) => {
  return results.reduce(
    (acc, result) => {
      if (!acc[result.type]) {
        acc[result.type] = [];
      }
      acc[result.type].push(result);
      return acc;
    },
    {} as Record<string, SearchResult[]>
  );
};
