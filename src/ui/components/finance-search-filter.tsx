import { useState } from "react";
import { SearchIcon, FilterIcon, XIcon, CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FilterOption {
  value: string;
  label: string;
}

interface FinanceSearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  selectedProvider: string;
  onProviderChange: (provider: string) => void;
  statusFilters: FilterOption[];
  providerFilters: FilterOption[];
  totalResults: number;
  dateRange?: {
    from: string;
    to: string;
  };
  onDateRangeChange?: (range: { from: string; to: string }) => void;
}

export default function FinanceSearchFilter({
  searchQuery,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  selectedProvider,
  onProviderChange,
  statusFilters,
  providerFilters,
  totalResults,
  dateRange,
  onDateRangeChange,
}: FinanceSearchFilterProps) {
  const [showFilters, setShowFilters] = useState(false);

  const activeFiltersCount =
    (selectedStatus !== "all" ? 1 : 0) +
    (selectedProvider !== "all" ? 1 : 0) +
    (dateRange ? 1 : 0);

  const clearAllFilters = () => {
    onStatusChange("all");
    onProviderChange("all");
    onDateRangeChange?.({ from: "", to: "" });
    onSearchChange("");
  };

  const getStatusLabel = (value: string) => {
    return (
      statusFilters.find((filter) => filter.value === value)?.label || value
    );
  };

  const getProviderLabel = (value: string) => {
    return (
      providerFilters.find((filter) => filter.value === value)?.label || value
    );
  };

  return (
    <div className="space-y-4">
      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />

          <Input
            placeholder="Search transactions by description, account, or notes..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 pr-10 h-10 rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
          />

          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <XIcon className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Toggle */}
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="h-10 rounded-lg border-gray-300 hover:bg-gray-50 transition-colors font-medium bg-white"
        >
          <FilterIcon className="w-4 h-4 mr-2" />
          Filters
          {activeFiltersCount > 0 && (
            <Badge variant="default" className="ml-2 h-5 w-5 p-0 text-xs">
              {activeFiltersCount}
            </Badge>
          )}
        </Button>
      </div>

      {/* Expanded Filters */}
      {showFilters && (
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 space-y-4 animate-slideDown">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Status Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Status
              </label>
              <Select value={selectedStatus} onValueChange={onStatusChange}>
                <SelectTrigger className="h-9 rounded-lg border-gray-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusFilters.map((filter) => (
                    <SelectItem key={filter.value} value={filter.value}>
                      {filter.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Provider Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Provider
              </label>
              <Select value={selectedProvider} onValueChange={onProviderChange}>
                <SelectTrigger className="h-9 rounded-lg border-gray-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {providerFilters.map((filter) => (
                    <SelectItem key={filter.value} value={filter.value}>
                      {filter.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date Range */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Date Range
              </label>
              <div className="flex space-x-2">
                <Input
                  type="date"
                  value={dateRange?.from || ""}
                  onChange={(e) =>
                    onDateRangeChange?.({
                      from: e.target.value,
                      to: dateRange?.to || "",
                    })
                  }
                  className="h-9 rounded-lg border-gray-300 text-sm"
                />

                <Input
                  type="date"
                  value={dateRange?.to || ""}
                  onChange={(e) =>
                    onDateRangeChange?.({
                      from: dateRange?.from || "",
                      to: e.target.value,
                    })
                  }
                  className="h-9 rounded-lg border-gray-300 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Clear Filters */}
          {activeFiltersCount > 0 && (
            <div className="flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="text-gray-600 hover:text-gray-800"
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Active Filters & Results */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {/* Active Filter Badges */}
          {selectedStatus !== "all" && (
            <Badge
              variant="secondary"
              className="bg-indigo-100 text-indigo-800 hover:bg-indigo-200 cursor-pointer"
              onClick={() => onStatusChange("all")}
            >
              Status: {getStatusLabel(selectedStatus)}
              <XIcon className="w-3 h-3 ml-1" />
            </Badge>
          )}
          {selectedProvider !== "all" && (
            <Badge
              variant="secondary"
              className="bg-indigo-100 text-indigo-800 hover:bg-indigo-200 cursor-pointer"
              onClick={() => onProviderChange("all")}
            >
              Provider: {getProviderLabel(selectedProvider)}
              <XIcon className="w-3 h-3 ml-1" />
            </Badge>
          )}
          {dateRange && (dateRange.from || dateRange.to) && (
            <Badge
              variant="secondary"
              className="bg-indigo-100 text-indigo-800 hover:bg-indigo-200 cursor-pointer"
              onClick={() => onDateRangeChange?.({ from: "", to: "" })}
            >
              <CalendarIcon className="w-3 h-3 mr-1" />
              Date Range
              <XIcon className="w-3 h-3 ml-1" />
            </Badge>
          )}
        </div>

        {/* Results Count */}
        <div className="text-sm text-gray-600">
          {totalResults.toLocaleString()} transaction
          {totalResults !== 1 ? "s" : ""} found
          {searchQuery && (
            <span className="ml-1">
              for "
              <span className="font-medium text-gray-900">{searchQuery}</span>"
            </span>
          )}
        </div>
      </div>

      <style jsx>
        {`
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-slideDown {
            animation: slideDown 0.2s ease-out;
          }
        `}
      </style>
    </div>
  );
}
