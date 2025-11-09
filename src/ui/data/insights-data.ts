export interface AIInsight {
  id: string;
  title: string;
  description: string;
  type: "opportunity" | "alert" | "trend" | "recommendation";
  priority: "high" | "medium" | "low";
  category: "members" | "revenue" | "utilization" | "services" | "retention";
  impact: string;
  cta: {
    text: string;
    action: string;
  };
  data?: {
    metric: string;
    value: number;
    change: number;
    period: string;
  };
  createdAt: string;
}

export interface DashboardMetrics {
  totalRevenue: {
    current: number;
    previous: number;
    change: number;
    target: number;
    targetProgress: number;
  };
  totalBookings: {
    current: number;
    previous: number;
    change: number;
  };
  avgBookingValue: {
    current: number;
    previous: number;
    change: number;
  };
  utilizationRate: {
    current: number;
    previous: number;
    change: number;
    treatmentRooms: number;
    personalTraining: number;
    occupancy: number;
  };
}

export const dashboardMetrics: DashboardMetrics = {
  totalRevenue: {
    current: 156780.5,
    previous: 153200.0,
    change: 2.3,
    target: 180000,
    targetProgress: 87.1,
  },
  totalBookings: {
    current: 1247,
    previous: 1189,
    change: 4.9,
  },
  avgBookingValue: {
    current: 125.75,
    previous: 128.85,
    change: -2.4,
  },
  utilizationRate: {
    current: 78.5,
    previous: 74.2,
    change: 5.8,
    treatmentRooms: 85.2,
    personalTraining: 92.1,
    occupancy: 67.8,
  },
};

export const aiInsights: AIInsight[] = [
  {
    id: "AI001",
    title: "PT Booking Spike This Week",
    description:
      "Personal training bookings increased 35% compared to last week. Consider adding more PT slots during peak hours.",
    type: "opportunity",
    priority: "high",
    category: "utilization",
    impact: "Potential $2,400 additional weekly revenue",
    cta: {
      text: "Add PT Slots",
      action: "schedule_pt",
    },
    data: {
      metric: "PT Bookings",
      value: 89,
      change: 35,
      period: "This Week",
    },
    createdAt: "2024-01-15T08:00:00Z",
  },
  {
    id: "AI002",
    title: "Member Retention Alert",
    description:
      "15 premium members haven't visited in 3+ weeks. Proactive outreach could prevent cancellations.",
    type: "alert",
    priority: "high",
    category: "retention",
    impact: "Risk of losing $4,500 monthly revenue",
    cta: {
      text: "Send Outreach",
      action: "member_outreach",
    },
    data: {
      metric: "At-Risk Members",
      value: 15,
      change: -12,
      period: "Last 3 Weeks",
    },
    createdAt: "2024-01-15T07:30:00Z",
  },
  {
    id: "AI003",
    title: "Spa Service Optimization",
    description:
      "Hot stone therapy has 40% lower bookings than similar services. Consider promotional pricing or bundling.",
    type: "recommendation",
    priority: "medium",
    category: "services",
    impact: "Could increase spa revenue by 12%",
    cta: {
      text: "Create Offer",
      action: "create_promotion",
    },
    data: {
      metric: "Hot Stone Bookings",
      value: 12,
      change: -40,
      period: "This Month",
    },
    createdAt: "2024-01-15T07:00:00Z",
  },
  {
    id: "AI004",
    title: "Peak Hour Capacity",
    description:
      "Evening classes (6-8 PM) are consistently at 95% capacity. Adding sessions could capture unmet demand.",
    type: "opportunity",
    priority: "medium",
    category: "utilization",
    impact: "Estimated $1,800 additional monthly revenue",
    cta: {
      text: "View Schedule",
      action: "view_schedule",
    },
    data: {
      metric: "Evening Capacity",
      value: 95,
      change: 8,
      period: "Last 30 Days",
    },
    createdAt: "2024-01-14T18:00:00Z",
  },
  {
    id: "AI005",
    title: "New Member Engagement",
    description:
      "Members who book within 48 hours of joining have 85% higher retention. Follow up with recent signups.",
    type: "trend",
    priority: "medium",
    category: "members",
    impact: "Could improve retention by 15%",
    cta: {
      text: "View New Members",
      action: "new_members",
    },
    data: {
      metric: "Early Booking Rate",
      value: 67,
      change: 12,
      period: "Last Quarter",
    },
    createdAt: "2024-01-14T16:30:00Z",
  },
];

export const performanceData = [
  {
    date: "2024-01-09",
    revenue: 4200,
    bookings: 34,
    utilization: 72,
    members: 2834,
    retention: 88.5,
  },
  {
    date: "2024-01-10",
    revenue: 4850,
    bookings: 42,
    utilization: 78,
    members: 2837,
    retention: 88.7,
  },
  {
    date: "2024-01-11",
    revenue: 5100,
    bookings: 45,
    utilization: 85,
    members: 2841,
    retention: 89.0,
  },
  {
    date: "2024-01-12",
    revenue: 4650,
    bookings: 38,
    utilization: 69,
    members: 2843,
    retention: 89.1,
  },
  {
    date: "2024-01-13",
    revenue: 5300,
    bookings: 48,
    utilization: 82,
    members: 2845,
    retention: 89.2,
  },
  {
    date: "2024-01-14",
    revenue: 5650,
    bookings: 52,
    utilization: 89,
    members: 2846,
    retention: 89.2,
  },
  {
    date: "2024-01-15",
    revenue: 6100,
    bookings: 56,
    utilization: 94,
    members: 2847,
    retention: 89.2,
  },
];

export const departmentBreakdown = [
  {
    department: "Spa",
    revenue: 72300,
    bookings: 456,
    utilization: 91,
    color: "hsl(var(--chart-1))",
  },
  {
    department: "Fitness",
    revenue: 57980,
    bookings: 623,
    utilization: 94,
    color: "hsl(var(--chart-2))",
  },
  {
    department: "Events",
    revenue: 26500,
    bookings: 168,
    utilization: 75,
    color: "hsl(var(--chart-3))",
  },
];

export const classPopularity = [
  {
    name: "Personal Training",
    bookings: 234,
    revenue: 19890,
    satisfaction: 4.8,
  },
  { name: "Group Yoga", bookings: 189, revenue: 4725, satisfaction: 4.6 },
  {
    name: "Deep Tissue Massage",
    bookings: 156,
    revenue: 18720,
    satisfaction: 4.9,
  },
  { name: "HIIT Class", bookings: 145, revenue: 4350, satisfaction: 4.5 },
  {
    name: "Hot Stone Therapy",
    bookings: 78,
    revenue: 14040,
    satisfaction: 4.7,
  },
  { name: "Wellness Workshop", bookings: 67, revenue: 3015, satisfaction: 4.4 },
];

export const retentionData = [
  { month: "Aug", retained: 2456, churned: 123, rate: 95.2 },
  { month: "Sep", retained: 2478, churned: 134, rate: 94.9 },
  { month: "Oct", retained: 2501, churned: 128, rate: 95.1 },
  { month: "Nov", retained: 2534, churned: 145, rate: 94.6 },
  { month: "Dec", retained: 2567, churned: 156, rate: 94.3 },
  { month: "Jan", retained: 2589, churned: 142, rate: 94.8 },
];
