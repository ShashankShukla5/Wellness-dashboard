import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowLeftIcon,
  MoreHorizontalIcon,
  EditIcon,
  MailIcon,
  StickyNoteIcon,
  PhoneIcon,
  MapPinIcon,
  CalendarIcon,
  CreditCardIcon,
  TrendingUpIcon,
  ActivityIcon,
  DollarSignIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  DumbbellIcon,
  HeartHandshakeIcon,
  DownloadIcon,
  RefreshCwIcon,
  EyeIcon,
  MoreVerticalIcon,
  ExternalLinkIcon,
  PlusIcon,
} from "lucide-react";
import type { Member } from "@/ui/data/member-data";
import GuidedBookingModal from "@/ui/components/guided-booking-modal";

interface MemberContactCardProps {
  member: Member;
  onBack: () => void;
  onEdit?: (member: Member) => void;
  onSendEmail?: (member: Member) => void;
  onAddNote?: (member: Member) => void;
  onNewBooking?: (booking: any) => void;
}

const getStatusConfig = (status: string) => {
  switch (status) {
    case "Paid":
      return {
        variant: "default" as const,
        className: "bg-green-50 text-green-700 border-green-200",
        label: "Active",
      };
    case "Suspended":
      return {
        variant: "secondary" as const,
        className: "bg-amber-50 text-amber-700 border-amber-200",
        label: "Suspended",
      };
    case "Cancelled":
      return {
        variant: "destructive" as const,
        className: "bg-red-50 text-red-700 border-red-200",
        label: "Cancelled",
      };
    case "Overdue":
      return {
        variant: "secondary" as const,
        className: "bg-amber-50 text-amber-700 border-amber-200",
        label: "Outstanding",
      };
    default:
      return {
        variant: "outline" as const,
        className: "bg-slate-50 text-slate-600 border-slate-200",
        label: "Inactive",
      };
  }
};

const getMembershipTypeConfig = (type: string) => {
  switch (type) {
    case "Premium":
      return {
        className: "bg-indigo-50 text-indigo-700 border-indigo-200",
        label: "Global",
      };
    case "Standard":
      return {
        className: "bg-blue-50 text-blue-700 border-blue-200",
        label: "Local",
      };
    case "Basic":
      return {
        className: "bg-slate-50 text-slate-600 border-slate-200",
        label: "Individual",
      };
    default:
      return {
        className: "bg-slate-50 text-slate-600 border-slate-200",
        label: type,
      };
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const calculateMembershipExpiry = (memberSince: string) => {
  const startDate = new Date(memberSince);
  const expiryDate = new Date(startDate);
  expiryDate.setFullYear(expiryDate.getFullYear() + 1);
  return expiryDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getInitials = (firstName: string, lastName: string) => {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
};

// Mock payment history data with comprehensive details
const mockPaymentHistory = [
  {
    id: "INV-2024-001",
    date: "2024-01-15",
    amount: 299.99,
    status: "Paid" as const,
    paymentType: "card" as const,
    description: "Monthly Premium Membership",
    paidDate: "2024-01-15",
  },
  {
    id: "INV-2024-002",
    date: "2024-01-10",
    amount: 85.0,
    status: "Paid" as const,
    paymentType: "card" as const,
    description: "Personal Training Session",
    paidDate: "2024-01-10",
  },
  {
    id: "INV-2023-156",
    date: "2023-12-15",
    amount: 299.99,
    status: "Paid" as const,
    paymentType: "account" as const,
    description: "Monthly Premium Membership",
    paidDate: "2023-12-15",
  },
  {
    id: "INV-2023-145",
    date: "2023-12-08",
    amount: 120.0,
    status: "Paid" as const,
    paymentType: "cash" as const,
    description: "Deep Tissue Massage",
    paidDate: "2023-12-08",
  },
  {
    id: "INV-2023-134",
    date: "2023-11-15",
    amount: 299.99,
    status: "Paid" as const,
    paymentType: "card" as const,
    description: "Monthly Premium Membership",
    paidDate: "2023-11-15",
  },
  {
    id: "INV-2023-123",
    date: "2023-11-02",
    amount: 45.99,
    status: "Pending" as const,
    paymentType: "card" as const,
    description: "Protein Supplement",
    paidDate: null,
  },
  {
    id: "INV-2023-112",
    date: "2023-10-28",
    amount: 75.0,
    status: "Failed" as const,
    paymentType: "card" as const,
    description: "Yoga Class Package",
    paidDate: null,
  },
];

const mockActivityHistory = [
  {
    id: "ACT-001",
    date: "2024-01-15",
    type: "fitness",
    activity: "Personal Training Session",
    practitioner: "John Smith",
    duration: "60 min",
  },
  {
    id: "ACT-002",
    date: "2024-01-14",
    type: "treatment",
    activity: "Deep Tissue Massage",
    practitioner: "Lisa Rodriguez",
    duration: "90 min",
  },
  {
    id: "ACT-003",
    date: "2024-01-12",
    type: "fitness",
    activity: "Yoga Class",
    practitioner: "Emma Wilson",
    duration: "75 min",
  },
  {
    id: "ACT-004",
    date: "2024-01-10",
    type: "treatment",
    activity: "Aromatherapy Session",
    practitioner: "Maria Garcia",
    duration: "60 min",
  },
  {
    id: "ACT-005",
    date: "2024-01-08",
    type: "fitness",
    activity: "CrossFit Training",
    practitioner: "Mike Johnson",
    duration: "45 min",
  },
];

// Calculate member LTV and comparison
const calculateMemberLTV = (member: Member) => {
  const monthsActive = Math.floor(
    (new Date().getTime() - new Date(member.memberSince).getTime()) /
      (1000 * 60 * 60 * 24 * 30)
  );
  const totalSpend =
    member.membershipValue * monthsActive + member.activity.purchases * 45; // Assuming avg purchase of $45
  const monthlySpend = totalSpend / Math.max(monthsActive, 1);
  const projectedLTV = monthlySpend * 24; // 2-year projection

  // Mock LTV trend data (last 6 months)
  const ltvTrend = [
    projectedLTV * 0.7,
    projectedLTV * 0.8,
    projectedLTV * 0.85,
    projectedLTV * 0.9,
    projectedLTV * 0.95,
    projectedLTV,
  ];

  // Determine LTV category based on engagement score and spending
  let ltvCategory = "Average";
  if (member.engagementScore > 85 && monthlySpend > 200) {
    ltvCategory = "High";
  } else if (member.engagementScore < 60 || monthlySpend < 100) {
    ltvCategory = "Low";
  }

  return {
    current: projectedLTV,
    totalSpend,
    monthlySpend,
    category: ltvCategory,
    trend: ltvTrend,
  };
};

const mockBookingHistory = [
  {
    id: "BK-001",
    date: "2024-01-15",
    time: "10:00 AM",
    service: "Personal Training",
    practitioner: "John Smith",
    location: "Main Gym",
    status: "Completed",
  },
  {
    id: "BK-002",
    date: "2024-01-12",
    time: "2:00 PM",
    service: "Yoga Class",
    practitioner: "Emma Wilson",
    location: "Studio A",
    status: "Completed",
  },
  {
    id: "BK-003",
    date: "2024-01-10",
    time: "6:00 PM",
    service: "Massage Therapy",
    practitioner: "Lisa Rodriguez",
    location: "Spa",
    status: "Completed",
  },
];

export default function MemberContactCard({
  member,
  onBack,
  onEdit,
  onSendEmail,
  onAddNote,
  onNewBooking,
}: MemberContactCardProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const statusConfig = getStatusConfig(member.billingStatus);
  const membershipConfig = getMembershipTypeConfig(member.membershipType);
  const membershipExpiry = calculateMembershipExpiry(member.memberSince);
  const memberLTV = calculateMemberLTV(member);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={onBack}
          className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl"
        >
          <ArrowLeftIcon className="w-4 h-4 mr-2" />
          Back to Members
        </Button>

        <div className="flex items-center space-x-3">
          <Button
            onClick={() => setIsBookingModalOpen(true)}
            size="sm"
            className="bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 rounded-xl font-semibold h-9 shadow-lg shadow-indigo-600/25"
          >
            <PlusIcon className="w-4 h-4 mr-2" />
            New Booking
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="rounded-xl">
                <MoreHorizontalIcon className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => onEdit?.(member)}>
                <EditIcon className="w-4 h-4 mr-2" />
                Edit Member
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSendEmail?.(member)}>
                <MailIcon className="w-4 h-4 mr-2" />
                Send Email
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onAddNote?.(member)}>
                <StickyNoteIcon className="w-4 h-4 mr-2" />
                Add Note
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Member Profile Card */}
      <Card className="border-slate-200/60 shadow-sm">
        <CardContent className="p-8">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-6">
              <Avatar className="w-20 h-20 ring-4 ring-slate-100">
                <AvatarImage
                  src={member.avatar}
                  alt={`${member.firstName} ${member.lastName}`}
                />

                <AvatarFallback className="bg-slate-100 text-slate-600 text-xl font-medium">
                  {getInitials(member.firstName, member.lastName)}
                </AvatarFallback>
              </Avatar>

              <div className="space-y-3">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 mb-1">
                    {member.firstName} {member.lastName}
                  </h1>
                  <div className="flex items-center space-x-4 text-slate-600">
                    <div className="flex items-center space-x-1">
                      <MailIcon className="w-4 h-4" />

                      <span>{member.email}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <PhoneIcon className="w-4 h-4" />

                      <span>{member.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Badge
                    variant="outline"
                    className={`${membershipConfig.className} font-medium`}
                  >
                    {membershipConfig.label}
                  </Badge>
                  <Badge
                    variant={statusConfig.variant}
                    className={`${statusConfig.className} font-medium`}
                  >
                    {statusConfig.label}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="text-right space-y-2">
              <div className="text-sm text-slate-500">Member ID</div>
              <div className="font-mono text-sm font-medium text-slate-900">
                {member.id}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabbed Content */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-6"
      >
        <TabsList className="grid w-full grid-cols-4 bg-slate-100 rounded-xl p-1">
          <TabsTrigger value="overview" className="rounded-lg">
            Overview
          </TabsTrigger>
          <TabsTrigger value="activity" className="rounded-lg">
            Activity
          </TabsTrigger>
          <TabsTrigger value="billing" className="rounded-lg">
            Billing
          </TabsTrigger>
          <TabsTrigger value="engagement" className="rounded-lg">
            Engagement
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Key Stats */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-slate-200/60">
                <CardHeader>
                  <CardTitle className="text-lg">Member Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-slate-500 mb-1">
                        Date of Birth
                      </div>
                      <div className="font-medium">
                        {formatDate(member.dateOfBirth)}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 mb-1">
                        Member Since
                      </div>
                      <div className="font-medium">
                        {formatDate(member.memberSince)}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 mb-1">
                        Membership Expiry
                      </div>
                      <div className="font-medium">{membershipExpiry}</div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 mb-1">
                        Total Visits
                      </div>
                      <div className="font-medium">{member.totalVisits}</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <MapPinIcon className="w-4 h-4 text-slate-400" />

                      <span className="text-sm text-slate-500">Address</span>
                    </div>
                    <div className="text-sm">
                      {member.address.street}
                      <br />
                      {member.address.city}, {member.address.state}{" "}
                      {member.address.zipCode}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment History */}
              <Card className="border-slate-200/60">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Payment History</CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs h-8"
                    onClick={() => console.log("View all transactions")}
                  >
                    <ExternalLinkIcon className="w-3 h-3 mr-1" />
                    View All
                  </Button>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-transparent">
                          <TableHead className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                            Invoice #
                          </TableHead>
                          <TableHead className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                            Date
                          </TableHead>
                          <TableHead className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                            Amount
                          </TableHead>
                          <TableHead className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                            Payment Type
                          </TableHead>
                          <TableHead className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                            Status
                          </TableHead>
                          <TableHead className="text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                            Actions
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockPaymentHistory.map((payment, index) => {
                          const getStatusConfig = (status: string) => {
                            switch (status) {
                              case "Paid":
                                return {
                                  className:
                                    "bg-green-50 text-green-700 border-green-200",
                                  label: "Paid",
                                };
                              case "Pending":
                                return {
                                  className:
                                    "bg-amber-50 text-amber-700 border-amber-200",
                                  label: "Pending",
                                };
                              case "Failed":
                                return {
                                  className:
                                    "bg-red-50 text-red-700 border-red-200",
                                  label: "Failed",
                                };
                              default:
                                return {
                                  className:
                                    "bg-slate-50 text-slate-600 border-slate-200",
                                  label: status,
                                };
                            }
                          };

                          const getPaymentTypeConfig = (type: string) => {
                            switch (type) {
                              case "cash":
                                return {
                                  className:
                                    "bg-green-50 text-green-700 border-green-200",
                                  label: "Cash",
                                };
                              case "card":
                                return {
                                  className:
                                    "bg-blue-50 text-blue-700 border-blue-200",
                                  label: "Card",
                                };
                              case "account":
                                return {
                                  className:
                                    "bg-purple-50 text-purple-700 border-purple-200",
                                  label: "Account",
                                };
                              default:
                                return {
                                  className:
                                    "bg-slate-50 text-slate-600 border-slate-200",
                                  label: type,
                                };
                            }
                          };

                          const statusConfig = getStatusConfig(payment.status);
                          const paymentTypeConfig = getPaymentTypeConfig(
                            payment.paymentType
                          );

                          return (
                            <TableRow
                              key={payment.id}
                              className="hover:bg-slate-50 cursor-pointer transition-colors"
                              onClick={() =>
                                console.log("View invoice details:", payment.id)
                              }
                            >
                              <TableCell className="font-mono text-sm font-medium text-slate-900">
                                {payment.id}
                              </TableCell>
                              <TableCell className="text-sm text-slate-900">
                                {formatDate(payment.date)}
                              </TableCell>
                              <TableCell>
                                <span className="text-sm font-medium text-slate-900">
                                  ${payment.amount.toFixed(2)}
                                </span>
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className={`text-xs font-medium ${paymentTypeConfig.className}`}
                                >
                                  {paymentTypeConfig.label}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className={`text-xs font-medium ${statusConfig.className}`}
                                  title={
                                    payment.status === "Paid" &&
                                    payment.paidDate
                                      ? `Paid: Payment confirmed on ${formatDate(payment.paidDate)}`
                                      : `Status: ${payment.status}`
                                  }
                                >
                                  {statusConfig.label}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="h-8 w-8 p-0 hover:bg-slate-100"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <MoreVerticalIcon className="w-4 h-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent
                                    align="end"
                                    className="w-48"
                                  >
                                    <DropdownMenuItem
                                      onClick={() =>
                                        console.log(
                                          "Download invoice:",
                                          payment.id
                                        )
                                      }
                                    >
                                      <DownloadIcon className="w-4 h-4 mr-2" />
                                      Download Invoice
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() =>
                                        console.log(
                                          "Email receipt:",
                                          payment.id
                                        )
                                      }
                                    >
                                      <MailIcon className="w-4 h-4 mr-2" />
                                      Email Receipt
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() =>
                                        console.log("View booking:", payment.id)
                                      }
                                    >
                                      <EyeIcon className="w-4 h-4 mr-2" />
                                      View Related Booking
                                    </DropdownMenuItem>
                                    {payment.status === "Paid" && (
                                      <DropdownMenuItem
                                        onClick={() =>
                                          console.log(
                                            "Refund payment:",
                                            payment.id
                                          )
                                        }
                                        className="text-red-600 focus:text-red-600"
                                      >
                                        <RefreshCwIcon className="w-4 h-4 mr-2" />
                                        Refund Payment
                                      </DropdownMenuItem>
                                    )}
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                  <div className="px-6 py-4 border-t border-slate-100 bg-slate-25">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">
                        Showing {mockPaymentHistory.length} recent transactions
                      </span>
                      <span className="font-medium text-slate-900">
                        Total: $
                        {mockPaymentHistory
                          .reduce(
                            (sum, payment) =>
                              payment.status === "Paid"
                                ? sum + payment.amount
                                : sum,
                            0
                          )
                          .toFixed(2)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Insight Widget */}
            <div className="space-y-6">
              <Card className="border-slate-200/60 bg-gradient-to-br from-indigo-50 to-blue-50">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <TrendingUpIcon className="w-5 h-5 text-indigo-600" />

                    <span className="font-semibold text-indigo-900">
                      Member LTV
                    </span>
                  </div>
                  <div className="mb-4">
                    <div className="text-2xl font-bold text-indigo-900 mb-1">
                      ${memberLTV.current.toLocaleString()}
                    </div>
                    <p className="text-sm text-indigo-800">
                      LTV is{" "}
                      <span className="font-semibold">
                        {memberLTV.category}
                      </span>{" "}
                      compared to other members
                    </p>
                  </div>
                  <div className="h-16 bg-white/50 rounded-lg p-2 flex items-end space-x-1">
                    {memberLTV.trend.map((value, index) => {
                      const height = Math.max(
                        8,
                        (value / Math.max(...memberLTV.trend)) * 48
                      );
                      return (
                        <div
                          key={index}
                          className="flex-1 bg-indigo-400 rounded-sm opacity-70 hover:opacity-100 transition-opacity"
                          style={{ height: `${height}px` }}
                          title={`Month ${index + 1}: ${value.toLocaleString()}`}
                        />
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-200/60">
                <CardHeader>
                  <CardTitle className="text-lg">Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Total Spend</span>
                    <span className="font-semibold">
                      ${memberLTV.totalSpend.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">
                      Monthly Visits Avg
                    </span>
                    <span className="font-semibold">
                      {Math.round(member.totalVisits / 12)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">
                      Utilization Rate
                    </span>
                    <span className="font-semibold">
                      {member.activity.utilization}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Last Visit</span>
                    <span className="font-semibold">
                      {formatDate(member.lastVisit)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <Card className="border-slate-200/60">
            <CardHeader>
              <CardTitle className="text-lg">Booking History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockBookingHistory.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <div>
                        <div className="font-medium text-sm">
                          {booking.service}
                        </div>
                        <div className="text-xs text-slate-500">
                          {booking.practitioner} • {booking.location}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        {formatDate(booking.date)}
                      </div>
                      <div className="text-xs text-slate-500">
                        {booking.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-slate-200/60">
              <CardContent className="p-6 text-center">
                <ActivityIcon className="w-8 h-8 text-indigo-600 mx-auto mb-2" />

                <div className="text-2xl font-bold text-slate-900">
                  {member.activity.bookings}
                </div>
                <div className="text-sm text-slate-600">Total Bookings</div>
              </CardContent>
            </Card>
            <Card className="border-slate-200/60">
              <CardContent className="p-6 text-center">
                <CheckCircleIcon className="w-8 h-8 text-green-600 mx-auto mb-2" />

                <div className="text-2xl font-bold text-slate-900">
                  {member.activity.checkIns}
                </div>
                <div className="text-sm text-slate-600">Check-ins</div>
              </CardContent>
            </Card>
            <Card className="border-slate-200/60">
              <CardContent className="p-6 text-center">
                <DollarSignIcon className="w-8 h-8 text-blue-600 mx-auto mb-2" />

                <div className="text-2xl font-bold text-slate-900">
                  {member.activity.purchases}
                </div>
                <div className="text-sm text-slate-600">Purchases</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-slate-200/60">
              <CardHeader>
                <CardTitle className="text-lg">Current Balance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-slate-900 mb-2">
                  ${member.membershipValue}
                </div>
                <div className="text-sm text-slate-600">
                  Monthly membership value
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200/60">
              <CardHeader>
                <CardTitle className="text-lg">Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <CreditCardIcon className="w-8 h-8 text-slate-400" />

                  <div>
                    <div className="font-medium">•••• •••• •••• 4242</div>
                    <div className="text-sm text-slate-600">Expires 12/25</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-slate-200/60">
            <CardHeader>
              <CardTitle className="text-lg">Transaction History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockPaymentHistory.map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0"
                  >
                    <div>
                      <div className="font-medium text-sm">
                        {payment.description}
                      </div>
                      <div className="text-xs text-slate-500">
                        {payment.id} • {formatDate(payment.date)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">${payment.amount}</div>
                      <Badge
                        variant="outline"
                        className="bg-green-50 text-green-700 border-green-200 text-xs"
                      >
                        {payment.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-6">
          <Card className="border-slate-200/60">
            <CardHeader>
              <CardTitle className="text-lg">Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="text-sm text-slate-500 mb-2">
                  Preferred Services
                </div>
                <div className="flex flex-wrap gap-2">
                  {member.preferences.preferredServices.map((service) => (
                    <Badge
                      key={service}
                      variant="outline"
                      className="bg-blue-50 text-blue-700 border-blue-200"
                    >
                      {service}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">
                    Email Notifications
                  </span>
                  <Badge
                    variant={
                      member.preferences.notifications ? "default" : "outline"
                    }
                  >
                    {member.preferences.notifications ? "Enabled" : "Disabled"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Newsletter</span>
                  <Badge
                    variant={
                      member.preferences.newsletter ? "default" : "outline"
                    }
                  >
                    {member.preferences.newsletter
                      ? "Subscribed"
                      : "Unsubscribed"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200/60">
            <CardHeader>
              <CardTitle className="text-lg">Communication History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                  <MailIcon className="w-4 h-4 text-slate-400 mt-1" />

                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      Welcome Email Sent
                    </div>
                    <div className="text-xs text-slate-500">
                      January 15, 2024
                    </div>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                  <StickyNoteIcon className="w-4 h-4 text-slate-400 mt-1" />

                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      Membership Renewal Reminder
                    </div>
                    <div className="text-xs text-slate-500">
                      January 10, 2024
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Guided Booking Modal */}
      <GuidedBookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        member={{
          id: member.id,
          firstName: member.firstName,
          lastName: member.lastName,
          avatar: member.avatar,
        }}
        onBookingCreate={(booking) => {
          onNewBooking?.(booking);
          setIsBookingModalOpen(false);
        }}
      />
    </div>
  );
}
