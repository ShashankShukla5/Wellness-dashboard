import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DollarSignIcon,
  TrendingUpIcon,
  CalendarIcon,
  DownloadIcon,
  StarIcon,
  ShoppingCartIcon,
  CreditCardIcon,
  ClockIcon,
  UserIcon,
} from "lucide-react";
import {
  currentUser,
  commissionUtils,
  commissionPeriods,
  type CommissionTransaction,
} from "@/ui/data/commission-data";

interface StaffCommissionViewProps {
  staffId?: string;
  className?: string;
}

export default function StaffCommissionView({
  staffId = currentUser.id,
  className,
}: StaffCommissionViewProps) {
  const [selectedPeriod, setSelectedPeriod] = useState(
    new Date().toISOString().slice(0, 7) // Current month
  );
  const [activeTab, setActiveTab] = useState("overview");

  // Get commission data for selected period
  const commissionSummary = commissionUtils.getStaffCommissionSummary(
    staffId,
    selectedPeriod
  );

  // Get available periods (last 12 months)
  const availablePeriods = Array.from({ length: 12 }, (_, i) => {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    return date.toISOString().slice(0, 7);
  });

  // Calculate period comparison
  const previousPeriod = (() => {
    const [year, month] = selectedPeriod.split("-").map(Number);
    const prevDate = new Date(year, month - 2); // -2 because month is 0-indexed and we want previous month
    return prevDate.toISOString().slice(0, 7);
  })();

  const previousSummary = commissionUtils.getStaffCommissionSummary(
    staffId,
    previousPeriod
  );

  const periodChange =
    commissionSummary.totalCommissions - previousSummary.totalCommissions;
  const periodChangePercent =
    previousSummary.totalCommissions > 0
      ? (periodChange / previousSummary.totalCommissions) * 100
      : 0;

  // Group transactions by type for better visualization
  const transactionsByType = {
    service: commissionSummary.transactions.filter(
      (t) => t.transactionType === "service"
    ),
    upsell: commissionSummary.transactions.filter(
      (t) => t.transactionType === "upsell"
    ),
    product: commissionSummary.transactions.filter(
      (t) => t.transactionType === "product"
    ),
  };

  const handleExport = () => {
    // Generate CSV export
    const csvData = [
      [
        "Date",
        "Customer",
        "Service",
        "Type",
        "Amount",
        "Commission Rate",
        "Commission Earned",
      ],

      ...commissionSummary.transactions.map((t) => [
        new Date(t.transactionDate).toLocaleDateString(),
        t.customerName,
        t.upsellName ? `${t.serviceName} + ${t.upsellName}` : t.serviceName,
        t.transactionType,
        commissionUtils.formatCurrency(t.netAmount),
        `${t.commissionRate}%`,
        commissionUtils.formatCurrency(t.commissionAmount),
      ]),
    ];

    const csvContent = csvData.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `commissions-${selectedPeriod}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "service":
        return <StarIcon className="w-4 h-4" />;

      case "upsell":
        return <ShoppingCartIcon className="w-4 h-4" />;

      case "product":
        return <CreditCardIcon className="w-4 h-4" />;

      default:
        return <DollarSignIcon className="w-4 h-4" />;
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case "service":
        return "text-blue-600 bg-blue-50 border-blue-200";
      case "upsell":
        return "text-green-600 bg-green-50 border-green-200";
      case "product":
        return "text-purple-600 bg-purple-50 border-purple-200";
      default:
        return "text-slate-600 bg-slate-50 border-slate-200";
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold theme-text-primary">My Commissions</h1>
          <p className="text-slate-600 mt-1">
            Track your earnings and commission history
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-48 theme-text-primary">
              <CalendarIcon className="w-4 h-4 mr-2" />

              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {availablePeriods.map((period) => (
                <SelectItem key={period} value={period}>
                  {commissionUtils.formatPeriod(period)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            disabled={commissionSummary.transactions.length === 0}
          >
            <DownloadIcon className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-green-800">
              Total Commissions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">
              {commissionUtils.formatCurrency(
                commissionSummary.totalCommissions
              )}
            </div>
            {periodChange !== 0 && (
              <div
                className={`flex items-center space-x-1 mt-2 text-sm ${
                  periodChange > 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                <TrendingUpIcon
                  className={`w-3 h-3 ${periodChange < 0 ? "rotate-180" : ""}`}
                />

                <span>
                  {periodChange > 0 ? "+" : ""}
                  {periodChangePercent.toFixed(1)}% from last month
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Service Commissions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">
              {commissionUtils.formatCurrency(
                commissionSummary.serviceCommissions
              )}
            </div>
            <div className="text-sm text-slate-500 mt-2">
              {transactionsByType.service.length} transactions
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Upsell Commissions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">
              {commissionUtils.formatCurrency(
                commissionSummary.upsellCommissions
              )}
            </div>
            <div className="text-sm text-slate-500 mt-2">
              {transactionsByType.upsell.length} upsells
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Total Transactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">
              {commissionSummary.transactionCount}
            </div>
            <div className="text-sm text-slate-500 mt-2">This period</div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed View */}
      <Card>
        <CardHeader>
          <CardTitle>Commission Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="upsells">Upsells</TabsTrigger>
              <TabsTrigger value="all">All Transactions</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Service Breakdown */}
                <div className="space-y-3">
                  <h3 className="font-medium text-slate-900">
                    Service Commissions
                  </h3>
                  <div className="space-y-2">
                    {transactionsByType.service.length > 0 ? (
                      transactionsByType.service
                        .slice(0, 3)
                        .map((transaction) => (
                          <div
                            key={transaction.id}
                            className="flex items-center justify-between p-2 bg-blue-50 rounded"
                          >
                            <div className="flex-1">
                              <div className="text-sm font-medium text-slate-900">
                                {transaction.serviceName}
                              </div>
                              <div className="text-xs text-slate-600">
                                {new Date(
                                  transaction.transactionDate
                                ).toLocaleDateString()}
                              </div>
                            </div>
                            <div className="text-sm font-medium text-blue-600">
                              {commissionUtils.formatCurrency(
                                transaction.commissionAmount
                              )}
                            </div>
                          </div>
                        ))
                    ) : (
                      <div className="text-sm text-slate-500 text-center py-4">
                        No service commissions this period
                      </div>
                    )}
                  </div>
                </div>

                {/* Upsell Breakdown */}
                <div className="space-y-3">
                  <h3 className="font-medium text-slate-900">
                    Upsell Commissions
                  </h3>
                  <div className="space-y-2">
                    {transactionsByType.upsell.length > 0 ? (
                      transactionsByType.upsell
                        .slice(0, 3)
                        .map((transaction) => (
                          <div
                            key={transaction.id}
                            className="flex items-center justify-between p-2 bg-green-50 rounded"
                          >
                            <div className="flex-1">
                              <div className="text-sm font-medium text-slate-900">
                                {transaction.upsellName}
                              </div>
                              <div className="text-xs text-slate-600">
                                {new Date(
                                  transaction.transactionDate
                                ).toLocaleDateString()}
                              </div>
                            </div>
                            <div className="text-sm font-medium text-green-600">
                              {commissionUtils.formatCurrency(
                                transaction.commissionAmount
                              )}
                            </div>
                          </div>
                        ))
                    ) : (
                      <div className="text-sm text-slate-500 text-center py-4">
                        No upsell commissions this period
                      </div>
                    )}
                  </div>
                </div>

                {/* Top Customers */}
                <div className="space-y-3">
                  <h3 className="font-medium text-slate-900">Top Customers</h3>
                  <div className="space-y-2">
                    {(() => {
                      const customerCommissions =
                        commissionSummary.transactions.reduce(
                          (acc, t) => {
                            acc[t.customerId] =
                              (acc[t.customerId] || 0) + t.commissionAmount;
                            return acc;
                          },
                          {} as Record<string, number>
                        );

                      const topCustomers = Object.entries(customerCommissions)
                        .sort(([, a], [, b]) => b - a)
                        .slice(0, 3);

                      return topCustomers.length > 0 ? (
                        topCustomers.map(([customerId, total]) => {
                          const transaction =
                            commissionSummary.transactions.find(
                              (t) => t.customerId === customerId
                            );
                          return (
                            <div
                              key={customerId}
                              className="flex items-center justify-between p-2 bg-slate-50 rounded"
                            >
                              <div className="flex items-center space-x-2">
                                <UserIcon className="w-4 h-4 text-slate-400" />

                                <div className="text-sm font-medium text-slate-900">
                                  {transaction?.customerName}
                                </div>
                              </div>
                              <div className="text-sm font-medium text-slate-600">
                                {commissionUtils.formatCurrency(total)}
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="text-sm text-slate-500 text-center py-4">
                          No customer data this period
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="services" className="mt-6">
              <TransactionList
                transactions={transactionsByType.service}
                emptyMessage="No service commissions this period"
              />
            </TabsContent>

            <TabsContent value="upsells" className="mt-6">
              <TransactionList
                transactions={transactionsByType.upsell}
                emptyMessage="No upsell commissions this period"
              />
            </TabsContent>

            <TabsContent value="all" className="mt-6">
              <TransactionList
                transactions={commissionSummary.transactions}
                emptyMessage="No commission transactions this period"
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

// Transaction List Component
interface TransactionListProps {
  transactions: CommissionTransaction[];
  emptyMessage: string;
}

function TransactionList({ transactions, emptyMessage }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <DollarSignIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />

        <h3 className="text-lg font-medium text-slate-900 mb-2">
          No Transactions
        </h3>
        <p className="text-slate-600">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {transactions.map((transaction) => (
        <Card
          key={transaction.id}
          className="hover:shadow-md transition-shadow"
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div
                  className={`p-2 rounded-full border ${getTransactionColor(transaction.transactionType)}`}
                >
                  {getTransactionIcon(transaction.transactionType)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-medium text-slate-900">
                      {transaction.upsellName
                        ? `${transaction.serviceName} + ${transaction.upsellName}`
                        : transaction.serviceName}
                    </h4>
                    <Badge variant="secondary" className="text-xs capitalize">
                      {transaction.transactionType}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-slate-600">
                    <div className="flex items-center space-x-1">
                      <UserIcon className="w-3 h-3" />

                      <span>{transaction.customerName}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <ClockIcon className="w-3 h-3" />

                      <span>
                        {new Date(
                          transaction.transactionDate
                        ).toLocaleDateString()}
                      </span>
                    </div>
                    <div>
                      {transaction.commissionRate}% of{" "}
                      {commissionUtils.formatCurrency(transaction.netAmount)}
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-slate-900">
                  {commissionUtils.formatCurrency(transaction.commissionAmount)}
                </div>
                <Badge
                  variant={
                    transaction.commissionStatus === "paid"
                      ? "default"
                      : "secondary"
                  }
                  className="text-xs"
                >
                  {transaction.commissionStatus}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  function getTransactionIcon(type: string) {
    switch (type) {
      case "service":
        return <StarIcon className="w-4 h-4" />;

      case "upsell":
        return <ShoppingCartIcon className="w-4 h-4" />;

      case "product":
        return <CreditCardIcon className="w-4 h-4" />;

      default:
        return <DollarSignIcon className="w-4 h-4" />;
    }
  }

  function getTransactionColor(type: string) {
    switch (type) {
      case "service":
        return "text-blue-600 bg-blue-50 border-blue-200";
      case "upsell":
        return "text-green-600 bg-green-50 border-green-200";
      case "product":
        return "text-purple-600 bg-purple-50 border-purple-200";
      default:
        return "text-slate-600 bg-slate-50 border-slate-200";
    }
  }
}
