export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  memberSince: string;
  membershipType: "Premium" | "Standard" | "Basic" | "Day Pass";
  billingStatus: "Paid" | "Cancelled" | "Suspended" | "Overdue";
  totalVisits: number;
  lastVisit: string;
  membershipValue: number;
  engagementScore: number;
  avatar: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  preferences: {
    notifications: boolean;
    newsletter: boolean;
    preferredServices: string[];
  };
  activity: {
    bookings: number;
    checkIns: number;
    purchases: number;
    utilization: number;
  };
}

export interface MemberStats {
  totalMembers: number;
  paidMembers: number;
  freeMembers: number;
  newMembers: number;
  retention: number;
  avgValue: number;
  trend: {
    totalMembers: number;
    paidMembers: number;
    freeMembers: number;
  };
}

export const memberStats: MemberStats = {
  totalMembers: 2847,
  paidMembers: 2156,
  freeMembers: 691,
  newMembers: 127,
  retention: 89.2,
  avgValue: 156.5,
  trend: {
    totalMembers: 12.5,
    paidMembers: 8.3,
    freeMembers: -2.1,
  },
};

export const members: Member[] = [
  {
    id: "M001",
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    dateOfBirth: "1988-03-15",
    memberSince: "2022-01-15",
    membershipType: "Premium",
    billingStatus: "Paid",
    totalVisits: 156,
    lastVisit: "2024-01-15",
    membershipValue: 299.99,
    engagementScore: 92,
    avatar: "https://github.com/yusufhilmi.png",
    address: {
      street: "123 Wellness Ave",
      city: "San Francisco",
      state: "CA",
      zipCode: "94102",
    },
    preferences: {
      notifications: true,
      newsletter: true,
      preferredServices: ["Yoga", "Personal Training", "Massage"],
    },
    activity: {
      bookings: 45,
      checkIns: 156,
      purchases: 23,
      utilization: 78,
    },
  },
  {
    id: "M002",
    firstName: "Michael",
    lastName: "Chen",
    email: "michael.chen@email.com",
    phone: "+1 (555) 234-5678",
    dateOfBirth: "1985-07-22",
    memberSince: "2021-08-10",
    membershipType: "Standard",
    billingStatus: "Paid",
    totalVisits: 203,
    lastVisit: "2024-01-14",
    membershipValue: 199.99,
    engagementScore: 85,
    avatar: "https://github.com/kdrnp.png",
    address: {
      street: "456 Fitness Blvd",
      city: "San Francisco",
      state: "CA",
      zipCode: "94103",
    },
    preferences: {
      notifications: true,
      newsletter: false,
      preferredServices: ["CrossFit", "Swimming", "Nutrition"],
    },
    activity: {
      bookings: 67,
      checkIns: 203,
      purchases: 18,
      utilization: 82,
    },
  },
  {
    id: "M003",
    firstName: "Emily",
    lastName: "Rodriguez",
    email: "emily.rodriguez@email.com",
    phone: "+1 (555) 345-6789",
    dateOfBirth: "1992-11-08",
    memberSince: "2023-03-20",
    membershipType: "Basic",
    billingStatus: "Suspended",
    totalVisits: 34,
    lastVisit: "2023-12-28",
    membershipValue: 99.99,
    engagementScore: 45,
    avatar: "https://github.com/yahyabedirhan.png",
    address: {
      street: "789 Health St",
      city: "San Francisco",
      state: "CA",
      zipCode: "94104",
    },
    preferences: {
      notifications: false,
      newsletter: true,
      preferredServices: ["Pilates", "Spa"],
    },
    activity: {
      bookings: 12,
      checkIns: 34,
      purchases: 5,
      utilization: 23,
    },
  },
  {
    id: "M004",
    firstName: "David",
    lastName: "Thompson",
    email: "david.thompson@email.com",
    phone: "+1 (555) 456-7890",
    dateOfBirth: "1979-05-14",
    memberSince: "2020-06-05",
    membershipType: "Premium",
    billingStatus: "Paid",
    totalVisits: 312,
    lastVisit: "2024-01-15",
    membershipValue: 299.99,
    engagementScore: 96,
    avatar: "https://github.com/denizbuyuktas.png",
    address: {
      street: "321 Gym Lane",
      city: "San Francisco",
      state: "CA",
      zipCode: "94105",
    },
    preferences: {
      notifications: true,
      newsletter: true,
      preferredServices: ["Personal Training", "Sauna", "Massage"],
    },
    activity: {
      bookings: 89,
      checkIns: 312,
      purchases: 45,
      utilization: 94,
    },
  },
  {
    id: "M005",
    firstName: "Lisa",
    lastName: "Wang",
    email: "lisa.wang@email.com",
    phone: "+1 (555) 567-8901",
    dateOfBirth: "1990-09-30",
    memberSince: "2023-11-12",
    membershipType: "Standard",
    billingStatus: "Overdue",
    totalVisits: 28,
    lastVisit: "2024-01-10",
    membershipValue: 199.99,
    engagementScore: 67,
    avatar: "https://github.com/shoaibux1.png",
    address: {
      street: "654 Wellness Way",
      city: "San Francisco",
      state: "CA",
      zipCode: "94106",
    },
    preferences: {
      notifications: true,
      newsletter: false,
      preferredServices: ["Yoga", "Dance", "Meditation"],
    },
    activity: {
      bookings: 15,
      checkIns: 28,
      purchases: 8,
      utilization: 45,
    },
  },
];

export const membershipTrends = [
  { month: "Aug", totalMembers: 2650, paidMembers: 2010, freeMembers: 640 },
  { month: "Aug W3", totalMembers: 2665, paidMembers: 2018, freeMembers: 647 },
  { month: "Sep", totalMembers: 2698, paidMembers: 2045, freeMembers: 653 },
  { month: "Sep W3", totalMembers: 2716, paidMembers: 2061, freeMembers: 655 },
  { month: "Oct", totalMembers: 2734, paidMembers: 2078, freeMembers: 656 },
  { month: "Oct W3", totalMembers: 2761, paidMembers: 2100, freeMembers: 661 },
  { month: "Nov", totalMembers: 2789, paidMembers: 2123, freeMembers: 666 },
  { month: "Nov W3", totalMembers: 2806, paidMembers: 2134, freeMembers: 672 },
  { month: "Dec", totalMembers: 2823, paidMembers: 2145, freeMembers: 678 },
  { month: "Dec W3", totalMembers: 2835, paidMembers: 2150, freeMembers: 685 },
  { month: "Jan", totalMembers: 2847, paidMembers: 2156, freeMembers: 691 },
];

export const engagementData = [
  { date: "2024-01-09", visits: 145, bookings: 89, utilization: 72 },
  { date: "2024-01-10", visits: 167, bookings: 95, utilization: 78 },
  { date: "2024-01-11", visits: 189, bookings: 102, utilization: 85 },
  { date: "2024-01-12", visits: 156, bookings: 87, utilization: 69 },
  { date: "2024-01-13", visits: 178, bookings: 98, utilization: 82 },
  { date: "2024-01-14", visits: 201, bookings: 112, utilization: 89 },
  { date: "2024-01-15", visits: 223, bookings: 125, utilization: 94 },
];

export const revenueData = [
  { month: "Aug", total: 142500 },
  { month: "Aug W3", total: 144800 },
  { month: "Sep", total: 148200 },
  { month: "Sep W3", total: 149900 },
  { month: "Oct", total: 151800 },
  { month: "Oct W3", total: 153200 },
  { month: "Nov", total: 154600 },
  { month: "Nov W3", total: 153900 },
  { month: "Dec", total: 153200 },
  { month: "Dec W3", total: 155100 },
  { month: "Jan", total: 156780 },
];

export const utilizationData = [
  { date: "2024-01-09", overall: 67 },
  { date: "2024-01-10", overall: 76 },
  { date: "2024-01-11", overall: 77 },
  { date: "2024-01-12", overall: 68 },
  { date: "2024-01-13", overall: 84 },
  { date: "2024-01-14", overall: 82 },
  { date: "2024-01-15", overall: 87 },
];

// Yesterday hourly data - Shows realistic daily patterns
export const yesterdayHourlyData = {
  members: [
    { time: "6 AM", totalMembers: 2847 }, // Same total members throughout day
    { time: "9 AM", totalMembers: 2847 },
    { time: "12 PM", totalMembers: 2847 },
    { time: "3 PM", totalMembers: 2847 },
    { time: "6 PM", totalMembers: 2847 },
    { time: "9 PM", totalMembers: 2847 },
  ],

  revenue: [
    { time: "6 AM", total: 1200 }, // Daily revenue accumulation - realistic daily amounts
    { time: "9 AM", total: 2800 },
    { time: "12 PM", total: 4500 },
    { time: "3 PM", total: 6200 },
    { time: "6 PM", total: 7800 },
    { time: "9 PM", total: 8500 },
  ],

  utilization: [
    { time: "6 AM", overall: 45 },
    { time: "9 AM", overall: 78 },
    { time: "12 PM", overall: 85 },
    { time: "3 PM", overall: 92 },
    { time: "6 PM", overall: 87 },
    { time: "9 PM", overall: 65 },
  ],
};

// Weekly data for Last 7 Days - Shows realistic weekly patterns
export const weeklyData = {
  members: [
    { day: "Mon", totalMembers: 2823 },
    { day: "Tue", totalMembers: 2831 },
    { day: "Wed", totalMembers: 2835 },
    { day: "Thu", totalMembers: 2839 },
    { day: "Fri", totalMembers: 2843 },
    { day: "Sat", totalMembers: 2845 },
    { day: "Sun", totalMembers: 2847 },
  ],

  revenue: [
    { day: "Mon", total: 7200 }, // Daily revenue totals - realistic daily amounts
    { day: "Tue", total: 8100 },
    { day: "Wed", total: 8800 },
    { day: "Thu", total: 9200 },
    { day: "Fri", total: 9800 },
    { day: "Sat", total: 8600 },
    { day: "Sun", total: 7500 },
  ],

  utilization: [
    { day: "Mon", overall: 72 },
    { day: "Tue", overall: 78 },
    { day: "Wed", overall: 81 },
    { day: "Thu", overall: 85 },
    { day: "Fri", overall: 89 },
    { day: "Sat", overall: 87 },
    { day: "Sun", overall: 84 },
  ],
};

// Monthly data for Last 30 Days (weekly intervals) - Shows realistic weekly totals
export const monthlyWeeklyData = {
  members: [
    { week: "Week 1", totalMembers: 2789 },
    { week: "Week 2", totalMembers: 2806 },
    { week: "Week 3", totalMembers: 2823 },
    { week: "Week 4", totalMembers: 2847 },
  ],

  revenue: [
    { week: "Week 1", total: 52400 }, // Weekly revenue totals - realistic weekly amounts
    { week: "Week 2", total: 56200 },
    { week: "Week 3", total: 58800 },
    { week: "Week 4", total: 61200 },
  ],

  utilization: [
    { week: "Week 1", overall: 76 },
    { week: "Week 2", overall: 79 },
    { week: "Week 3", overall: 82 },
    { week: "Week 4", overall: 87 },
  ],
};

// Quarterly data (monthly intervals) - Shows realistic monthly totals
export const quarterlyData = {
  members: [
    { month: "Oct", totalMembers: 2734 },
    { month: "Nov", totalMembers: 2789 },
    { month: "Dec", totalMembers: 2823 },
    { month: "Jan", totalMembers: 2847 },
  ],

  revenue: [
    { month: "Oct", total: 218400 }, // Monthly revenue totals - realistic monthly amounts
    { month: "Nov", total: 234600 },
    { month: "Dec", total: 228200 },
    { month: "Jan", total: 248600 },
  ],

  utilization: [
    { month: "Oct", overall: 74 },
    { month: "Nov", overall: 78 },
    { month: "Dec", overall: 75 },
    { month: "Jan", overall: 87 },
  ],
};

// Yearly data (monthly intervals) - Shows realistic monthly totals over a year
export const yearlyData = {
  members: [
    { month: "Feb", totalMembers: 2456 },
    { month: "Mar", totalMembers: 2489 },
    { month: "Apr", totalMembers: 2523 },
    { month: "May", totalMembers: 2567 },
    { month: "Jun", totalMembers: 2598 },
    { month: "Jul", totalMembers: 2634 },
    { month: "Aug", totalMembers: 2650 },
    { month: "Sep", totalMembers: 2698 },
    { month: "Oct", totalMembers: 2734 },
    { month: "Nov", totalMembers: 2789 },
    { month: "Dec", totalMembers: 2823 },
    { month: "Jan", totalMembers: 2847 },
  ],

  revenue: [
    { month: "Feb", total: 198400 }, // Monthly revenue totals - realistic monthly amounts
    { month: "Mar", total: 212100 },
    { month: "Apr", total: 225800 },
    { month: "May", total: 229200 },
    { month: "Jun", total: 231600 },
    { month: "Jul", total: 224300 },
    { month: "Aug", total: 218500 },
    { month: "Sep", total: 238200 },
    { month: "Oct", total: 241800 },
    { month: "Nov", total: 244600 },
    { month: "Dec", total: 238200 },
    { month: "Jan", total: 248600 },
  ],

  utilization: [
    { month: "Feb", overall: 68 },
    { month: "Mar", overall: 71 },
    { month: "Apr", overall: 73 },
    { month: "May", overall: 76 },
    { month: "Jun", overall: 78 },
    { month: "Jul", overall: 75 },
    { month: "Aug", overall: 72 },
    { month: "Sep", overall: 76 },
    { month: "Oct", overall: 74 },
    { month: "Nov", overall: 78 },
    { month: "Dec", overall: 75 },
    { month: "Jan", overall: 87 },
  ],
};
