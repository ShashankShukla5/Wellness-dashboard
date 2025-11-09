import { useState } from "react";
import {
  ChevronUpIcon,
  ChevronDownIcon,
  ExternalLinkIcon,
  CopyIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { transactionStatusConfig } from "@/ui/data/finance-data";

interface PaymentTransaction {
  id: string;
  date: string;
  status: string;
  description: string;
  account: string;
  payoutValue: number;
  notes: string;
  provider: string;
  transactionId: string;
  transferDate: string | null;
  fees: number;
}

interface FinanceTransactionsTableProps {
  transactions: PaymentTransaction[];
  onViewDetails?: (transactionId: string) => void;
  onCopyTransactionId?: (transactionId: string) => void;
}

type SortField = "date" | "description" | "account" | "payoutValue" | "status";
type SortDirection = "asc" | "desc";

export default function FinanceTransactionsTable({
  transactions,
  onViewDetails,
  onCopyTransactionId,
}: FinanceTransactionsTableProps) {
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const sortedTransactions = [...transactions].sort((a, b) => {
    let aValue: any = a[sortField];
    let bValue: any = b[sortField];

    // Handle date sorting
    if (sortField === "date") {
      aValue = new Date(aValue).getTime();
      bValue = new Date(bValue).getTime();
    }

    // Handle numeric sorting
    if (sortField === "payoutValue") {
      aValue = Number(aValue);
      bValue = Number(bValue);
    }

    // Handle string sorting
    if (typeof aValue === "string") {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }

    if (sortDirection === "asc") {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const SortableHeader = ({
    field,
    children,
  }: {
    field: SortField;
    children: React.ReactNode;
  }) => (
    <th
      className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-50 transition-colors"
      onClick={() => handleSort(field)}
    >
      <div className="flex items-center space-x-1">
        <span>{children}</span>
        <div className="flex flex-col">
          <ChevronUpIcon
            className={`w-3 h-3 ${
              sortField === field && sortDirection === "asc"
                ? "text-indigo-600"
                : "text-gray-300"
            }`}
          />

          <ChevronDownIcon
            className={`w-3 h-3 -mt-1 ${
              sortField === field && sortDirection === "desc"
                ? "text-indigo-600"
                : "text-gray-300"
            }`}
          />
        </div>
      </div>
    </th>
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    onCopyTransactionId?.(text);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <SortableHeader field="date">Date</SortableHeader>
              <SortableHeader field="status">Status</SortableHeader>
              <SortableHeader field="description">Description</SortableHeader>
              <SortableHeader field="account">Account</SortableHeader>
              <SortableHeader field="payoutValue">Payout Value</SortableHeader>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Notes
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedTransactions.map((transaction, index) => (
              <tr
                key={transaction.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {formatDate(transaction.date)}
                  </div>
                  {transaction.transferDate && (
                    <div className="text-xs text-gray-500">
                      Transferred: {formatDate(transaction.transferDate)}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {transaction.status === "paid" && (
                    <Badge className="bg-green-100 text-green-800 border-green-200">
                      Paid
                    </Badge>
                  )}
                  {transaction.status === "pending" && (
                    <Badge className="bg-amber-100 text-amber-800 border-amber-200">
                      Pending
                    </Badge>
                  )}
                  {transaction.status === "processing" && (
                    <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                      Processing
                    </Badge>
                  )}
                  {transaction.status === "failed" && (
                    <Badge className="bg-red-100 text-red-800 border-red-200">
                      Failed
                    </Badge>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">
                    {transaction.description}
                  </div>
                  <div className="text-xs text-gray-500 flex items-center space-x-2 mt-1">
                    <span>ID: {transaction.transactionId}</span>
                    <button
                      onClick={() => copyToClipboard(transaction.transactionId)}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                      title="Copy transaction ID"
                    >
                      <CopyIcon className="w-3 h-3" />
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {transaction.account}
                  </div>
                  <div className="text-xs text-gray-500 capitalize">
                    {transaction.provider}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="text-sm font-semibold text-gray-900">
                    ${transaction.payoutValue.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500">
                    Fee: ${transaction.fees.toFixed(2)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-600 max-w-xs truncate">
                    {transaction.notes}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewDetails?.(transaction.id)}
                    className="h-8 px-3 text-xs hover:bg-gray-100 text-indigo-600 hover:text-indigo-700"
                  >
                    <ExternalLinkIcon className="w-3 h-3 mr-1" />
                    View
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {transactions.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-2">
            <svg
              className="w-12 h-12 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-sm font-medium text-gray-900 mb-1">
            No transactions found
          </h3>
          <p className="text-sm text-gray-500">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  );
}
