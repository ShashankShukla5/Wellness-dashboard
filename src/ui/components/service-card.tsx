import { useState } from "react";
import { Link } from "react-router-dom";
import {
  EditIcon,
  StarIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  HeartIcon,
  AlertTriangleIcon,
  MoreHorizontalIcon,
  CalendarIcon,
  DollarSignIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ServiceCardProps {
  service: {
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
  };
  isSelected?: boolean;
  onSelect?: (serviceId: string) => void;
  onEdit?: (serviceId: string) => void;
  onToggleFavorite?: (serviceId: string) => void;
  showBulkSelect?: boolean;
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

export default function ServiceCard({
  service,
  isSelected = false,
  onSelect,
  onEdit,
  onToggleFavorite,
  showBulkSelect = false,
}: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleCheckboxChange = () => {
    if (onSelect) {
      onSelect(service.id);
    }
  };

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
    <div
      className={`bg-white rounded-xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group relative ${
        isSelected ? "border-indigo-300 shadow-sm" : "border-slate-200/60"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Selection Checkbox */}
      {showBulkSelect && (
        <div className="absolute top-4 left-4 z-10">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={handleCheckboxChange}
            className="w-4 h-4 text-indigo-600 bg-white border-gray-300 rounded focus:ring-indigo-500 focus:ring-2"
          />
        </div>
      )}

      <div className={`p-4 ${showBulkSelect ? "pl-11" : ""}`}>
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-bold text-slate-900 text-xl leading-tight">
                {service.title}
              </h3>
              <div className="flex items-center space-x-1">
                <Link to={`/services/edit/${service.id}`}>
                  <button
                    className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                    title="Edit service"
                  >
                    <EditIcon className="w-4 h-4" />
                  </button>
                </Link>
                {service.needsAttention && (
                  <AlertTriangleIcon className="w-5 h-5 text-amber-500 flex-shrink-0" />
                )}
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center space-x-3 mb-3">
              <Badge
                variant="outline"
                className={`${statusConfig[service.status].color} text-xs px-2 py-1`}
              >
                <div
                  className={`w-2 h-2 rounded-full mr-1.5 ${statusConfig[service.status].dot}`}
                ></div>
                {statusConfig[service.status].label}
              </Badge>
            </div>
          </div>
        </div>

        {/* Description */}
        <p
          className="text-sm text-slate-600 mb-3 leading-relaxed truncate"
          title={service.description}
        >
          {service.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className={`px-3 py-1 text-sm rounded-full font-medium ${
                categoryColors[
                  service.category as keyof typeof categoryColors
                ] || categoryColors.other
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Variants */}
        {service.variants && service.variants.length > 0 && (
          <div className="mb-3">
            <h4 className="text-sm font-medium text-slate-700 mb-2">
              Available Options:
            </h4>
            <div className="text-sm text-slate-600">
              {service.variants.length} variants
            </div>
          </div>
        )}

        {/* Stats Grid - Only Weekly Bookings and Revenue */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-slate-50 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-1">
              <CalendarIcon className="w-4 h-4 text-slate-500" />

              <span className="text-xs text-slate-500 font-medium">
                Weekly Bookings
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-slate-900">
                {service.bookingStats.thisWeek}
              </span>
              <div
                className={`flex items-center text-xs ${
                  service.bookingStats.change > 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {service.bookingStats.change > 0 ? (
                  <TrendingUpIcon className="w-3 h-3 mr-0.5" />
                ) : (
                  <TrendingDownIcon className="w-3 h-3 mr-0.5" />
                )}
                <span>{Math.abs(service.bookingStats.change)}%</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-1">
              <DollarSignIcon className="w-4 h-4 text-slate-500" />

              <span className="text-xs text-slate-500 font-medium">
                Revenue
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-slate-900">
                ${(service.revenue.thisMonth / 1000).toFixed(1)}K
              </span>
              <div
                className={`flex items-center text-xs ${
                  service.revenue.change > 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {service.revenue.change > 0 ? (
                  <TrendingUpIcon className="w-3 h-3 mr-0.5" />
                ) : (
                  <TrendingDownIcon className="w-3 h-3 mr-0.5" />
                )}
                <span>{Math.abs(service.revenue.change)}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions - Always Visible Edit Button */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-center space-x-2">
            <Link to={`/services/edit/${service.id}`}>
              <Button
                size="sm"
                variant="outline"
                className="h-8 px-3 text-sm hover:bg-slate-50"
              >
                <EditIcon className="w-4 h-4 mr-1" />
                Edit
              </Button>
            </Link>
          </div>

          <div className="flex items-center space-x-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                  <MoreHorizontalIcon className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>View Details</DropdownMenuItem>
                <DropdownMenuItem>View Analytics</DropdownMenuItem>
                <DropdownMenuItem>Export Data</DropdownMenuItem>
                <DropdownMenuItem className="text-red-600">
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  );
}
