import { useState, useMemo } from "react";
import FinanceMetrics from "@/ui/components/finance-metrics";
import FinanceSearchFilter from "@/ui/components/finance-search-filter";
import FinanceTransactionsTable from "@/ui/components/finance-transactions-table";
import {
  financeMetrics,
  paymentTransactions,
  statusFilters,
  providerFilters,
  getTransactionsByStatus,
  getTransactionsByProvider,
} from "@/ui/data/finance-data";

export default function Finance() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedProvider, setSelectedProvider] = useState("all");
  const [dateRange, setDateRange] = useState<{ from: string; to: string }>({
    from: "",
    to: "",
  });

  // Filter transactions based on search and filters
  const filteredTransactions = useMemo(() => {
    let filtered = paymentTransactions;

    // Apply status filter
    if (selectedStatus !== "all") {
      filtered = getTransactionsByStatus(selectedStatus);
    }

    // Apply provider filter
    if (selectedProvider !== "all") {
      filtered = filtered.filter(
        (transaction) => transaction.provider === selectedProvider
      );
    }

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (transaction) =>
          transaction.description.toLowerCase().includes(query) ||
          transaction.account.toLowerCase().includes(query) ||
          transaction.notes.toLowerCase().includes(query) ||
          transaction.transactionId.toLowerCase().includes(query)
      );
    }

    // Apply date range filter
    if (dateRange.from || dateRange.to) {
      filtered = filtered.filter((transaction) => {
        const transactionDate = new Date(transaction.date);
        const fromDate = dateRange.from ? new Date(dateRange.from) : null;
        const toDate = dateRange.to ? new Date(dateRange.to) : null;

        if (fromDate && toDate) {
          return transactionDate >= fromDate && transactionDate <= toDate;
        } else if (fromDate) {
          return transactionDate >= fromDate;
        } else if (toDate) {
          return transactionDate <= toDate;
        }
        return true;
      });
    }

    return filtered;
  }, [searchQuery, selectedStatus, selectedProvider, dateRange]);

  const handleViewDetails = (transactionId: string) => {
    console.log("View transaction details:", transactionId);
    // In a real app, this would navigate to a detailed view or open a modal
  };

  const handleCopyTransactionId = (transactionId: string) => {
    console.log("Transaction ID copied:", transactionId);
    // In a real app, this might show a toast notification
  };

  return (
    <div className="space-y-6">
      {/* Finance Metrics - Dashboard Style KPI Bar */}
      <FinanceMetrics metrics={financeMetrics} />

      {/* Search and Filters */}
      <FinanceSearchFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        selectedProvider={selectedProvider}
        onProviderChange={setSelectedProvider}
        statusFilters={statusFilters}
        providerFilters={providerFilters}
        totalResults={filteredTransactions.length}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
      />

      {/* Transactions Table */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Payment Transactions
            </h2>
            <p className="text-sm text-gray-600 mt-1 font-medium">
              Note: Payments received ≠ payouts transferred. Shows summary per
              payout event, not per booking.
            </p>
          </div>
        </div>

        <FinanceTransactionsTable
          transactions={filteredTransactions}
          onViewDetails={handleViewDetails}
          onCopyTransactionId={handleCopyTransactionId}
        />
      </div>
    </div>
  );
}
