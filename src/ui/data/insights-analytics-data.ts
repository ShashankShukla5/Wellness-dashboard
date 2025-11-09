// KPI Metrics for the main insights dashboard
export const insightsKPIs = [
  {
    id: "total_revenue",
    title: "Total Revenue",
    value: 156780,
    change: 12.5,
    isPositive: true,
    period: "vs last month",
    sparklineData: [142500, 145200, 148900, 151200, 153800, 156780],
    format: "currency",
  },
  {
    id: "returning_customer_rate",
    title: "Returning Customer Rate",
    value: 68.4,
    change: 5.2,
    isPositive: true,
    period: "vs last month",
    sparklineData: [62.1, 63.8, 65.2, 66.7, 67.9, 68.4],
    format: "percentage",
  },
  {
    id: "bookings_fulfilled",
    title: "Bookings Fulfilled",
    value: 1247,
    change: 8.3,
    isPositive: true,
    period: "vs last month",
    sparklineData: [1089, 1134, 1178, 1203, 1225, 1247],
    format: "number",
  },
  {
    id: "avg_session_value",
    title: "Avg Session Value",
    value: 125.75,
    change: 3.8,
    isPositive: true,
    period: "vs last month",
    sparklineData: [118.2, 120.5, 122.1, 123.8, 124.9, 125.75],
    format: "currency",
  },
];

// Chart configurations for highlight visualizations
export const highlightCharts = [
  {
    id: "revenue_over_time",
    title: "Revenue Over Time",
    description: "Track total revenue trends and growth patterns",
    type: "line",
    timeRange: "Last 30 Days",
    data: [
      { date: "2024-01-01", value: 4200 },
      { date: "2024-01-02", value: 4350 },
      { date: "2024-01-03", value: 4180 },
      { date: "2024-01-04", value: 4520 },
      { date: "2024-01-05", value: 4680 },
      { date: "2024-01-06", value: 4450 },
      { date: "2024-01-07", value: 4780 },
      { date: "2024-01-08", value: 4920 },
      { date: "2024-01-09", value: 4650 },
      { date: "2024-01-10", value: 5100 },
      { date: "2024-01-11", value: 5250 },
      { date: "2024-01-12", value: 5080 },
      { date: "2024-01-13", value: 5380 },
      { date: "2024-01-14", value: 5520 },
      { date: "2024-01-15", value: 5290 },
      { date: "2024-01-16", value: 5650 },
      { date: "2024-01-17", value: 5780 },
      { date: "2024-01-18", value: 5520 },
      { date: "2024-01-19", value: 5890 },
      { date: "2024-01-20", value: 6020 },
      { date: "2024-01-21", value: 5850 },
      { date: "2024-01-22", value: 6180 },
      { date: "2024-01-23", value: 6320 },
      { date: "2024-01-24", value: 6150 },
      { date: "2024-01-25", value: 6480 },
      { date: "2024-01-26", value: 6620 },
      { date: "2024-01-27", value: 6380 },
      { date: "2024-01-28", value: 6750 },
      { date: "2024-01-29", value: 6890 },
      { date: "2024-01-30", value: 6720 },
    ],
  },
  {
    id: "service_breakdown",
    title: "Revenue by Service Type",
    description: "Compare performance across different service categories",
    type: "bar",
    timeRange: "Last 30 Days",
    data: [
      { category: "Spa Services", value: 45680, percentage: 29.1 },
      { category: "Personal Training", value: 38920, percentage: 24.8 },
      { category: "Group Classes", value: 32450, percentage: 20.7 },
      { category: "Memberships", value: 28730, percentage: 18.3 },
      { category: "Retail", value: 11000, percentage: 7.1 },
    ],
  },
  {
    id: "member_engagement",
    title: "Member Engagement Distribution",
    description: "Breakdown of member activity levels and engagement",
    type: "donut",
    timeRange: "Last 30 Days",
    data: [
      {
        category: "Highly Active",
        value: 892,
        percentage: 31.3,
        color: "#8B5CF6",
      },
      {
        category: "Moderately Active",
        value: 1156,
        percentage: 40.6,
        color: "#A78BFA",
      },
      {
        category: "Low Activity",
        value: 534,
        percentage: 18.8,
        color: "#C4B5FD",
      },
      { category: "Inactive", value: 265, percentage: 9.3, color: "#E9D5FF" },
    ],
  },
  {
    id: "utilization_trends",
    title: "Facility Utilization Trends",
    description: "Track facility usage patterns and peak hours",
    type: "area",
    timeRange: "Last 7 Days",
    data: [
      {
        time: "6:00",
        monday: 45,
        tuesday: 42,
        wednesday: 48,
        thursday: 44,
        friday: 52,
        saturday: 68,
        sunday: 38,
      },
      {
        time: "7:00",
        monday: 72,
        tuesday: 68,
        wednesday: 75,
        thursday: 70,
        friday: 78,
        saturday: 85,
        sunday: 55,
      },
      {
        time: "8:00",
        monday: 85,
        tuesday: 82,
        wednesday: 88,
        thursday: 84,
        friday: 90,
        saturday: 92,
        sunday: 68,
      },
      {
        time: "9:00",
        monday: 78,
        tuesday: 75,
        wednesday: 82,
        thursday: 79,
        friday: 85,
        saturday: 88,
        sunday: 72,
      },
      {
        time: "10:00",
        monday: 65,
        tuesday: 62,
        wednesday: 68,
        thursday: 66,
        friday: 72,
        saturday: 78,
        sunday: 65,
      },
      {
        time: "11:00",
        monday: 58,
        tuesday: 55,
        wednesday: 62,
        thursday: 59,
        friday: 65,
        saturday: 72,
        sunday: 58,
      },
      {
        time: "12:00",
        monday: 52,
        tuesday: 48,
        wednesday: 55,
        thursday: 52,
        friday: 58,
        saturday: 65,
        sunday: 52,
      },
      {
        time: "13:00",
        monday: 48,
        tuesday: 45,
        wednesday: 52,
        thursday: 49,
        friday: 55,
        saturday: 62,
        sunday: 48,
      },
      {
        time: "14:00",
        monday: 55,
        tuesday: 52,
        wednesday: 58,
        thursday: 56,
        friday: 62,
        saturday: 68,
        sunday: 55,
      },
      {
        time: "15:00",
        monday: 68,
        tuesday: 65,
        wednesday: 72,
        thursday: 69,
        friday: 75,
        saturday: 82,
        sunday: 68,
      },
      {
        time: "16:00",
        monday: 82,
        tuesday: 78,
        wednesday: 85,
        thursday: 82,
        friday: 88,
        saturday: 90,
        sunday: 75,
      },
      {
        time: "17:00",
        monday: 92,
        tuesday: 88,
        wednesday: 95,
        thursday: 92,
        friday: 98,
        saturday: 95,
        sunday: 82,
      },
      {
        time: "18:00",
        monday: 95,
        tuesday: 92,
        wednesday: 98,
        thursday: 95,
        friday: 100,
        saturday: 92,
        sunday: 85,
      },
      {
        time: "19:00",
        monday: 88,
        tuesday: 85,
        wednesday: 92,
        thursday: 89,
        friday: 95,
        saturday: 85,
        sunday: 78,
      },
      {
        time: "20:00",
        monday: 72,
        tuesday: 68,
        wednesday: 75,
        thursday: 72,
        friday: 78,
        saturday: 72,
        sunday: 65,
      },
      {
        time: "21:00",
        monday: 55,
        tuesday: 52,
        wednesday: 58,
        thursday: 55,
        friday: 62,
        saturday: 58,
        sunday: 48,
      },
    ],
  },
];

// Time range options
export const timeRangeOptions = [
  { value: "7days", label: "Last 7 Days" },
  { value: "30days", label: "Last 30 Days" },
  { value: "90days", label: "Last 90 Days" },
  { value: "6months", label: "Last 6 Months" },
  { value: "1year", label: "Last Year" },
  { value: "custom", label: "Custom Range" },
];

// AI-generated insights
export const aiInsights = [
  {
    id: "insight_001",
    title: "Peak Hour Optimization Opportunity",
    summary:
      "5-7 PM shows 95%+ utilization. Consider expanding capacity or premium pricing during peak hours.",
    impact: "High",
    impactScore: 8.5,
    category: "Operations",
    dateGenerated: "2024-01-30",
    status: "new",
    data: {
      metric: "Facility Utilization",
      peakHours: "17:00-19:00",
      currentUtilization: 96.5,
      recommendedAction:
        "Add 2 additional group class slots or implement dynamic pricing",
    },
    recommendations: [
      "Add evening group fitness classes",
      "Implement premium pricing for peak hours",
      "Offer off-peak incentives to redistribute demand",
    ],
  },
  {
    id: "insight_002",
    title: "Member Retention Risk Alert",
    summary:
      "265 members (9.3%) showing inactive patterns. Proactive engagement could prevent 60% churn.",
    impact: "High",
    impactScore: 9.2,
    category: "Retention",
    dateGenerated: "2024-01-29",
    status: "action_required",
    data: {
      metric: "Member Engagement",
      atRiskMembers: 265,
      estimatedChurnPrevention: 159,
      potentialRevenueLoss: 23850,
    },
    recommendations: [
      "Launch re-engagement email campaign",
      "Offer complimentary personal training sessions",
      "Create specialized programs for inactive members",
    ],
  },
  {
    id: "insight_003",
    title: "Spa Services Revenue Growth",
    summary:
      "Spa services showing 15% month-over-month growth. Consider expanding spa offerings and staff.",
    impact: "Medium",
    impactScore: 7.3,
    category: "Growth",
    dateGenerated: "2024-01-28",
    status: "reviewed",
    data: {
      metric: "Service Revenue",
      growthRate: 15.2,
      currentRevenue: 45680,
      projectedRevenue: 52532,
    },
    recommendations: [
      "Hire additional spa therapists",
      "Introduce new premium spa treatments",
      "Extend spa operating hours",
    ],
  },
  {
    id: "insight_004",
    title: "Personal Training Demand Surge",
    summary:
      "PT bookings increased 24% this month. Wait times averaging 3.2 days - consider adding trainers.",
    impact: "Medium",
    impactScore: 6.8,
    category: "Capacity",
    dateGenerated: "2024-01-27",
    status: "in_progress",
    data: {
      metric: "Personal Training",
      demandIncrease: 24.1,
      averageWaitTime: 3.2,
      currentTrainers: 8,
    },
    recommendations: [
      "Recruit 2-3 additional personal trainers",
      "Implement online booking system improvements",
      "Offer group personal training options",
    ],
  },
];

// Report templates and configurations
export const reportTemplates = [
  {
    id: "revenue_analysis",
    title: "Revenue Analysis",
    description:
      "Comprehensive revenue breakdown by service, time, and member segments",
    category: "Financial",
    filters: ["Service Type", "Location", "Member Status", "Date Range"],
    defaultChart: "line",
    availableCharts: ["line", "bar", "area"],
  },
  {
    id: "member_engagement",
    title: "Member Engagement Report",
    description: "Track member activity, retention, and engagement metrics",
    category: "Members",
    filters: ["Member Type", "Engagement Level", "Location", "Date Range"],
    defaultChart: "bar",
    availableCharts: ["bar", "donut", "line"],
  },
  {
    id: "facility_utilization",
    title: "Facility Utilization",
    description:
      "Analyze facility usage patterns, peak hours, and capacity optimization",
    category: "Operations",
    filters: ["Location", "Time of Day", "Day of Week", "Date Range"],
    defaultChart: "area",
    availableCharts: ["area", "line", "heatmap"],
  },
  {
    id: "service_performance",
    title: "Service Performance",
    description:
      "Compare service popularity, revenue, and profitability metrics",
    category: "Services",
    filters: ["Service Type", "Practitioner", "Location", "Date Range"],
    defaultChart: "bar",
    availableCharts: ["bar", "donut", "line"],
  },
];

// Filter options for reports
export const reportFilters = {
  serviceType: [
    { value: "all", label: "All Services" },
    { value: "spa", label: "Spa Services" },
    { value: "fitness", label: "Fitness" },
    { value: "personal_training", label: "Personal Training" },
    { value: "group_classes", label: "Group Classes" },
    { value: "events", label: "Events" },
  ],

  location: [
    { value: "all", label: "All Locations" },
    { value: "main_facility", label: "Main Facility" },
    { value: "spa_wing", label: "Spa Wing" },
    { value: "fitness_floor", label: "Fitness Floor" },
    { value: "studio_a", label: "Studio A" },
    { value: "studio_b", label: "Studio B" },
  ],

  memberStatus: [
    { value: "all", label: "All Members" },
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
    { value: "premium", label: "Premium" },
    { value: "basic", label: "Basic" },
    { value: "trial", label: "Trial" },
  ],

  memberType: [
    { value: "all", label: "All Types" },
    { value: "individual", label: "Individual" },
    { value: "family", label: "Family" },
    { value: "corporate", label: "Corporate" },
    { value: "student", label: "Student" },
  ],

  engagementLevel: [
    { value: "all", label: "All Levels" },
    { value: "highly_active", label: "Highly Active" },
    { value: "moderately_active", label: "Moderately Active" },
    { value: "low_activity", label: "Low Activity" },
    { value: "inactive", label: "Inactive" },
  ],
};

// Sample detailed report data
export const sampleReportData = {
  revenue_analysis: {
    summary: {
      totalRevenue: 156780,
      change: 12.5,
      topService: "Spa Services",
      topServiceRevenue: 45680,
    },
    chartData: [
      {
        date: "2024-01-01",
        fitness: 1200,
        spa: 1800,
        events: 400,
        retail: 300,
      },
      {
        date: "2024-01-02",
        fitness: 1350,
        spa: 1650,
        events: 450,
        retail: 320,
      },
      {
        date: "2024-01-03",
        fitness: 1180,
        spa: 1920,
        events: 380,
        retail: 280,
      },
      {
        date: "2024-01-04",
        fitness: 1520,
        spa: 1750,
        events: 520,
        retail: 350,
      },
      {
        date: "2024-01-05",
        fitness: 1680,
        spa: 1880,
        events: 480,
        retail: 380,
      },
    ],

    tableData: [
      {
        date: "Jan 30",
        fitness: 1680,
        spa: 1880,
        events: 480,
        retail: 380,
        total: 4420,
      },
      {
        date: "Jan 29",
        fitness: 1520,
        spa: 1750,
        events: 520,
        retail: 350,
        total: 4140,
      },
      {
        date: "Jan 28",
        fitness: 1180,
        spa: 1920,
        events: 380,
        retail: 280,
        total: 3760,
      },
      {
        date: "Jan 27",
        fitness: 1350,
        spa: 1650,
        events: 450,
        retail: 320,
        total: 3770,
      },
      {
        date: "Jan 26",
        fitness: 1200,
        spa: 1800,
        events: 400,
        retail: 300,
        total: 3700,
      },
    ],
  },
};

// Insight status configuration
export const insightStatusConfig = {
  new: {
    label: "New",
    color: "bg-blue-100 text-blue-800 border-blue-200",
    icon: "🆕",
  },
  action_required: {
    label: "Action Required",
    color: "bg-red-100 text-red-800 border-red-200",
    icon: "⚠️",
  },
  in_progress: {
    label: "In Progress",
    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
    icon: "🔄",
  },
  reviewed: {
    label: "Reviewed",
    color: "bg-green-100 text-green-800 border-green-200",
    icon: "✅",
  },
};

// Impact score colors
export const getImpactColor = (score: number) => {
  if (score >= 8) return "text-red-600";
  if (score >= 6) return "text-yellow-600";
  return "text-green-600";
};

// Chart color palette (purple gradient theme)
export const chartColors = {
  primary: "#8B5CF6",
  secondary: "#A78BFA",
  tertiary: "#C4B5FD",
  quaternary: "#E9D5FF",
  gradient: "linear-gradient(135deg, #8B5CF6 0%, rgba(139, 92, 246, 0.1) 100%)",
};
