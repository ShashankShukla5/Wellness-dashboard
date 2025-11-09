import { useState } from "react";
import {
  SearchIcon,
  XIcon,
  FilterIcon,
  MoreVerticalIcon,
  TagIcon,
  PackageIcon,
  AlertTriangleIcon,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Category {
  id: string;
  label: string;
  count: number;
}

interface RetailSearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;
  categories: Category[];
  selectedProducts: string[];
  onBulkAction: (action: string) => void;
  onClearSelection: () => void;
  totalResults: number;
}

const categoryColors: { [key: string]: string } = {
  apparel: "bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200",
  supplements:
    "bg-green-100 text-green-800 border-green-200 hover:bg-green-200",
  skincare: "bg-pink-100 text-pink-800 border-pink-200 hover:bg-pink-200",
  equipment:
    "bg-purple-100 text-purple-800 border-purple-200 hover:bg-purple-200",
  accessories:
    "bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-200",
  all: "bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200",
};

export default function RetailSearchFilter({
  searchQuery,
  onSearchChange,
  selectedCategories,
  onCategoryChange,
  categories,
  selectedProducts,
  onBulkAction,
  onClearSelection,
  totalResults,
}: RetailSearchFilterProps) {
  const [showFilters, setShowFilters] = useState(false);

  const handleCategoryToggle = (categoryId: string) => {
    if (selectedCategories.includes(categoryId)) {
      onCategoryChange(selectedCategories.filter((id) => id !== categoryId));
    } else {
      onCategoryChange([...selectedCategories, categoryId]);
    }
  };

  const handleClearFilters = () => {
    onSearchChange("");
    onCategoryChange([]);
  };

  const activeFiltersCount = selectedCategories.length + (searchQuery ? 1 : 0);

  return (
    <div className="space-y-4">
      {/* Bulk Actions Bar */}
      {selectedProducts.length > 0 && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 animate-in slide-in-from-top-2 duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <PackageIcon className="w-4 h-4 text-indigo-600" />

                <span className="font-medium text-indigo-900">
                  {selectedProducts.length} product
                  {selectedProducts.length !== 1 ? "s" : ""} selected
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-indigo-200 text-indigo-700 hover:bg-indigo-100"
                  >
                    Bulk Actions
                    <MoreVerticalIcon className="w-3 h-3 ml-1" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onBulkAction("activate")}>
                    Activate Products
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onBulkAction("deactivate")}>
                    Deactivate Products
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    onClick={() => onBulkAction("update_price")}
                  >
                    Update Pricing
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onBulkAction("update_stock")}
                  >
                    Update Stock
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />

                  <DropdownMenuItem onClick={() => onBulkAction("export")}>
                    Export Selected
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    onClick={() => onBulkAction("delete")}
                    className="text-red-600 focus:text-red-600"
                  >
                    Delete Products
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearSelection}
                className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-100"
              >
                Clear
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Search and Filter Controls */}
      <div className="bg-white rounded-xl border border-slate-200/60 p-4">
        <div className="flex items-center space-x-4">
          {/* Search Input */}
          <div className="flex-1 relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

            <Input
              placeholder="Search products, SKUs, brands, or tags..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 pr-10 border-slate-200 focus:border-indigo-300 focus:ring-indigo-200"
            />

            {searchQuery && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <XIcon className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className={`relative ${
              activeFiltersCount > 0
                ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                : "border-slate-200"
            }`}
          >
            <FilterIcon className="w-4 h-4 mr-2" />
            Filters
            {activeFiltersCount > 0 && (
              <Badge
                variant="secondary"
                className="ml-2 bg-indigo-100 text-indigo-700 text-xs px-1.5 py-0.5"
              >
                {activeFiltersCount}
              </Badge>
            )}
          </Button>

          {/* Clear Filters */}
          {activeFiltersCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              className="text-slate-600 hover:text-slate-900"
            >
              Clear all
            </Button>
          )}
        </div>

        {/* Category Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="flex items-center space-x-2 mb-3">
              <TagIcon className="w-4 h-4 text-slate-500" />

              <span className="text-sm font-medium text-slate-700">
                Categories
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories
                .filter((cat) => cat.id !== "all")
                .map((category) => {
                  const isSelected = selectedCategories.includes(category.id);
                  const colorClass =
                    categoryColors[category.id] || categoryColors.all;

                  return (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryToggle(category.id)}
                      className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                        isSelected
                          ? colorClass
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {category.label}
                      <span className="ml-1.5 text-xs opacity-75">
                        {category.count}
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>
        )}

        {/* Active Filters */}
        {(searchQuery || selectedCategories.length > 0) && (
          <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-sm font-medium text-slate-700">
                Active filters:
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {searchQuery && (
                <Badge
                  variant="secondary"
                  className="bg-slate-100 text-slate-700 hover:bg-slate-200"
                >
                  Search: "{searchQuery}"
                  <button
                    onClick={() => onSearchChange("")}
                    className="ml-1.5 hover:text-slate-900"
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
                    className="bg-slate-100 text-slate-700 hover:bg-slate-200"
                  >
                    {category.label}
                    <button
                      onClick={() => handleCategoryToggle(categoryId)}
                      className="ml-1.5 hover:text-slate-900"
                    >
                      <XIcon className="w-3 h-3" />
                    </button>
                  </Badge>
                );
              })}
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="mt-4 pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <span>
              {totalResults} product{totalResults !== 1 ? "s" : ""} found
              {activeFiltersCount > 0 && (
                <span className="ml-1">
                  with {activeFiltersCount} filter
                  {activeFiltersCount !== 1 ? "s" : ""} applied
                </span>
              )}
            </span>
            {totalResults === 0 && activeFiltersCount > 0 && (
              <div className="flex items-center text-amber-600">
                <AlertTriangleIcon className="w-4 h-4 mr-1" />
                Try adjusting your filters
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
