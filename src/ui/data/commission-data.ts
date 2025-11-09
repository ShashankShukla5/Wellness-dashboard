// Commission tracking data and business logic for staff commission management

export interface CommissionRule {
  id: string;
  staffRole: string;
  serviceCategory: string;
  commissionType: "percentage" | "flat_rate" | "tiered";
  rate: number; // percentage (0-100) or flat amount
  minAmount?: number; // minimum transaction amount to qualify
  maxAmount?: number; // maximum commission cap
  tieredRates?: {
    threshold: number;
    rate: number;
  }[];
  isActive: boolean;
  effectiveDate: string;
  expiryDate?: string;
}

export interface CommissionTransaction {
  id: string;
  bookingId: string;
  staffId: string;
  staffName: string;
  staffRole: string;
  customerId: string;
  customerName: string;
  serviceId: string;
  serviceName: string;
  upsellId?: string;
  upsellName?: string;
  transactionType: "service" | "upsell" | "product";
  grossAmount: number;
  discountAmount: number;
  netAmount: number;
  commissionRate: number;
  commissionAmount: number;
  commissionRuleId: string;
  transactionDate: string;
  paymentStatus: "pending" | "completed" | "refunded" | "disputed";
  commissionStatus: "pending" | "approved" | "paid" | "disputed";
  payrollPeriod: string; // YYYY-MM format
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StaffMember {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  department: string;
  hireDate: string;
  commissionEligible: boolean;
  avatar?: string;
  isActive: boolean;
}

export interface CommissionPeriod {
  id: string;
  period: string; // YYYY-MM format
  startDate: string;
  endDate: string;
  status: "open" | "closed" | "paid";
  totalCommissions: number;
  staffCount: number;
  closedAt?: string;
  paidAt?: string;
}

// Commission rules for different staff roles and service categories
export const commissionRules: CommissionRule[] = [
  // Spa Therapists
  {
    id: "rule_001",
    staffRole: "spa_therapist",
    serviceCategory: "spa",
    commissionType: "percentage",
    rate: 40, // 40% of service revenue
    minAmount: 50,
    isActive: true,
    effectiveDate: "2024-01-01",
  },
  {
    id: "rule_002",
    staffRole: "spa_therapist",
    serviceCategory: "upsell",
    commissionType: "percentage",
    rate: 25, // 25% of upsell revenue
    minAmount: 10,
    isActive: true,
    effectiveDate: "2024-01-01",
  },

  // Fitness Instructors
  {
    id: "rule_003",
    staffRole: "fitness_instructor",
    serviceCategory: "fitness",
    commissionType: "percentage",
    rate: 35, // 35% of class revenue
    minAmount: 25,
    isActive: true,
    effectiveDate: "2024-01-01",
  },
  {
    id: "rule_004",
    staffRole: "fitness_instructor",
    serviceCategory: "upsell",
    commissionType: "percentage",
    rate: 20, // 20% of upsell revenue
    minAmount: 10,
    isActive: true,
    effectiveDate: "2024-01-01",
  },

  // Front Desk Staff
  {
    id: "rule_005",
    staffRole: "front_desk",
    serviceCategory: "upsell",
    commissionType: "percentage",
    rate: 10, // 10% of upsell revenue for booking upsells
    minAmount: 15,
    isActive: true,
    effectiveDate: "2024-01-01",
  },
  {
    id: "rule_006",
    staffRole: "front_desk",
    serviceCategory: "retail",
    commissionType: "percentage",
    rate: 5, // 5% of retail sales
    minAmount: 20,
    isActive: true,
    effectiveDate: "2024-01-01",
  },

  // Managers (override commissions)
  {
    id: "rule_007",
    staffRole: "manager",
    serviceCategory: "all",
    commissionType: "percentage",
    rate: 2, // 2% override on all department sales
    minAmount: 100,
    isActive: true,
    effectiveDate: "2024-01-01",
  },
];

// Staff members eligible for commissions
export const staffMembers: StaffMember[] = [
  {
    id: "staff_001",
    firstName: "Lisa",
    lastName: "Rodriguez",
    email: "lisa.rodriguez@healthclub.com",
    role: "spa_therapist",
    department: "spa",
    hireDate: "2023-03-15",
    commissionEligible: true,
    avatar: "https://github.com/yusufhilmi.png",
    isActive: true,
  },
  {
    id: "staff_002",
    firstName: "Emma",
    lastName: "Wilson",
    email: "emma.wilson@healthclub.com",
    role: "spa_therapist",
    department: "spa",
    hireDate: "2023-06-01",
    commissionEligible: true,
    avatar: "https://github.com/kdrnp.png",
    isActive: true,
  },
  {
    id: "staff_003",
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@healthclub.com",
    role: "fitness_instructor",
    department: "fitness",
    hireDate: "2023-01-10",
    commissionEligible: true,
    avatar: "https://github.com/yahyabedirhan.png",
    isActive: true,
  },
  {
    id: "staff_004",
    firstName: "David",
    lastName: "Park",
    email: "david.park@healthclub.com",
    role: "fitness_instructor",
    department: "fitness",
    hireDate: "2023-08-20",
    commissionEligible: true,
    avatar: "https://github.com/denizbuyuktas.png",
    isActive: true,
  },
  {
    id: "staff_005",
    firstName: "Sarah",
    lastName: "Mitchell",
    email: "sarah.mitchell@healthclub.com",
    role: "front_desk",
    department: "operations",
    hireDate: "2023-02-14",
    commissionEligible: true,
    avatar: "https://github.com/shoaibux1.png",
    isActive: true,
  },
  {
    id: "staff_006",
    firstName: "Amanda",
    lastName: "Foster",
    email: "amanda.foster@healthclub.com",
    role: "manager",
    department: "spa",
    hireDate: "2022-11-01",
    commissionEligible: true,
    avatar: "https://github.com/polymet-ai.png",
    isActive: true,
  },
];

// Sample commission transactions
export const commissionTransactions: CommissionTransaction[] = [
  {
    id: "comm_001",
    bookingId: "booking_001",
    staffId: "staff_001",
    staffName: "Lisa Rodriguez",
    staffRole: "spa_therapist",
    customerId: "M001",
    customerName: "Sarah Johnson",
    serviceId: "SPA001",
    serviceName: "Deep Tissue Massage",
    transactionType: "service",
    grossAmount: 120,
    discountAmount: 0,
    netAmount: 120,
    commissionRate: 40,
    commissionAmount: 48,
    commissionRuleId: "rule_001",
    transactionDate: "2024-08-27T14:30:00Z",
    paymentStatus: "completed",
    commissionStatus: "approved",
    payrollPeriod: "2024-08",
    createdAt: "2024-08-27T14:35:00Z",
    updatedAt: "2024-08-27T14:35:00Z",
  },
  {
    id: "comm_002",
    bookingId: "booking_001",
    staffId: "staff_001",
    staffName: "Lisa Rodriguez",
    staffRole: "spa_therapist",
    customerId: "M001",
    customerName: "Sarah Johnson",
    serviceId: "SPA001",
    serviceName: "Deep Tissue Massage",
    upsellId: "upsell_001",
    upsellName: "Aromatherapy Add-on",
    transactionType: "upsell",
    grossAmount: 25,
    discountAmount: 0,
    netAmount: 25,
    commissionRate: 25,
    commissionAmount: 6.25,
    commissionRuleId: "rule_002",
    transactionDate: "2024-08-27T14:30:00Z",
    paymentStatus: "completed",
    commissionStatus: "approved",
    payrollPeriod: "2024-08",
    createdAt: "2024-08-27T14:35:00Z",
    updatedAt: "2024-08-27T14:35:00Z",
  },
  {
    id: "comm_003",
    bookingId: "booking_001",
    staffId: "staff_005",
    staffName: "Sarah Mitchell",
    staffRole: "front_desk",
    customerId: "M001",
    customerName: "Sarah Johnson",
    serviceId: "SPA001",
    serviceName: "Deep Tissue Massage",
    upsellId: "upsell_001",
    upsellName: "Aromatherapy Add-on",
    transactionType: "upsell",
    grossAmount: 25,
    discountAmount: 0,
    netAmount: 25,
    commissionRate: 10,
    commissionAmount: 2.5,
    commissionRuleId: "rule_005",
    transactionDate: "2024-08-27T14:30:00Z",
    paymentStatus: "completed",
    commissionStatus: "approved",
    payrollPeriod: "2024-08",
    notes: "Upsell commission for booking staff",
    createdAt: "2024-08-27T14:35:00Z",
    updatedAt: "2024-08-27T14:35:00Z",
  },
  {
    id: "comm_004",
    bookingId: "booking_002",
    staffId: "staff_003",
    staffName: "John Smith",
    staffRole: "fitness_instructor",
    customerId: "M002",
    customerName: "Michael Chen",
    serviceId: "FIT001",
    serviceName: "Personal Training Session",
    transactionType: "service",
    grossAmount: 85,
    discountAmount: 0,
    netAmount: 85,
    commissionRate: 35,
    commissionAmount: 29.75,
    commissionRuleId: "rule_003",
    transactionDate: "2024-08-26T16:00:00Z",
    paymentStatus: "completed",
    commissionStatus: "approved",
    payrollPeriod: "2024-08",
    createdAt: "2024-08-26T16:05:00Z",
    updatedAt: "2024-08-26T16:05:00Z",
  },
  {
    id: "comm_005",
    bookingId: "booking_002",
    staffId: "staff_003",
    staffName: "John Smith",
    staffRole: "fitness_instructor",
    customerId: "M002",
    customerName: "Michael Chen",
    serviceId: "FIT001",
    serviceName: "Personal Training Session",
    upsellId: "upsell_003",
    upsellName: "Protein Shake",
    transactionType: "upsell",
    grossAmount: 12,
    discountAmount: 0,
    netAmount: 12,
    commissionRate: 20,
    commissionAmount: 2.4,
    commissionRuleId: "rule_004",
    transactionDate: "2024-08-26T16:00:00Z",
    paymentStatus: "completed",
    commissionStatus: "approved",
    payrollPeriod: "2024-08",
    createdAt: "2024-08-26T16:05:00Z",
    updatedAt: "2024-08-26T16:05:00Z",
  },
];

// Commission periods
export const commissionPeriods: CommissionPeriod[] = [
  {
    id: "period_001",
    period: "2024-08",
    startDate: "2024-08-01",
    endDate: "2024-08-31",
    status: "open",
    totalCommissions: 1247.85,
    staffCount: 12,
  },
  {
    id: "period_002",
    period: "2024-07",
    startDate: "2024-07-01",
    endDate: "2024-07-31",
    status: "paid",
    totalCommissions: 2156.4,
    staffCount: 11,
    closedAt: "2024-08-01T09:00:00Z",
    paidAt: "2024-08-05T14:30:00Z",
  },
  {
    id: "period_003",
    period: "2024-06",
    startDate: "2024-06-01",
    endDate: "2024-06-30",
    status: "paid",
    totalCommissions: 1987.25,
    staffCount: 10,
    closedAt: "2024-07-01T09:00:00Z",
    paidAt: "2024-07-05T14:30:00Z",
  },
];

// Commission calculation utilities
export const commissionUtils = {
  // Calculate commission for a transaction
  calculateCommission: (
    amount: number,
    staffRole: string,
    serviceCategory: string,
    transactionType: "service" | "upsell" | "product"
  ): { amount: number; rate: number; ruleId: string } | null => {
    // Find applicable commission rule
    const rule = commissionRules.find(
      (r) =>
        r.isActive &&
        r.staffRole === staffRole &&
        (r.serviceCategory === serviceCategory ||
          r.serviceCategory === "all") &&
        (!r.minAmount || amount >= r.minAmount)
    );

    if (!rule) {
      return null;
    }

    let commissionAmount = 0;

    if (rule.commissionType === "percentage") {
      commissionAmount = (amount * rule.rate) / 100;
    } else if (rule.commissionType === "flat_rate") {
      commissionAmount = rule.rate;
    } else if (rule.commissionType === "tiered" && rule.tieredRates) {
      // Find applicable tier
      const tier = rule.tieredRates
        .sort((a, b) => b.threshold - a.threshold)
        .find((t) => amount >= t.threshold);

      if (tier) {
        commissionAmount = (amount * tier.rate) / 100;
      }
    }

    // Apply maximum cap if set
    if (rule.maxAmount && commissionAmount > rule.maxAmount) {
      commissionAmount = rule.maxAmount;
    }

    return {
      amount: Math.round(commissionAmount * 100) / 100, // Round to 2 decimal places
      rate: rule.rate,
      ruleId: rule.id,
    };
  },

  // Create commission transaction
  createCommissionTransaction: (bookingData: {
    bookingId: string;
    staffId: string;
    customerId: string;
    customerName: string;
    serviceId: string;
    serviceName: string;
    upsellId?: string;
    upsellName?: string;
    amount: number;
    discountAmount?: number;
    transactionType: "service" | "upsell" | "product";
  }): CommissionTransaction[] => {
    const staff = staffMembers.find((s) => s.id === bookingData.staffId);
    if (!staff || !staff.commissionEligible) {
      return [];
    }

    const netAmount = bookingData.amount - (bookingData.discountAmount || 0);
    const transactions: CommissionTransaction[] = [];

    // Determine service category based on staff role
    const serviceCategory =
      bookingData.transactionType === "upsell"
        ? "upsell"
        : staff.department === "spa"
          ? "spa"
          : staff.department === "fitness"
            ? "fitness"
            : "retail";

    // Calculate primary staff commission
    const primaryCommission = commissionUtils.calculateCommission(
      netAmount,
      staff.role,
      serviceCategory,
      bookingData.transactionType
    );

    if (primaryCommission) {
      transactions.push({
        id: `comm_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        bookingId: bookingData.bookingId,
        staffId: staff.id,
        staffName: `${staff.firstName} ${staff.lastName}`,
        staffRole: staff.role,
        customerId: bookingData.customerId,
        customerName: bookingData.customerName,
        serviceId: bookingData.serviceId,
        serviceName: bookingData.serviceName,
        upsellId: bookingData.upsellId,
        upsellName: bookingData.upsellName,
        transactionType: bookingData.transactionType,
        grossAmount: bookingData.amount,
        discountAmount: bookingData.discountAmount || 0,
        netAmount,
        commissionRate: primaryCommission.rate,
        commissionAmount: primaryCommission.amount,
        commissionRuleId: primaryCommission.ruleId,
        transactionDate: new Date().toISOString(),
        paymentStatus: "completed",
        commissionStatus: "pending",
        payrollPeriod: new Date().toISOString().slice(0, 7), // YYYY-MM
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }

    // Calculate manager override commissions
    const managers = staffMembers.filter(
      (s) =>
        s.role === "manager" && s.department === staff.department && s.isActive
    );

    managers.forEach((manager) => {
      const managerCommission = commissionUtils.calculateCommission(
        netAmount,
        manager.role,
        "all",
        bookingData.transactionType
      );

      if (managerCommission) {
        transactions.push({
          id: `comm_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          bookingId: bookingData.bookingId,
          staffId: manager.id,
          staffName: `${manager.firstName} ${manager.lastName}`,
          staffRole: manager.role,
          customerId: bookingData.customerId,
          customerName: bookingData.customerName,
          serviceId: bookingData.serviceId,
          serviceName: bookingData.serviceName,
          upsellId: bookingData.upsellId,
          upsellName: bookingData.upsellName,
          transactionType: bookingData.transactionType,
          grossAmount: bookingData.amount,
          discountAmount: bookingData.discountAmount || 0,
          netAmount,
          commissionRate: managerCommission.rate,
          commissionAmount: managerCommission.amount,
          commissionRuleId: managerCommission.ruleId,
          transactionDate: new Date().toISOString(),
          paymentStatus: "completed",
          commissionStatus: "pending",
          payrollPeriod: new Date().toISOString().slice(0, 7), // YYYY-MM
          notes: "Manager override commission",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }
    });

    return transactions;
  },

  // Get staff commission summary for a period
  getStaffCommissionSummary: (staffId: string, period: string) => {
    const transactions = commissionTransactions.filter(
      (t) => t.staffId === staffId && t.payrollPeriod === period
    );

    const totalCommissions = transactions.reduce(
      (sum, t) => sum + t.commissionAmount,
      0
    );
    const serviceCommissions = transactions
      .filter((t) => t.transactionType === "service")
      .reduce((sum, t) => sum + t.commissionAmount, 0);
    const upsellCommissions = transactions
      .filter((t) => t.transactionType === "upsell")
      .reduce((sum, t) => sum + t.commissionAmount, 0);
    const productCommissions = transactions
      .filter((t) => t.transactionType === "product")
      .reduce((sum, t) => sum + t.commissionAmount, 0);

    return {
      totalCommissions,
      serviceCommissions,
      upsellCommissions,
      productCommissions,
      transactionCount: transactions.length,
      transactions,
    };
  },

  // Get all staff commissions for a period (manager view)
  getAllStaffCommissions: (period: string) => {
    const transactions = commissionTransactions.filter(
      (t) => t.payrollPeriod === period
    );

    const staffSummaries = staffMembers
      .filter((s) => s.commissionEligible && s.isActive)
      .map((staff) => {
        const staffTransactions = transactions.filter(
          (t) => t.staffId === staff.id
        );
        const totalCommissions = staffTransactions.reduce(
          (sum, t) => sum + t.commissionAmount,
          0
        );

        return {
          staff,
          totalCommissions,
          transactionCount: staffTransactions.length,
          transactions: staffTransactions,
        };
      })
      .filter((summary) => summary.totalCommissions > 0)
      .sort((a, b) => b.totalCommissions - a.totalCommissions);

    return {
      staffSummaries,
      totalCommissions: staffSummaries.reduce(
        (sum, s) => sum + s.totalCommissions,
        0
      ),
      totalTransactions: transactions.length,
    };
  },

  // Format currency
  formatCurrency: (amount: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  },

  // Format period
  formatPeriod: (period: string): string => {
    const [year, month] = period.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long" });
  },
};

// Track commission for a transaction (simplified API for components)
export const trackCommission = (data: {
  staffId: string;
  type: "service" | "upsell" | "product";
  amount: number;
  bookingId: string;
  serviceId: string;
  serviceName: string;
  memberId: string;
  memberName: string;
  upsellId?: string;
  upsellName?: string;
}) => {
  // In a real application, this would make an API call
  // For demo purposes, we'll just log the commission tracking
  console.log("Commission tracked:", {
    ...data,
    timestamp: new Date().toISOString(),
  });

  // Create commission transactions using the utility
  const transactions = commissionUtils.createCommissionTransaction({
    bookingId: data.bookingId,
    staffId: data.staffId,
    customerId: data.memberId,
    customerName: data.memberName,
    serviceId: data.serviceId,
    serviceName: data.serviceName,
    upsellId: data.upsellId,
    upsellName: data.upsellName,
    amount: data.amount,
    transactionType: data.type,
  });

  // In real app, save to database
  commissionTransactions.push(...transactions);

  return transactions;
};

// Export current user (for demo purposes)
export const currentUser = staffMembers[4]; // Sarah Mitchell (Front Desk)
