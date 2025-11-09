import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DollarSignIcon,
  DownloadIcon,
  SearchIcon,
  FilterIcon,
  UsersIcon,
  TrendingUpIcon,
  CalendarIcon,
  UserIcon,
  StarIcon,
  ShoppingCartIcon,
  CreditCardIcon,
  EyeIcon,
  MoreHorizontalIcon,
} from "lucide-react";
import {
  commissionUtils,
  staffMembers,
  commissionPeriods,
  type StaffMember,
} from "@/ui/data/commission-data";

interface CommissionReportProps {
  className?: string;
}

export default function CommissionReport({ className }: CommissionReportProps) {
  const [selectedPeriod, setSelectedPeriod] = useState(
    new Date().toISOString().slice(0, 7) // Current month
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedRole, setSelectedRole] = useState("all");
  const [activeTab, setActiveTab] = useState("overview");

  // Get commission data for selected period
  const allStaffCommissions =
    commissionUtils.getAllStaffCommissions(selectedPeriod);

  // Filter staff based on search and filters
  const filteredStaffSummaries = allStaffCommissions.staffSummaries.filter(
    (summary) => {
      const staff = summary.staff;
      const matchesSearch =
        searchQuery === "" ||
        `${staff.firstName} ${staff.lastName}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        staff.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        staff.role.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDepartment =
        selectedDepartment === "all" || staff.department === selectedDepartment;

      const matchesRole = selectedRole === "all" || staff.role === selectedRole;

      return matchesSearch && matchesDepartment && matchesRole;
    }
  );

  // Calculate filtered totals
  const filteredTotals = {
    totalCommissions: filteredStaffSummaries.reduce(
      (sum, s) => sum + s.totalCommissions,
      0
    ),
    totalTransactions: filteredStaffSummaries.reduce(
      (sum, s) => sum + s.transactionCount,
      0
    ),
    staffCount: filteredStaffSummaries.length,
  };

  // Get available periods (last 12 months)
  const availablePeriods = Array.from({ length: 12 }, (_, i) => {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    return date.toISOString().slice(0, 7);
  });

  // Get unique departments and roles
  const departments = [...new Set(staffMembers.map((s) => s.department))];
  const roles = [...new Set(staffMembers.map((s) => s.role))];

  const handleExportAll = () => {
    // Generate comprehensive CSV export
    const csvData = [
      [
        "Staff Name",
        "Role",
        "Department",
        "Total Commissions",
        "Service Commissions",
        "Upsell Commissions",
        "Transaction Count",
        "Email",
      ],

      ...filteredStaffSummaries.map((summary) => {
        const serviceCommissions = summary.transactions
          .filter((t) => t.transactionType === "service")
          .reduce((sum, t) => sum + t.commissionAmount, 0);
        const upsellCommissions = summary.transactions
          .filter((t) => t.transactionType === "upsell")
          .reduce((sum, t) => sum + t.commissionAmount, 0);

        return [
          `${summary.staff.firstName} ${summary.staff.lastName}`,
          summary.staff.role.replace("_", " "),
          summary.staff.department,
          commissionUtils.formatCurrency(summary.totalCommissions),
          commissionUtils.formatCurrency(serviceCommissions),
          commissionUtils.formatCurrency(upsellCommissions),
          summary.transactionCount.toString(),
          summary.staff.email,
        ];
      }),
    ];

    const csvContent = csvData.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `commission-report-${selectedPeriod}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportStaff = (staffId: string) => {
    const summary = commissionUtils.getStaffCommissionSummary(
      staffId,
      selectedPeriod
    );
    const staff = staffMembers.find((s) => s.id === staffId);

    if (!staff) return;

    const csvData = [
      [
        "Date",
        "Customer",
        "Service",
        "Type",
        "Amount",
        "Commission Rate",
        "Commission Earned",
        "Status",
      ],

      ...summary.transactions.map((t) => [
        new Date(t.transactionDate).toLocaleDateString(),
        t.customerName,
        t.upsellName ? `${t.serviceName} + ${t.upsellName}` : t.serviceName,
        t.transactionType,
        commissionUtils.formatCurrency(t.netAmount),
        `${t.commissionRate}%`,
        commissionUtils.formatCurrency(t.commissionAmount),
        t.commissionStatus,
      ]),
    ];

    const csvContent = csvData.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${staff.firstName}-${staff.lastName}-commissions-${selectedPeriod}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "service":
        return <StarIcon className="w-4 h-4 text-blue-600" />;

      case "upsell":
        return <ShoppingCartIcon className="w-4 h-4 text-green-600" />;

      case "product":
        return <CreditCardIcon className="w-4 h-4 text-purple-600" />;

      default:
        return <DollarSignIcon className="w-4 h-4 text-slate-600" />;
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Commission Reports
          </h1>
          <p className="text-slate-600 mt-1">
            Manage staff commissions and track performance
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-48">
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
            onClick={handleExportAll}
            disabled={filteredStaffSummaries.length === 0}
          >
            <DownloadIcon className="w-4 h-4 mr-2" />
            Export All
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
              {commissionUtils.formatCurrency(filteredTotals.totalCommissions)}
            </div>
            <div className="text-sm text-green-600 mt-2">
              {commissionUtils.formatPeriod(selectedPeriod)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Staff Members
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">
              {filteredTotals.staffCount}
            </div>
            <div className="text-sm text-slate-500 mt-2">
              Earning commissions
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
              {filteredTotals.totalTransactions}
            </div>
            <div className="text-sm text-slate-500 mt-2">
              Commission eligible
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Average per Staff
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">
              {filteredTotals.staffCount > 0
                ? commissionUtils.formatCurrency(
                    filteredTotals.totalCommissions / filteredTotals.staffCount
                  )
                : "$0"}
            </div>
            <div className="text-sm text-slate-500 mt-2">This period</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

              <Input
                placeholder="Search staff by name, email, or role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select
              value={selectedDepartment}
              onValueChange={setSelectedDepartment}
            >
              <SelectTrigger className="w-full md:w-48">
                <FilterIcon className="w-4 h-4 mr-2" />

                <SelectValue placeholder="All Departments" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map((dept) => (
                  <SelectItem key={dept} value={dept}>
                    {dept.charAt(0).toUpperCase() + dept.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="w-full md:w-48">
                <UsersIcon className="w-4 h-4 mr-2" />

                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                {roles.map((role) => (
                  <SelectItem key={role} value={role}>
                    {role.replace("_", " ").charAt(0).toUpperCase() +
                      role.replace("_", " ").slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Detailed View */}
      <Card>
        <CardHeader>
          <CardTitle>Staff Commission Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="overview">Staff Overview</TabsTrigger>
              <TabsTrigger value="transactions">All Transactions</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4 mt-6">
              {filteredStaffSummaries.length > 0 ? (
                <div className="space-y-4">
                  {filteredStaffSummaries.map((summary) => (
                    <Card
                      key={summary.staff.id}
                      className="hover:shadow-md transition-shadow"
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center overflow-hidden border-2 border-indigo-200">
                              {summary.staff.avatar ? (
                                <img
                                  src={summary.staff.avatar}
                                  alt={`${summary.staff.firstName} ${summary.staff.lastName}`}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <UserIcon className="w-6 h-6 text-indigo-600" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <h3 className="font-semibold text-slate-900">
                                  {summary.staff.firstName}{" "}
                                  {summary.staff.lastName}
                                </h3>
                                <Badge
                                  variant="secondary"
                                  className="text-xs capitalize"
                                >
                                  {summary.staff.role.replace("_", " ")}
                                </Badge>
                                <Badge
                                  variant="outline"
                                  className="text-xs capitalize"
                                >
                                  {summary.staff.department}
                                </Badge>
                              </div>
                              <div className="flex items-center space-x-4 text-sm text-slate-600">
                                <span>{summary.staff.email}</span>
                                <span>
                                  {summary.transactionCount} transactions
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="text-right">
                              <div className="text-xl font-bold text-slate-900">
                                {commissionUtils.formatCurrency(
                                  summary.totalCommissions
                                )}
                              </div>
                              <div className="text-sm text-slate-500">
                                Total earned
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                  handleExportStaff(summary.staff.id)
                                }
                              >
                                <DownloadIcon className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>

                        {/* Commission Breakdown */}
                        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-200">
                          <div className="text-center">
                            <div className="text-lg font-semibold text-blue-600">
                              {commissionUtils.formatCurrency(
                                summary.transactions
                                  .filter(
                                    (t) => t.transactionType === "service"
                                  )
                                  .reduce(
                                    (sum, t) => sum + t.commissionAmount,
                                    0
                                  )
                              )}
                            </div>
                            <div className="text-xs text-slate-600">
                              Services
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-semibold text-green-600">
                              {commissionUtils.formatCurrency(
                                summary.transactions
                                  .filter((t) => t.transactionType === "upsell")
                                  .reduce(
                                    (sum, t) => sum + t.commissionAmount,
                                    0
                                  )
                              )}
                            </div>
                            <div className="text-xs text-slate-600">
                              Upsells
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-semibold text-purple-600">
                              {commissionUtils.formatCurrency(
                                summary.transactions
                                  .filter(
                                    (t) => t.transactionType === "product"
                                  )
                                  .reduce(
                                    (sum, t) => sum + t.commissionAmount,
                                    0
                                  )
                              )}
                            </div>
                            <div className="text-xs text-slate-600">
                              Products
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <UsersIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />

                  <h3 className="text-lg font-medium text-slate-900 mb-2">
                    No Staff Found
                  </h3>
                  <p className="text-slate-600">
                    No staff members match your current filters for this period.
                  </p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="transactions" className="mt-6">
              {(() => {
                const allTransactions = filteredStaffSummaries
                  .flatMap((summary) => summary.transactions)
                  .sort(
                    (a, b) =>
                      new Date(b.transactionDate).getTime() -
                      new Date(a.transactionDate).getTime()
                  );

                return allTransactions.length > 0 ? (
                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Staff Member</TableHead>
                          <TableHead>Customer</TableHead>
                          <TableHead>Service</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead className="text-right">Amount</TableHead>
                          <TableHead className="text-right">
                            Commission
                          </TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {allTransactions.slice(0, 50).map((transaction) => (
                          <TableRow key={transaction.id}>
                            <TableCell>
                              <div className="font-medium">
                                {transaction.staffName}
                              </div>
                              <div className="text-xs text-slate-500">
                                {transaction.staffRole.replace("_", " ")}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="font-medium">
                                {transaction.customerName}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="font-medium">
                                {transaction.upsellName
                                  ? `${transaction.serviceName} + ${transaction.upsellName}`
                                  : transaction.serviceName}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-1">
                                {getTransactionIcon(
                                  transaction.transactionType
                                )}
                                <span className="capitalize text-sm">
                                  {transaction.transactionType}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              {new Date(
                                transaction.transactionDate
                              ).toLocaleDateString()}
                            </TableCell>
                            <TableCell className="text-right">
                              {commissionUtils.formatCurrency(
                                transaction.netAmount
                              )}
                            </TableCell>
                            <TableCell className="text-right font-medium">
                              {commissionUtils.formatCurrency(
                                transaction.commissionAmount
                              )}
                              <div className="text-xs text-slate-500">
                                {transaction.commissionRate}%
                              </div>
                            </TableCell>
                            <TableCell>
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
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    {allTransactions.length > 50 && (
                      <div className="p-4 text-center text-sm text-slate-600 border-t">
                        Showing first 50 transactions. Export for complete data.
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <DollarSignIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />

                    <h3 className="text-lg font-medium text-slate-900 mb-2">
                      No Transactions
                    </h3>
                    <p className="text-slate-600">
                      No commission transactions found for the selected period
                      and filters.
                    </p>
                  </div>
                );
              })()}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
