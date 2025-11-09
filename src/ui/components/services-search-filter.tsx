import { useState, useEffect } from "react";
import {
  SearchIcon,
  XIcon,
  FilterIcon,
  TrashIcon,
  PowerOffIcon,
  TagIcon,
  FolderIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface SearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;
  categories: Array<{
    id: string;
    label: string;
    count: number;
  }>;
  selectedServices: string[];
  onBulkAction: (action: string) => void;
  onClearSelection: () => void;
  totalResults: number;
}

const categoryColors = {
  all: "bg-slate-100 text-slate-700 hover:bg-slate-200",
  spa: "bg-purple-100 text-purple-700 hover:bg-purple-200",
  fitness: "bg-blue-100 text-blue-700 hover:bg-blue-200",
  events: "bg-green-100 text-green-700 hover:bg-green-200",
  other: "bg-gray-100 text-gray-700 hover:bg-gray-200",
};

export default function ServicesSearchFilter({
  searchQuery,
  onSearchChange,
  selectedCategories,
  onCategoryChange,
  categories,
  selectedServices,
  onBulkAction,
  onClearSelection,
  totalResults,
}: SearchFilterProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [showBulkActions, setShowBulkActions] = useState(false);

  useEffect(() => {
    setShowBulkActions(selectedServices.length > 0);
  }, [selectedServices.length]);

  const handleCategoryToggle = (categoryId: string) => {
    if (categoryId === "all") {
      onCategoryChange([]);
    } else {
      const newCategories = selectedCategories.includes(categoryId)
        ? selectedCategories.filter((id) => id !== categoryId)
        : [...selectedCategories, categoryId];
      onCategoryChange(newCategories);
    }
  };

  const clearSearch = () => {
    onSearchChange("");
  };

  const isAllSelected = selectedCategories.length === 0;

  return (
    <div className="space-y-3">
      {/* Merged Search and Filter Bar */}
      <div className="flex items-center space-x-3">
        {/* Search Field */}
        <div className="flex-1 relative">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />

          <Input
            type="text"
            placeholder="Search services, practitioners, or tags..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="pl-10 pr-10 h-9 bg-white border-slate-200 rounded-lg focus:border-indigo-300 focus:ring-0 text-sm"
          />

          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <XIcon className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Tags Filter Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="h-9 px-3 text-sm border-slate-200 hover:bg-slate-50"
            >
              <FilterIcon className="w-4 h-4 mr-2" />
              Tags
              {selectedCategories.length > 0 && (
                <Badge className="ml-2 h-5 w-5 p-0 text-xs bg-indigo-100 text-indigo-700">
                  {selectedCategories.length}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            {categories.map((category) => {
              const isSelected =
                category.id === "all"
                  ? isAllSelected
                  : selectedCategories.includes(category.id);

              return (
                <DropdownMenuItem
                  key={category.id}
                  onClick={() => handleCategoryToggle(category.id)}
                  className="flex items-center justify-between"
                >
                  <span>{category.label}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-500">
                      {category.count}
                    </span>
                    {isSelected && (
                      <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                    )}
                  </div>
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Sort Dropdown */}
        <select className="h-9 px-3 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-300">
          <option>Name</option>
          <option>Price</option>
          <option>Rating</option>
          <option>Bookings</option>
          <option>Revenue</option>
        </select>
      </div>

      {/* Results Count */}
      {(searchQuery || selectedCategories.length > 0) && (
        <div className="text-sm text-slate-600">
          {totalResults} service{totalResults !== 1 ? "s" : ""} found
          {searchQuery && (
            <span>
              {" "}
              for "<span className="font-medium">{searchQuery}</span>"
            </span>
          )}
        </div>
      )}

      {/* Active Filters */}
      {(searchQuery || selectedCategories.length > 0) && (
        <div className="flex items-center space-x-2 flex-wrap">
          <span className="text-xs text-slate-500">Active filters:</span>

          {searchQuery && (
            <Badge
              variant="secondary"
              className="bg-indigo-100 text-indigo-700 text-xs"
            >
              Search: {searchQuery}
              <button
                onClick={clearSearch}
                className="ml-1 hover:text-indigo-900"
              >
                <XIcon className="w-3 h-3" />
              </button>
            </Badge>
          )}

          {selectedCategories.map((categoryId) => {
            const category = categories.find((c) => c.id === categoryId);
            if (!category) return null;

            return (
              <Badge
                key={categoryId}
                variant="secondary"
                className="bg-slate-100 text-slate-700 text-xs"
              >
                {category.label}
                <button
                  onClick={() => handleCategoryToggle(categoryId)}
                  className="ml-1 hover:text-slate-900"
                >
                  <XIcon className="w-3 h-3" />
                </button>
              </Badge>
            );
          })}

          <button
            onClick={() => {
              onSearchChange("");
              onCategoryChange([]);
            }}
            className="text-xs text-slate-500 hover:text-slate-700 underline"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Bulk Actions Bar */}
      <div
        className={`transition-all duration-300 overflow-hidden ${
          showBulkActions
            ? "max-h-16 opacity-100 translate-y-0"
            : "max-h-0 opacity-0 -translate-y-2"
        }`}
      >
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium text-indigo-900">
              {selectedServices.length} service
              {selectedServices.length !== 1 ? "s" : ""} selected
            </span>
            <button
              onClick={onClearSelection}
              className="text-sm text-indigo-600 hover:text-indigo-800 underline"
            >
              Clear selection
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-white h-8 px-3 text-xs"
                >
                  <FolderIcon className="w-3 h-3 mr-1" />
                  Move
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => onBulkAction("move-spa")}>
                  Move to Spa
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onBulkAction("move-fitness")}>
                  Move to Fitness
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onBulkAction("move-events")}>
                  Move to Events
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onBulkAction("move-other")}>
                  Move to Other
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              size="sm"
              variant="outline"
              onClick={() => onBulkAction("apply-discount")}
              className="bg-white h-8 px-3 text-xs"
            >
              <TagIcon className="w-3 h-3 mr-1" />
              Discount
            </Button>

            <Button
              size="sm"
              variant="outline"
              onClick={() => onBulkAction("delete")}
              className="bg-white hover:bg-red-50 text-red-600 hover:text-red-700 border-red-200 hover:border-red-300 h-8 px-3 text-xs"
            >
              <TrashIcon className="w-3 h-3 mr-1" />
              Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
