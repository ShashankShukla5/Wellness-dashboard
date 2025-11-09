export interface Service {
  id: string;
  name: string;
  department: "Spa" | "Fitness" | "Events";
  duration: number; // in minutes
  price: number;
  tags: string[];
  description: string;
  capacity: number;
  practitioner?: string;
  needsAttention?: boolean;
  attentionReason?: string;
}

export interface LineItem {
  id: string;
  booking_id: string;
  kind: "service" | "add_on" | "product";
  name: string;
  category?: string;
  practitioner?: string;
  duration_minutes?: number;
  unit_price: number;
  discount_amount: number;
  final_price: number;
  tax_code?: string;
  status: "unpaid" | "paid";
  quantity: number;
  created_at?: string;
  updated_at?: string;
}

export interface PaymentSummary {
  subtotal: number;
  discount_total: number;
  tax_total: number;
  paid_total: number;
  unpaid_total: number;
  balance_due: number;
}

export interface Booking {
  id: string;
  memberId: string;
  memberName: string;
  memberAvatar?: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  duration: number;
  status: "Confirmed" | "Pending" | "Cancelled" | "Completed" | "No Show";
  practitioner: string;
  notes?: string;
  price: number;
  department: "Spa" | "Fitness" | "Events";
  lineItems?: LineItem[];
  paymentSummary?: PaymentSummary;
}

export interface BookingStats {
  totalBookings: number;
  todayBookings: number;
  totalRevenue: number;
  avgBookingValue: number;
  utilizationRate: number;
  trend: {
    bookings: number;
    revenue: number;
    utilization: number;
  };
}

export const bookingStats: BookingStats = {
  totalBookings: 1247,
  todayBookings: 89,
  totalRevenue: 156780.5,
  avgBookingValue: 125.75,
  utilizationRate: 78.5,
  trend: {
    bookings: 15.2,
    revenue: 22.8,
    utilization: 5.3,
  },
};

export const services: Service[] = [
  {
    id: "S001",
    name: "Deep Tissue Massage",
    department: "Spa",
    duration: 60,
    price: 120,
    tags: ["Relaxation", "Therapeutic", "Popular"],
    description: "Intensive massage targeting deep muscle layers",
    capacity: 1,
    practitioner: "Sarah Martinez",
    needsAttention: false,
  },
  {
    id: "S002",
    name: "Hot Stone Therapy",
    department: "Spa",
    duration: 90,
    price: 180,
    tags: ["Premium", "Relaxation"],
    description: "Heated stone massage for ultimate relaxation",
    capacity: 1,
    practitioner: "Maria Rodriguez",
    needsAttention: true,
    attentionReason: "Low booking rate this month",
  },
  {
    id: "S003",
    name: "Personal Training",
    department: "Fitness",
    duration: 45,
    price: 85,
    tags: ["1-on-1", "Fitness", "Popular"],
    description: "Personalized fitness coaching session",
    capacity: 1,
    practitioner: "Mike Johnson",
    needsAttention: false,
  },
  {
    id: "S004",
    name: "Group Yoga",
    department: "Fitness",
    duration: 60,
    price: 25,
    tags: ["Group", "Mindfulness", "Beginner Friendly"],
    description: "Relaxing group yoga session",
    capacity: 20,
    practitioner: "Lisa Chen",
    needsAttention: false,
  },
  {
    id: "S005",
    name: "HIIT Class",
    department: "Fitness",
    duration: 45,
    price: 30,
    tags: ["High Intensity", "Group", "Cardio"],
    description: "High-intensity interval training",
    capacity: 15,
    practitioner: "David Thompson",
    needsAttention: true,
    attentionReason: "Equipment maintenance required",
  },
  {
    id: "S006",
    name: "Wellness Workshop",
    department: "Events",
    duration: 120,
    price: 45,
    tags: ["Educational", "Group", "Nutrition"],
    description: "Monthly wellness and nutrition workshop",
    capacity: 30,
    practitioner: "Dr. Emily Watson",
    needsAttention: false,
  },
];

export const todayBookings: Booking[] = [
  {
    id: "B001",
    memberId: "M001",
    memberName: "Sarah Johnson",
    serviceId: "S001",
    serviceName: "Deep Tissue Massage",
    date: "2024-01-15",
    time: "09:00",
    duration: 60,
    status: "Confirmed",
    practitioner: "Sarah Martinez",
    price: 120,
    department: "Spa",
  },
  {
    id: "B002",
    memberId: "M002",
    memberName: "Michael Chen",
    serviceId: "S003",
    serviceName: "Personal Training",
    date: "2024-01-15",
    time: "10:30",
    duration: 45,
    status: "Confirmed",
    practitioner: "Mike Johnson",
    price: 85,
    department: "Fitness",
  },
  {
    id: "B003",
    memberId: "M004",
    memberName: "David Thompson",
    serviceId: "S004",
    serviceName: "Group Yoga",
    date: "2024-01-15",
    time: "18:00",
    duration: 60,
    status: "Confirmed",
    practitioner: "Lisa Chen",
    price: 25,
    department: "Fitness",
  },
  {
    id: "B004",
    memberId: "M005",
    memberName: "Lisa Wang",
    serviceId: "S005",
    serviceName: "HIIT Class",
    date: "2024-01-15",
    time: "19:30",
    duration: 45,
    status: "Pending",
    practitioner: "David Thompson",
    price: 30,
    department: "Fitness",
  },
];

// Extended booking data for the bookings listing page
export const allBookings: Booking[] = [
  {
    id: "B001",
    memberId: "M001",
    memberName: "Sarah Johnson",
    memberAvatar: "https://github.com/yusufhilmi.png",
    serviceId: "S001",
    serviceName: "Deep Tissue Massage",
    date: "2024-01-15",
    time: "09:00",
    duration: 60,
    status: "Confirmed",
    practitioner: "Sarah Martinez",
    price: 120,
    department: "Spa",
    notes: "Regular client, prefers firm pressure",
  },
  {
    id: "B002",
    memberId: "M002",
    memberName: "Michael Chen",
    memberAvatar: "https://github.com/kdrnp.png",
    serviceId: "S003",
    serviceName: "Personal Training",
    date: "2024-01-15",
    time: "10:30",
    duration: 45,
    status: "Confirmed",
    practitioner: "Mike Johnson",
    price: 85,
    department: "Fitness",
  },
  {
    id: "B003",
    memberId: "M004",
    memberName: "David Thompson",
    memberAvatar: "https://github.com/yahyabedirhan.png",
    serviceId: "S004",
    serviceName: "Group Yoga",
    date: "2024-01-15",
    time: "18:00",
    duration: 60,
    status: "Confirmed",
    practitioner: "Lisa Chen",
    price: 25,
    department: "Fitness",
  },
  {
    id: "B004",
    memberId: "M005",
    memberName: "Lisa Wang",
    memberAvatar: "https://github.com/denizbuyuktas.png",
    serviceId: "S005",
    serviceName: "HIIT Class",
    date: "2024-01-15",
    time: "19:30",
    duration: 45,
    status: "Pending",
    practitioner: "David Thompson",
    price: 30,
    department: "Fitness",
  },
  {
    id: "B005",
    memberId: "M006",
    memberName: "Amanda Richards",
    memberAvatar: "https://github.com/shoaibux1.png",
    serviceId: "S002",
    serviceName: "Hot Stone Therapy",
    date: "2024-01-14",
    time: "14:00",
    duration: 90,
    status: "Completed",
    practitioner: "Maria Rodriguez",
    price: 180,
    department: "Spa",
  },
  {
    id: "B006",
    memberId: "M007",
    memberName: "John Carter",
    memberAvatar: "https://github.com/yusufhilmi.png",
    serviceId: "S003",
    serviceName: "Personal Training",
    date: "2024-01-14",
    time: "16:30",
    duration: 45,
    status: "No Show",
    practitioner: "Mike Johnson",
    price: 85,
    department: "Fitness",
  },
  {
    id: "B007",
    memberId: "M008",
    memberName: "Rachel Adams",
    memberAvatar: "https://github.com/kdrnp.png",
    serviceId: "S006",
    serviceName: "Wellness Workshop",
    date: "2024-01-13",
    time: "10:00",
    duration: 120,
    status: "Completed",
    practitioner: "Dr. Emily Watson",
    price: 45,
    department: "Events",
  },
  {
    id: "B008",
    memberId: "M009",
    memberName: "Michael Smith",
    memberAvatar: "https://github.com/yahyabedirhan.png",
    serviceId: "S001",
    serviceName: "Deep Tissue Massage",
    date: "2024-01-13",
    time: "11:00",
    duration: 60,
    status: "Completed",
    practitioner: "Sarah Martinez",
    price: 120,
    department: "Spa",
  },
  {
    id: "B009",
    memberId: "M010",
    memberName: "Emma Wilson",
    memberAvatar: "https://github.com/denizbuyuktas.png",
    serviceId: "S004",
    serviceName: "Group Yoga",
    date: "2024-01-12",
    time: "18:00",
    duration: 60,
    status: "Completed",
    practitioner: "Lisa Chen",
    price: 25,
    department: "Fitness",
  },
  {
    id: "B010",
    memberId: "M011",
    memberName: "David Harris",
    memberAvatar: "https://github.com/shoaibux1.png",
    serviceId: "S005",
    serviceName: "HIIT Class",
    date: "2024-01-12",
    time: "07:00",
    duration: 45,
    status: "Completed",
    practitioner: "David Thompson",
    price: 30,
    department: "Fitness",
  },
  {
    id: "B011",
    memberId: "M012",
    memberName: "Olivia Cooper",
    memberAvatar: "https://github.com/yusufhilmi.png",
    serviceId: "S002",
    serviceName: "Hot Stone Therapy",
    date: "2024-01-11",
    time: "15:30",
    duration: 90,
    status: "Cancelled",
    practitioner: "Maria Rodriguez",
    price: 180,
    department: "Spa",
    notes: "Client cancelled due to illness",
  },
  {
    id: "B012",
    memberId: "M013",
    memberName: "Ahmed Khan",
    memberAvatar: "https://github.com/kdrnp.png",
    serviceId: "S003",
    serviceName: "Personal Training",
    date: "2024-01-11",
    time: "08:00",
    duration: 45,
    status: "Completed",
    practitioner: "Mike Johnson",
    price: 85,
    department: "Fitness",
  },
  {
    id: "B013",
    memberId: "M014",
    memberName: "Daniel Foster",
    memberAvatar: "https://github.com/yahyabedirhan.png",
    serviceId: "S006",
    serviceName: "Wellness Workshop",
    date: "2024-01-10",
    time: "14:00",
    duration: 120,
    status: "Completed",
    practitioner: "Dr. Emily Watson",
    price: 45,
    department: "Events",
  },
  {
    id: "B014",
    memberId: "M015",
    memberName: "Sophie Turner",
    memberAvatar: "https://github.com/denizbuyuktas.png",
    serviceId: "S001",
    serviceName: "Deep Tissue Massage",
    date: "2024-01-16",
    time: "10:00",
    duration: 60,
    status: "Confirmed",
    practitioner: "Sarah Martinez",
    price: 120,
    department: "Spa",
  },
  {
    id: "B015",
    memberId: "M016",
    memberName: "James Wilson",
    memberAvatar: "https://github.com/shoaibux1.png",
    serviceId: "S004",
    serviceName: "Group Yoga",
    date: "2024-01-16",
    time: "18:00",
    duration: 60,
    status: "Confirmed",
    practitioner: "Lisa Chen",
    price: 25,
    department: "Fitness",
  },
];

export const revenueData = [
  { month: "Aug", total: 142500, spa: 65000, fitness: 52000, events: 25500 },
  { month: "Sep", total: 148200, spa: 68500, fitness: 54200, events: 25500 },
  { month: "Oct", total: 151800, spa: 70200, fitness: 55800, events: 25800 },
  { month: "Nov", total: 154600, spa: 71800, fitness: 57000, events: 25800 },
  { month: "Dec", total: 153200, spa: 70500, fitness: 56200, events: 26500 },
  { month: "Jan", total: 156780, spa: 72300, fitness: 57980, events: 26500 },
];

export const utilizationData = [
  { date: "2024-01-09", spa: 85, fitness: 72, events: 45, overall: 67 },
  { date: "2024-01-10", spa: 78, fitness: 89, events: 60, overall: 76 },
  { date: "2024-01-11", spa: 92, fitness: 85, events: 55, overall: 77 },
  { date: "2024-01-12", spa: 88, fitness: 76, events: 40, overall: 68 },
  { date: "2024-01-13", spa: 95, fitness: 92, events: 65, overall: 84 },
  { date: "2024-01-14", spa: 89, fitness: 88, events: 70, overall: 82 },
  { date: "2024-01-15", spa: 91, fitness: 94, events: 75, overall: 87 },
];

// Sample line items for demonstration
export const sampleLineItems: LineItem[] = [
  {
    id: "line_001",
    booking_id: "B001",
    kind: "service",
    name: "Deep Tissue Massage",
    category: "spa",
    practitioner: "Sarah Martinez",
    duration_minutes: 60,
    unit_price: 120,
    discount_amount: 0,
    final_price: 120,
    status: "paid",
    quantity: 1,
  },
  {
    id: "line_002",
    booking_id: "B001",
    kind: "add_on",
    name: "Aromatherapy Enhancement",
    category: "spa",
    unit_price: 25,
    discount_amount: 0,
    final_price: 25,
    status: "unpaid",
    quantity: 1,
  },
];

// Helper functions for line item management
export const calculatePaymentSummary = (
  lineItems: LineItem[]
): PaymentSummary => {
  return lineItems.reduce(
    (summary, item) => {
      const itemSubtotal = item.unit_price * item.quantity;
      const itemDiscount = item.discount_amount * item.quantity;
      const itemFinal = item.final_price * item.quantity;
      const itemTax = Math.max(0, itemFinal - itemSubtotal + itemDiscount);

      return {
        subtotal: summary.subtotal + itemSubtotal,
        discount_total: summary.discount_total + itemDiscount,
        tax_total: summary.tax_total + itemTax,
        paid_total:
          summary.paid_total + (item.status === "paid" ? itemFinal : 0),
        unpaid_total:
          summary.unpaid_total + (item.status === "unpaid" ? itemFinal : 0),
        balance_due:
          summary.balance_due + (item.status === "unpaid" ? itemFinal : 0),
      };
    },
    {
      subtotal: 0,
      discount_total: 0,
      tax_total: 0,
      paid_total: 0,
      unpaid_total: 0,
      balance_due: 0,
    }
  );
};

export const createLineItem = (
  data: Partial<LineItem> & {
    booking_id: string;
    name: string;
    unit_price: number;
  }
): LineItem => {
  const id = `line_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  return {
    id,
    booking_id: data.booking_id,
    kind: data.kind || "add_on",
    name: data.name,
    category: data.category,
    practitioner: data.practitioner,
    duration_minutes: data.duration_minutes,
    unit_price: data.unit_price,
    discount_amount: data.discount_amount || 0,
    final_price:
      data.final_price || data.unit_price - (data.discount_amount || 0),
    tax_code: data.tax_code,
    status: data.status || "unpaid",
    quantity: data.quantity || 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
};
