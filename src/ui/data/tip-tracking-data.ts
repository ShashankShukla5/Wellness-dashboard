// Tip tracking data for practitioners
export interface TipTransaction {
  id: string;
  practitioner_id: string;
  practitioner_name: string;
  booking_id: string;
  member_id: string;
  member_name: string;
  service_name: string;
  tip_amount: number;
  payment_method: string;
  payment_details?: any;
  created_at: string;
  receipt_sent: {
    email: boolean;
    sms: boolean;
    print: boolean;
  };
  status: "processed" | "pending" | "failed";
}

export interface PractitionerTipSummary {
  practitioner_id: string;
  practitioner_name: string;
  department: string;
  today_tips: number;
  week_tips: number;
  month_tips: number;
  total_tips: number;
  tip_count_today: number;
  tip_count_week: number;
  tip_count_month: number;
  average_tip: number;
  last_tip_date?: string;
}

// Mock tip transactions for today
export const todayTipTransactions: TipTransaction[] = [
  {
    id: "tip_001",
    practitioner_id: "prac_001",
    practitioner_name: "Sarah Martinez",
    booking_id: "apt_009",
    member_id: "mem_009",
    member_name: "Thomas Wilson",
    service_name: "Swedish Massage",
    tip_amount: 19.0,
    payment_method: "card_on_file",
    payment_details: { cardId: "card_001", last4: "4242" },
    created_at: "2024-01-15T11:45:00Z",
    receipt_sent: { email: true, sms: false, print: true },
    status: "processed",
  },
  {
    id: "tip_002",
    practitioner_id: "prac_002",
    practitioner_name: "David Park",
    booking_id: "apt_004",
    member_id: "mem_004",
    member_name: "Jennifer Adams",
    service_name: "Aromatherapy Enhancement",
    tip_amount: 5.0,
    payment_method: "cash",
    payment_details: { received: "25.00", change: "0.00" },
    created_at: "2024-01-15T10:45:00Z",
    receipt_sent: { email: true, sms: true, print: false },
    status: "processed",
  },
];

// Practitioner tip summaries
export const practitionerTipSummaries: PractitionerTipSummary[] = [
  {
    practitioner_id: "prac_001",
    practitioner_name: "Sarah Martinez",
    department: "Spa",
    today_tips: 19.0,
    week_tips: 145.5,
    month_tips: 587.25,
    total_tips: 2340.75,
    tip_count_today: 1,
    tip_count_week: 8,
    tip_count_month: 32,
    average_tip: 18.17,
    last_tip_date: "2024-01-15T11:45:00Z",
  },
  {
    practitioner_id: "prac_002",
    practitioner_name: "David Park",
    department: "Fitness",
    today_tips: 5.0,
    week_tips: 78.5,
    month_tips: 312.0,
    total_tips: 1456.5,
    tip_count_today: 1,
    tip_count_week: 6,
    tip_count_month: 24,
    average_tip: 13.0,
    last_tip_date: "2024-01-15T10:45:00Z",
  },
  {
    practitioner_id: "prac_003",
    practitioner_name: "John Smith",
    department: "Fitness",
    today_tips: 0,
    week_tips: 92.0,
    month_tips: 368.75,
    total_tips: 1823.25,
    tip_count_today: 0,
    tip_count_week: 5,
    tip_count_month: 21,
    average_tip: 17.56,
    last_tip_date: "2024-01-14T16:30:00Z",
  },
  {
    practitioner_id: "prac_004",
    practitioner_name: "Sophie Chen",
    department: "Spa",
    today_tips: 0,
    week_tips: 156.75,
    month_tips: 623.5,
    total_tips: 2891.0,
    tip_count_today: 0,
    tip_count_week: 7,
    tip_count_month: 28,
    average_tip: 22.26,
    last_tip_date: "2024-01-14T14:15:00Z",
  },
];

// Helper functions
export const addTipTransaction = (tipDetails: {
  practitioner_name: string;
  booking_id: string;
  member_id: string;
  member_name: string;
  service_name: string;
  tip_amount: number;
  payment_method: string;
  payment_details?: any;
  receipt_sent: {
    email: boolean;
    sms: boolean;
    print: boolean;
  };
}): TipTransaction => {
  const newTip: TipTransaction = {
    id: `tip_${Date.now()}`,
    practitioner_id: `prac_${Math.random().toString(36).substr(2, 9)}`,
    practitioner_name: tipDetails.practitioner_name,
    booking_id: tipDetails.booking_id,
    member_id: tipDetails.member_id,
    member_name: tipDetails.member_name,
    service_name: tipDetails.service_name,
    tip_amount: tipDetails.tip_amount,
    payment_method: tipDetails.payment_method,
    payment_details: tipDetails.payment_details,
    created_at: new Date().toISOString(),
    receipt_sent: tipDetails.receipt_sent,
    status: "processed",
  };

  // Add to today's transactions
  todayTipTransactions.push(newTip);

  // Update practitioner summary
  updatePractitionerTipSummary(newTip);

  return newTip;
};

export const updatePractitionerTipSummary = (
  tipTransaction: TipTransaction
) => {
  const existingSummary = practitionerTipSummaries.find(
    (summary) => summary.practitioner_name === tipTransaction.practitioner_name
  );

  if (existingSummary) {
    existingSummary.today_tips += tipTransaction.tip_amount;
    existingSummary.week_tips += tipTransaction.tip_amount;
    existingSummary.month_tips += tipTransaction.tip_amount;
    existingSummary.total_tips += tipTransaction.tip_amount;
    existingSummary.tip_count_today += 1;
    existingSummary.tip_count_week += 1;
    existingSummary.tip_count_month += 1;
    existingSummary.average_tip =
      existingSummary.total_tips / (existingSummary.tip_count_month || 1);
    existingSummary.last_tip_date = tipTransaction.created_at;
  } else {
    // Create new summary for new practitioner
    const newSummary: PractitionerTipSummary = {
      practitioner_id: tipTransaction.practitioner_id,
      practitioner_name: tipTransaction.practitioner_name,
      department: "Unknown", // Would be determined from practitioner data
      today_tips: tipTransaction.tip_amount,
      week_tips: tipTransaction.tip_amount,
      month_tips: tipTransaction.tip_amount,
      total_tips: tipTransaction.tip_amount,
      tip_count_today: 1,
      tip_count_week: 1,
      tip_count_month: 1,
      average_tip: tipTransaction.tip_amount,
      last_tip_date: tipTransaction.created_at,
    };
    practitionerTipSummaries.push(newSummary);
  }
};

export const getTipsByPractitioner = (
  practitionerName: string
): TipTransaction[] => {
  return todayTipTransactions.filter(
    (tip) => tip.practitioner_name === practitionerName
  );
};

export const getTipsByDate = (date: string): TipTransaction[] => {
  return todayTipTransactions.filter((tip) => tip.created_at.startsWith(date));
};

export const getTotalTipsToday = (): number => {
  return todayTipTransactions.reduce((total, tip) => total + tip.tip_amount, 0);
};

export const getPractitionerTipSummary = (
  practitionerName: string
): PractitionerTipSummary | undefined => {
  return practitionerTipSummaries.find(
    (summary) => summary.practitioner_name === practitionerName
  );
};
