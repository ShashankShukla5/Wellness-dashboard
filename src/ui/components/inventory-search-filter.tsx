import React, { useState } from "react";
import { SearchIcon, XIcon, FilterIcon, ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Category {
  id: string;
  label: string;
  count: number;
  color: string;
}

interface InventorySearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;
  categories: Category[];
  selectedItems: string[];
  onBulkAction: (action: string) => void;
  onClearSelection: () => void;
  totalResults: number;
}

const InventorySearchFilter: React.FC<InventorySearchFilterProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategories,
  onCategoryChange,
  categories,
  selectedItems,
  onBulkAction,
  onClearSelection,
  totalResults,
}) => {
  const [showFilters, setShowFilters] = useState(false);

  const handleCategoryToggle = (categoryId: string) => {
    if (selectedCategories.includes(categoryId)) {
      onCategoryChange(selectedCategories.filter((id) => id !== categoryId));
    } else {
      onCategoryChange([...selectedCategories, categoryId]);
    }
  };

  const clearSearch = () => {
    onSearchChange("");
  };

  const clearAllFilters = () => {
    onSearchChange("");
    onCategoryChange([]);
  };

  const hasActiveFilters = searchQuery || selectedCategories.length > 0;
  const hasSelection = selectedItems.length > 0;

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex items-center space-x-4">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />

          <Input
            type="text"
            placeholder="Search inventory items..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 pr-10 h-10 rounded-xl border-slate-200/60 focus:border-indigo-300 focus:ring-indigo-200"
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

        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
          className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-10 px-4"
        >
          <FilterIcon className="w-4 h-4 mr-2" />
          Filter
          {hasActiveFilters && (
            <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 text-xs">
              {selectedCategories.length + (searchQuery ? 1 : 0)}
            </Badge>
          )}
        </Button>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-slate-500 hover:text-slate-700 h-10"
          >
            Clear all
          </Button>
        )}
      </div>

      {/* Category Filters */}
      {(showFilters || selectedCategories.length > 0) && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-slate-700">Categories</h3>
            <span className="text-xs text-slate-500">
              {totalResults} {totalResults === 1 ? "item" : "items"}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
            {categories.map((category) => {
              const isSelected = selectedCategories.includes(category.id);
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryToggle(category.id)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    isSelected
                      ? "bg-indigo-100 text-indigo-700 border-2 border-indigo-200 shadow-sm"
                      : "bg-slate-100 text-slate-700 border-2 border-transparent hover:bg-slate-200"
                  }`}
                >
                  {category.label}
                  <span className="ml-1 text-xs opacity-75">
                    ({category.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-slate-600">Active filters:</span>

          {searchQuery && (
            <Badge variant="secondary" className="px-2 py-1">
              Search: "{searchQuery}"
              <button
                onClick={clearSearch}
                className="ml-1 hover:text-slate-700"
              >
                <XIcon className="w-3 h-3" />
              </button>
            </Badge>
          )}

          {selectedCategories.map((categoryId) => {
            const category = categories.find((c) => c.id === categoryId);
            if (!category) return null;

            return (
              <Badge key={categoryId} variant="secondary" className="px-2 py-1">
                {category.label}
                <button
                  onClick={() => handleCategoryToggle(categoryId)}
                  className="ml-1 hover:text-slate-700"
                >
                  <XIcon className="w-3 h-3" />
                </button>
              </Badge>
            );
          })}
        </div>
      )}

      {/* Bulk Actions Bar */}
      {hasSelection && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 animate-in slide-in-from-top-2 duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-indigo-900">
                {selectedItems.length} item
                {selectedItems.length !== 1 ? "s" : ""} selected
              </span>
              <button
                onClick={onClearSelection}
                className="text-sm text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                Clear selection
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                  >
                    Bulk Actions
                    <ChevronDownIcon className="w-4 h-4 ml-1" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={() => onBulkAction("reorder")}>
                    Reorder Selected
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onBulkAction("update-stock")}
                  >
                    Update Stock Levels
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onBulkAction("move-location")}
                  >
                    Move to Location
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onBulkAction("export")}>
                    Export Data
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onBulkAction("batch-usage-rules")}
                  >
                    Batch Assign Usage Rules
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onBulkAction("archive")}
                    className="text-red-600"
                  >
                    Archive Items
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventorySearchFilter;
