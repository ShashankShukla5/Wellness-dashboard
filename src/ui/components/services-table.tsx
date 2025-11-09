import { useState } from "react";
import { Link } from "react-router-dom";
import {
  EditIcon,
  MoreHorizontalIcon,
  PowerIcon,
  StarIcon,
  TrendingUpIcon,
  SettingsIcon,
  EyeIcon,
  CopyIcon,
  TrashIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Service {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  price: number;
  discountPrice?: number;
  duration: number;
  practitioner: string;
  bookingStats: {
    thisWeek: number;
    lastWeek: number;
    change: number;
  };
  utilization: number;
  revenue: {
    thisMonth: number;
    lastMonth: number;
    change: number;
  };
  rating: number;
  reviewCount: number;
  status: "active" | "inactive" | "draft";
  capacity: number;
  roomRequired: string;
  equipment: string[];
  isPopular: boolean;
  isFavorite: boolean;
  needsAttention: boolean;
  variants?: {
    id: string;
    duration: number;
    price: number;
    label: string;
  }[];
}

interface ServicesTableProps {
  services: Service[];
  onEdit?: (serviceId: string) => void;
  onDuplicate?: (serviceId: string) => void;
  onToggleStatus?: (serviceId: string) => void;
  onDelete?: (serviceId: string) => void;
  onConfigure?: (serviceId: string) => void;
  onViewDetails?: (serviceId: string) => void;
  maxItems?: number;
  onViewMore?: () => void;
}

const statusConfig = {
  active: {
    label: "Active",
    color: "bg-green-50 text-green-700 border-green-200",
    dot: "bg-green-500",
  },
  inactive: {
    label: "Inactive",
    color: "bg-gray-50 text-gray-700 border-gray-200",
    dot: "bg-gray-500",
  },
  draft: {
    label: "Draft",
    color: "bg-yellow-50 text-yellow-700 border-yellow-200",
    dot: "bg-yellow-500",
  },
};

const categoryColors = {
  spa: "bg-purple-50 text-purple-700",
  fitness: "bg-blue-50 text-blue-700",
  events: "bg-green-50 text-green-700",
  other: "bg-gray-50 text-gray-700",
};

export default function ServicesTable({
  services,
  onEdit,
  onDuplicate,
  onToggleStatus,
  onDelete,
  onConfigure,
  onViewDetails,
  maxItems = 10,
  onViewMore,
}: ServicesTableProps) {
  const [sortBy, setSortBy] = useState<string>("title");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  const sortedServices = [...services].sort((a, b) => {
    let aValue: any = a[sortBy as keyof Service];
    let bValue: any = b[sortBy as keyof Service];

    // Handle nested properties
    if (sortBy === "bookings") {
      aValue = a.bookingStats.thisWeek;
      bValue = b.bookingStats.thisWeek;
    } else if (sortBy === "revenue") {
      aValue = a.revenue.thisMonth;
      bValue = b.revenue.thisMonth;
    }

    if (typeof aValue === "string") {
      return sortOrder === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
  });

  const displayedServices = sortedServices.slice(0, maxItems);
  const hasMore = sortedServices.length > maxItems;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <StarIcon
        key={i}
        className={`w-3 h-3 ${
          i < Math.floor(rating)
            ? "text-yellow-400 fill-current"
            : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/60 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200/60">
        <h3 className="text-lg font-semibold text-slate-900">All Services</h3>
        <p className="text-sm text-slate-600 mt-1">
          Configure and manage all your services
        </p>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead
                className="cursor-pointer hover:bg-slate-50 transition-colors"
                onClick={() => handleSort("title")}
              >
                <div className="flex items-center space-x-1">
                  <span>Service</span>
                  {sortBy === "title" && (
                    <TrendingUpIcon
                      className={`w-3 h-3 ${
                        sortOrder === "desc" ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>
              </TableHead>
              <TableHead
                className="cursor-pointer hover:bg-slate-50 transition-colors"
                onClick={() => handleSort("category")}
              >
                <div className="flex items-center space-x-1">
                  <span>Category</span>
                  {sortBy === "category" && (
                    <TrendingUpIcon
                      className={`w-3 h-3 ${
                        sortOrder === "desc" ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>
              </TableHead>
              <TableHead
                className="cursor-pointer hover:bg-slate-50 transition-colors"
                onClick={() => handleSort("price")}
              >
                <div className="flex items-center space-x-1">
                  <span>Price</span>
                  {sortBy === "price" && (
                    <TrendingUpIcon
                      className={`w-3 h-3 ${
                        sortOrder === "desc" ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>
              </TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Practitioner</TableHead>
              <TableHead
                className="cursor-pointer hover:bg-slate-50 transition-colors"
                onClick={() => handleSort("bookings")}
              >
                <div className="flex items-center space-x-1">
                  <span>Bookings</span>
                  {sortBy === "bookings" && (
                    <TrendingUpIcon
                      className={`w-3 h-3 ${
                        sortOrder === "desc" ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>
              </TableHead>
              <TableHead
                className="cursor-pointer hover:bg-slate-50 transition-colors"
                onClick={() => handleSort("utilization")}
              >
                <div className="flex items-center space-x-1">
                  <span>Utilization</span>
                  {sortBy === "utilization" && (
                    <TrendingUpIcon
                      className={`w-3 h-3 ${
                        sortOrder === "desc" ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>
              </TableHead>
              <TableHead
                className="cursor-pointer hover:bg-slate-50 transition-colors"
                onClick={() => handleSort("rating")}
              >
                <div className="flex items-center space-x-1">
                  <span>Rating</span>
                  {sortBy === "rating" && (
                    <TrendingUpIcon
                      className={`w-3 h-3 ${
                        sortOrder === "desc" ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>
              </TableHead>
              <TableHead
                className="cursor-pointer hover:bg-slate-50 transition-colors"
                onClick={() => handleSort("status")}
              >
                <div className="flex items-center space-x-1">
                  <span>Status</span>
                  {sortBy === "status" && (
                    <TrendingUpIcon
                      className={`w-3 h-3 ${
                        sortOrder === "desc" ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>
              </TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayedServices.map((service) => (
              <TableRow
                key={service.id}
                className={`hover:bg-slate-50/50 transition-colors ${
                  service.needsAttention ? "bg-amber-50/30" : ""
                }`}
              >
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-slate-900">
                        {service.title}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-1">
                      {service.description}
                    </p>
                    {service.variants && service.variants.length > 0 && (
                      <div className="text-xs text-slate-500">
                        {service.variants.length} variant(s) available
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={`${
                      categoryColors[
                        service.category as keyof typeof categoryColors
                      ] || categoryColors.other
                    } text-xs px-2 py-1`}
                  >
                    {service.category}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">
                        ${service.discountPrice || service.price}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-slate-600">
                    {service.duration}min
                  </span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-slate-600">
                    {service.practitioner}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="font-medium">
                    {service.bookingStats.thisWeek}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="font-medium">{service.utilization}%</span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      {renderStars(service.rating)}
                    </div>
                    <span className="text-sm text-slate-600">
                      {service.rating} ({service.reviewCount})
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={`${statusConfig[service.status].color} text-xs px-2 py-1`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full mr-1.5 ${statusConfig[service.status].dot}`}
                    ></div>
                    {statusConfig[service.status].label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-1">
                    <Link to={`/services/edit/${service.id}`}>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 p-0"
                      >
                        <SettingsIcon className="w-4 h-4" />
                      </Button>
                    </Link>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 w-8 p-0"
                        >
                          <MoreHorizontalIcon className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => onViewDetails?.(service.id)}
                        >
                          <EyeIcon className="w-4 h-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <Link to={`/services/edit/${service.id}`}>
                          <DropdownMenuItem>
                            <EditIcon className="w-4 h-4 mr-2" />
                            Edit Service
                          </DropdownMenuItem>
                        </Link>
                        <DropdownMenuItem
                          onClick={() => onDuplicate?.(service.id)}
                        >
                          <CopyIcon className="w-4 h-4 mr-2" />
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />

                        <DropdownMenuItem
                          onClick={() => onToggleStatus?.(service.id)}
                        >
                          <PowerIcon className="w-4 h-4 mr-2" />

                          {service.status === "active"
                            ? "Deactivate"
                            : "Activate"}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />

                        <DropdownMenuItem
                          onClick={() => onDelete?.(service.id)}
                          className="text-red-600 focus:text-red-600"
                        >
                          <TrashIcon className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {hasMore && onViewMore && (
        <div className="px-6 py-4 border-t border-slate-200/60 text-center">
          <Button
            variant="outline"
            onClick={onViewMore}
            className="rounded-lg border-slate-200/60 hover:bg-slate-50 transition-colors font-medium bg-white"
          >
            View More ({sortedServices.length - maxItems} more services)
          </Button>
        </div>
      )}
    </div>
  );
}
