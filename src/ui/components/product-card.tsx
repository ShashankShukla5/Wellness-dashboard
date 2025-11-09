import { useState } from "react";
import { Link } from "react-router-dom";
import { EditIcon, AlertTriangleIcon, CheckIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { productStatusConfig } from "@/ui/data/retail-data";

interface Product {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  price: number;
  discountPrice?: number;
  sku: string;
  salesStats: {
    thisWeek: number;
    change: number;
  };
  inventory: {
    inStock: number;
    lowStockThreshold: number;
  };
  revenue: {
    thisMonth: number;
    change: number;
  };
  rating: number;
  reviewCount: number;
  status: string;
  brand: string;
  isPopular?: boolean;
  isFavorite?: boolean;
  needsAttention?: boolean;
}

interface ProductCardProps {
  product: Product;
  isSelected?: boolean;
  onSelect?: (productId: string) => void;
  onEdit?: (productId: string) => void;
  showBulkSelect?: boolean;
}

const categoryColors: { [key: string]: string } = {
  spa: "bg-purple-50 text-purple-700",
  fitness: "bg-blue-50 text-blue-700",
  events: "bg-green-50 text-green-700",
  retail: "bg-orange-50 text-orange-700",
  other: "bg-gray-50 text-gray-700",
};

export default function ProductCard({
  product,
  isSelected = false,
  onSelect,
  onEdit,
  showBulkSelect = false,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleSelect = () => {
    onSelect?.(product.id);
  };

  const statusConfig =
    productStatusConfig[product.status as keyof typeof productStatusConfig];
  const categoryColor =
    categoryColors[product.category] || "bg-slate-50 text-slate-700";
  const isLowStock =
    product.inventory.inStock <= product.inventory.lowStockThreshold;
  const profitMargin = (
    ((product.price - product.price * 0.4) / product.price) *
    100
  ).toFixed(1);

  return (
    <Link to={`/retail/product/${product.id}`} className="block">
      <div
        className={`bg-white rounded-xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group relative overflow-hidden cursor-pointer ${
          isSelected
            ? "ring-2 ring-indigo-500 border-indigo-200"
            : "border-slate-200/60"
        } ${
          product.needsAttention ? "ring-1 ring-amber-200 bg-amber-50/30" : ""
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Shimmer effect */}
        <div className="absolute inset-0 -top-px overflow-hidden rounded-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
        </div>

        {/* Selection Checkbox */}
        {showBulkSelect && (
          <div className="absolute top-3 left-3 z-10">
            <button
              onClick={handleSelect}
              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 ${
                isSelected
                  ? "bg-indigo-600 border-indigo-600 text-white"
                  : "bg-white border-slate-300 hover:border-indigo-400"
              }`}
            >
              {isSelected && <CheckIcon className="w-3 h-3" />}
            </button>
          </div>
        )}

        {/* Quick Actions - Only Edit Button */}
        <div
          className={`absolute top-3 right-3 flex items-center space-x-1 transition-all duration-300 ${
            isHovered
              ? "opacity-100 translate-y-0"
              : "opacity-70 translate-y-0 md:opacity-0 md:-translate-y-2"
          }`}
        >
          <Link to={`/retail/edit/${product.id}`}>
            <button
              className="p-1.5 rounded-lg bg-white/90 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200 shadow-sm hover:shadow-md"
              title="Edit Product"
              onClick={(e) => {
                e.stopPropagation();
                console.log(
                  "Hover edit button clicked for product:",
                  product.id
                );
              }}
            >
              <EditIcon className="w-4 h-4" />
            </button>
          </Link>
        </div>

        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold text-slate-900 truncate">
                  {product.title}
                </h3>
                {product.isPopular && (
                  <Badge
                    variant="secondary"
                    className="bg-indigo-100 text-indigo-700 text-xs"
                  >
                    Popular
                  </Badge>
                )}
                {product.needsAttention && (
                  <Badge variant="destructive" className="text-xs">
                    <AlertTriangleIcon className="w-3 h-3 mr-1" />
                    Attention
                  </Badge>
                )}
              </div>

              <div className="flex items-center space-x-2 mb-2">
                <Badge
                  variant="outline"
                  className={`text-xs ${categoryColor} border-current`}
                >
                  {product.category}
                </Badge>
                <Badge
                  variant="outline"
                  className={`text-xs ${statusConfig.color}`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${statusConfig.dot} mr-1.5`}
                  ></div>
                  {statusConfig.label}
                </Badge>
                {isLowStock && (
                  <Badge variant="destructive" className="text-xs">
                    Low Stock
                  </Badge>
                )}
              </div>

              <p className="text-sm text-slate-600 mb-3 truncate">
                {product.description}
              </p>

              <div className="flex flex-wrap gap-1 mb-3">
                {product.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
                {product.tags.length > 3 && (
                  <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">
                    +{product.tags.length - 3}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="mb-1">
                <span className="text-xs text-slate-600">Weekly Sales</span>
              </div>
              <div className="font-semibold text-slate-900">
                {product.salesStats.thisWeek}
              </div>
            </div>

            <div className="bg-slate-50 rounded-lg p-3">
              <div className="mb-1">
                <span className="text-xs text-slate-600">Revenue</span>
              </div>
              <div className="font-semibold text-slate-900">
                ${product.revenue.thisMonth.toLocaleString()}
              </div>
            </div>

            <div className="bg-slate-50 rounded-lg p-3">
              <div className="text-xs text-slate-600 mb-1">Stock Level</div>
              <div
                className={`font-semibold ${isLowStock ? "text-red-600" : "text-slate-900"}`}
              >
                {product.inventory.inStock} units
              </div>
            </div>

            <div className="bg-slate-50 rounded-lg p-3">
              <div className="text-xs text-slate-600 mb-1">Profit Margin</div>
              <div className="font-semibold text-slate-900">
                {profitMargin}%
              </div>
            </div>
          </div>

          {/* Brand and Actions */}
          <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">
                Brand: {product.brand}
              </span>
              <Link to={`/retail/edit/${product.id}`}>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-sm hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-300 transition-all duration-200 font-medium"
                  onClick={(e) => {
                    e.stopPropagation();
                    console.log("Edit button clicked for product:", product.id);
                  }}
                >
                  <EditIcon className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
