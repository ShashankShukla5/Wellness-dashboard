// Financial metrics and summary data
export const financeMetrics = {
  pendingPayouts: {
    value: 4600,
    change: 12.5,
    period: "vs last week",
  },
  paidThisMonth: {
    value: 36550,
    change: 8.3,
    period: "vs last month",
  },
  totalThisMonth: {
    value: 41150,
    change: 15.2,
    period: "vs last month",
  },
  lastMonth: {
    value: 38900,
    change: -2.1,
    period: "vs previous month",
  },
};

// Payment provider configurations
export const paymentProviders = [
  {
    id: "stripe",
    name: "Stripe",
    type: "Payment Processor",
    status: "active",
    accountId: "acct_1234567890",
    isDefault: true,
  },
  {
    id: "square",
    name: "Square",
    type: "Payment Processor",
    status: "active",
    accountId: "sq_1234567890",
    isDefault: false,
  },
];

// Payment transaction statuses
export const transactionStatusConfig = {
  paid: {
    label: "Paid",
    color: "bg-green-100 text-green-800 border-green-200",
  },
  pending: {
    label: "Pending Payout",
    color: "bg-amber-100 text-amber-800 border-amber-200",
  },
  processing: {
    label: "Processing",
    color: "bg-blue-100 text-blue-800 border-blue-200",
  },
  failed: {
    label: "Failed",
    color: "bg-red-100 text-red-800 border-red-200",
  },
};

// Sample payment transactions data
export const paymentTransactions = [
  {
    id: "txn_001",
    date: "2024-01-15",
    status: "paid",
    description: "Stripe Batch Payout - Week 2",
    account: "Stripe Connect",
    payoutValue: 12450,
    notes: "Weekly payout for member bookings and services",
    provider: "stripe",
    transactionId: "po_1234567890",
    transferDate: "2024-01-15",
    fees: 125.5,
  },
  {
    id: "txn_002",
    date: "2024-01-14",
    status: "pending",
    description: "Daily Revenue Collection",
    account: "Stripe Connect",
    payoutValue: 2850,
    notes: "Spa services and fitness classes",
    provider: "stripe",
    transactionId: "po_1234567891",
    transferDate: null,
    fees: 28.5,
  },
  {
    id: "txn_003",
    date: "2024-01-13",
    status: "paid",
    description: "Membership Renewals Batch",
    account: "Stripe Connect",
    payoutValue: 8900,
    notes: "Monthly membership renewals",
    provider: "stripe",
    transactionId: "po_1234567892",
    transferDate: "2024-01-13",
    fees: 89.0,
  },
  {
    id: "txn_004",
    date: "2024-01-12",
    status: "pending",
    description: "Event Booking Revenue",
    account: "Stripe Connect",
    payoutValue: 1750,
    notes: "Wellness workshop and group events",
    provider: "stripe",
    transactionId: "po_1234567893",
    transferDate: null,
    fees: 17.5,
  },
  {
    id: "txn_005",
    date: "2024-01-11",
    status: "paid",
    description: "Stripe Batch Payout - Week 1",
    account: "Stripe Connect",
    payoutValue: 15200,
    notes: "Weekly payout including personal training sessions",
    provider: "stripe",
    transactionId: "po_1234567894",
    transferDate: "2024-01-11",
    fees: 152.0,
  },
  {
    id: "txn_006",
    date: "2024-01-10",
    status: "paid",
    description: "Retail Product Sales",
    account: "Stripe Connect",
    payoutValue: 3420,
    notes: "Supplements, apparel, and wellness products",
    provider: "stripe",
    transactionId: "po_1234567895",
    transferDate: "2024-01-10",
    fees: 34.2,
  },
  {
    id: "txn_007",
    date: "2024-01-09",
    status: "processing",
    description: "Square Daily Settlement",
    account: "Square",
    payoutValue: 1890,
    notes: "In-person POS transactions",
    provider: "square",
    transactionId: "sq_1234567890",
    transferDate: null,
    fees: 18.9,
  },
  {
    id: "txn_008",
    date: "2024-01-08",
    status: "paid",
    description: "Corporate Membership Batch",
    account: "Stripe Connect",
    payoutValue: 12500,
    notes: "Corporate wellness program memberships",
    provider: "stripe",
    transactionId: "po_1234567896",
    transferDate: "2024-01-08",
    fees: 125.0,
  },
];

// Filter options for transactions
export const statusFilters = [
  { value: "all", label: "All Statuses" },
  { value: "paid", label: "Paid" },
  { value: "pending", label: "Pending Payout" },
  { value: "processing", label: "Processing" },
  { value: "failed", label: "Failed" },
];

export const providerFilters = [
  { value: "all", label: "All Providers" },
  { value: "stripe", label: "Stripe" },
  { value: "square", label: "Square" },
];

// Helper functions
export const getTransactionsByStatus = (status: string) => {
  if (status === "all") return paymentTransactions;
  return paymentTransactions.filter(
    (transaction) => transaction.status === status
  );
};

export const getTransactionsByProvider = (provider: string) => {
  if (provider === "all") return paymentTransactions;
  return paymentTransactions.filter(
    (transaction) => transaction.provider === provider
  );
};

export const getTotalPayoutValue = (
  transactions: typeof paymentTransactions
) => {
  return transactions.reduce(
    (sum, transaction) => sum + transaction.payoutValue,
    0
  );
};

export const getTotalFees = (transactions: typeof paymentTransactions) => {
  return transactions.reduce((sum, transaction) => sum + transaction.fees, 0);
};
