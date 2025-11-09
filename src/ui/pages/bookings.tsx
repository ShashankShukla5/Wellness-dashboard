import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  SearchIcon,
  FilterIcon,
  ClockIcon,
  MoreHorizontalIcon,
  EditIcon,
  CalendarIcon,
  XIcon,
  FileTextIcon,
} from "lucide-react";
import { allBookings, type Booking } from "@/ui/data/booking-data";

const statusConfig = {
  Confirmed: {
    color: "bg-blue-50 text-blue-700 border-blue-200",
    label: "Confirmed",
  },
  Pending: {
    color: "bg-amber-50 text-amber-700 border-amber-200",
    label: "Pending",
  },
  "No Show": {
    color: "bg-amber-50 text-amber-700 border-amber-200",
    label: "No Show",
  },
  Cancelled: {
    color: "bg-red-50 text-red-700 border-red-200",
    label: "Cancelled",
  },
  Completed: {
    color: "text-gray-600",
    label: "Completed",
  },
};

const statusFilters = [
  { value: "all", label: "All", color: "bg-gray-100 text-gray-700" },
  {
    value: "Confirmed",
    label: "Confirmed",
    color: "bg-blue-100 text-blue-700",
  },
  { value: "Pending", label: "Pending", color: "bg-amber-100 text-amber-700" },
  { value: "No Show", label: "No Show", color: "bg-amber-100 text-amber-700" },
  { value: "Cancelled", label: "Cancelled", color: "bg-red-100 text-red-700" },
  {
    value: "Completed",
    label: "Completed",
    color: "bg-gray-100 text-gray-700",
  },
];

export default function Bookings() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [stickyRevenue, setStickyRevenue] = useState(false);

  const filteredBookings = useMemo(() => {
    return allBookings.filter((booking) => {
      const matchesSearch =
        booking.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.practitioner.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || booking.status === statusFilter;
      const matchesDepartment =
        departmentFilter === "all" || booking.department === departmentFilter;

      let matchesDate = true;
      if (dateFilter === "today") {
        matchesDate = booking.date === "2024-01-15";
      } else if (dateFilter === "week") {
        const bookingDate = new Date(booking.date);
        const today = new Date("2024-01-15");
        const weekAgo = new Date(today);
        weekAgo.setDate(today.getDate() - 7);
        matchesDate = bookingDate >= weekAgo && bookingDate <= today;
      }

      return matchesSearch && matchesStatus && matchesDepartment && matchesDate;
    });
  }, [searchQuery, statusFilter, departmentFilter, dateFilter]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date("2024-01-15");
    const isToday = date.toDateString() === today.toDateString();

    if (isToday) {
      return "Today";
    }

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("");
  };

  const totalRevenue = filteredBookings.reduce(
    (sum, booking) => sum + booking.price,
    0
  );

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-6">
        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />

            <Input
              placeholder="Search bookings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>

          <div className="flex gap-3 items-center">
            <Select
              value={departmentFilter}
              onValueChange={setDepartmentFilter}
            >
              <SelectTrigger className="w-[140px] border-gray-200">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="Spa">Spa</SelectItem>
                <SelectItem value="Fitness">Fitness</SelectItem>
                <SelectItem value="Events">Events</SelectItem>
              </SelectContent>
            </Select>

            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="w-[140px] border-gray-200">
                <SelectValue placeholder="Date" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" size="sm" className="border-gray-200">
              <FilterIcon className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Status Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {statusFilters.map((filter) => (
            <Button
              key={filter.value}
              variant={statusFilter === filter.value ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter(filter.value)}
              className={`h-8 px-3 text-xs font-medium transition-colors ${
                statusFilter === filter.value
                  ? "bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {filter.label}
              {filter.value !== "all" && (
                <span className="ml-1 text-xs opacity-75">
                  {allBookings.filter((b) => b.status === filter.value).length}
                </span>
              )}
            </Button>
          ))}
        </div>
      </div>

      {/* Results Summary with Sticky Revenue */}
      <div className="flex items-center justify-between text-sm text-gray-600 bg-white p-4 rounded-lg border border-gray-200 sticky top-0 z-10 shadow-sm">
        <span>
          Showing {filteredBookings.length} of {allBookings.length} bookings
        </span>
        <div className="flex items-center gap-4">
          <span className="font-semibold text-gray-900">
            Total Revenue: ${totalRevenue.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50/50 border-b">
              <TableHead className="font-semibold text-gray-900 py-4">
                Member & Service
              </TableHead>
              <TableHead className="font-semibold text-gray-900 py-4">
                Date & Time
              </TableHead>
              <TableHead className="font-semibold text-gray-900 py-4">
                Practitioner
              </TableHead>
              <TableHead className="font-semibold text-gray-900 py-4">
                Status
              </TableHead>
              <TableHead className="font-semibold text-gray-900 text-right py-4">
                Price
              </TableHead>
              <TableHead className="w-12 py-4"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBookings.map((booking) => (
              <TableRow
                key={booking.id}
                className="hover:bg-gray-50/50 transition-colors border-b border-gray-100 last:border-b-0"
                style={{ height: "72px" }}
              >
                {/* Member & Service Column */}
                <TableCell className="py-4">
                  <div className="flex items-center gap-4">
                    {booking.memberAvatar ? (
                      <img
                        src={booking.memberAvatar}
                        alt={booking.memberName}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 text-sm font-medium">
                        {getInitials(booking.memberName)}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-gray-900 truncate">
                        {booking.memberName}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-gray-600">
                          {booking.serviceName}
                        </span>
                        <span className="text-gray-300">•</span>
                        <div className="text-sm text-gray-500 flex items-center gap-1">
                          <ClockIcon className="w-3 h-3" />
                          {booking.duration}min
                        </div>
                        <span className="text-gray-300">•</span>
                        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                          {booking.department}
                        </span>
                      </div>
                    </div>
                  </div>
                </TableCell>

                {/* Date & Time Column */}
                <TableCell className="py-4">
                  <div>
                    <div className="font-semibold text-gray-900 text-base">
                      {formatTime(booking.time)}
                    </div>
                    <div className="text-sm text-gray-500 mt-0.5">
                      {formatDate(booking.date)}
                    </div>
                  </div>
                </TableCell>

                {/* Practitioner Column */}
                <TableCell className="py-4">
                  <span className="text-gray-700">{booking.practitioner}</span>
                </TableCell>

                {/* Status Column */}
                <TableCell className="py-4">
                  {booking.status === "Completed" ? (
                    <span className={statusConfig[booking.status].color}>
                      {statusConfig[booking.status].label}
                    </span>
                  ) : (
                    <Badge
                      variant="outline"
                      className={statusConfig[booking.status].color}
                    >
                      {statusConfig[booking.status].label}
                    </Badge>
                  )}
                </TableCell>

                {/* Price Column */}
                <TableCell className="text-right py-4">
                  <span className="text-sm text-gray-600">
                    ${booking.price.toFixed(2)}
                  </span>
                </TableCell>

                {/* Actions Column */}
                <TableCell className="py-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-8 h-8 p-0 text-gray-400 hover:text-gray-600"
                      >
                        <MoreHorizontalIcon className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem className="flex items-center gap-2">
                        <EditIcon className="w-4 h-4" />
                        Edit Booking
                      </DropdownMenuItem>
                      <DropdownMenuItem className="flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4" />
                        Reschedule
                      </DropdownMenuItem>
                      <DropdownMenuItem className="flex items-center gap-2">
                        <FileTextIcon className="w-4 h-4" />
                        View Invoice
                      </DropdownMenuItem>
                      <DropdownMenuItem className="flex items-center gap-2 text-red-600">
                        <XIcon className="w-4 h-4" />
                        Cancel
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {filteredBookings.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-500 mb-2 text-lg">No bookings found</div>
            <div className="text-sm text-gray-400">
              Try adjusting your search or filter criteria
            </div>
          </div>
        )}
      </div>

      {/* Pagination */}
      {filteredBookings.length > 0 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing 1 to {Math.min(filteredBookings.length, 10)} of{" "}
            {filteredBookings.length} results
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="bg-indigo-50 text-indigo-600 border-indigo-200"
            >
              1
            </Button>
            <Button variant="outline" size="sm">
              2
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
