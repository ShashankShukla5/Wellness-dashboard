import React, { useState } from "react";
import {
  AlertTriangleIcon,
  PackageIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  MoreHorizontalIcon,
  EditIcon,
  CopyIcon,
  ArchiveIcon,
  RefreshCwIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router-dom";

interface UsageRule {
  service: string;
  location: string;
  usage: number;
  frequency: string;
}

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  location: string;
  stockLevel: "critical" | "low" | "good" | "excellent";
  currentStock: number;
  minStock: number;
  maxStock: number;
  unit: string;
  costPerUnit: number;
  totalValue: number;
  supplier: string;
  lastRestocked: string;
  usageRules: UsageRule[];
  dailyUsage: number;
  monthlyUsage: number;
  monthlyCost: number;
  wastePercentage: number;
  alertType: "critical" | "warning" | "info" | null;
  alertMessage: string | null;
  needsAttention: boolean;
  barcode: string;
  expiryDate: string | null;
}

interface InventoryItemCardProps {
  item: InventoryItem;
  isSelected: boolean;
  onSelect: (itemId: string) => void;
  onEdit: (itemId: string) => void;
  onDuplicate: (itemId: string) => void;
  onReorder: (itemId: string) => void;
  onUpdateStock: (itemId: string) => void;
  showBulkSelect?: boolean;
}

const stockLevelConfig = {
  critical: {
    label: "Critical",
    color: "bg-red-50 text-red-700 border-red-200",
    dot: "bg-red-500",
  },
  low: {
    label: "Low",
    color: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
  good: {
    label: "Good",
    color: "bg-green-50 text-green-700 border-green-200",
    dot: "bg-green-500",
  },
  excellent: {
    label: "Excellent",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    dot: "bg-blue-500",
  },
};

const alertTypeConfig = {
  critical: {
    color: "bg-red-50 text-red-700 border-red-200",
    icon: AlertTriangleIcon,
  },
  warning: {
    color: "bg-amber-50 text-amber-700 border-amber-200",
    icon: AlertTriangleIcon,
  },
  info: {
    color: "bg-blue-50 text-blue-700 border-blue-200",
    icon: AlertTriangleIcon,
  },
};

const InventoryItemCard: React.FC<InventoryItemCardProps> = ({
  item,
  isSelected,
  onSelect,
  onEdit,
  onDuplicate,
  onReorder,
  onUpdateStock,
  showBulkSelect = false,
}) => {
  const [showActions, setShowActions] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStockPercentage = () => {
    return Math.round((item.currentStock / item.maxStock) * 100);
  };

  return (
    <div
      className={`bg-white rounded-xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group ${
        isSelected
          ? "ring-2 ring-indigo-500 border-indigo-200"
          : "border-slate-200/60"
      } ${item.needsAttention ? "bg-amber-50/30" : ""}`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start space-x-3 flex-1">
            {showBulkSelect && (
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onSelect(item.id)}
                className="mt-1 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
            )}

            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-semibold text-slate-900 text-lg">
                  {item.name}
                </h3>
                {item.needsAttention && (
                  <Badge variant="destructive" className="text-xs">
                    Needs Attention
                  </Badge>
                )}
              </div>

              <div className="flex items-center space-x-2 mb-2">
                <Badge variant="outline" className="text-xs">
                  {item.categoryLabel}
                </Badge>
                <span className="text-sm text-slate-500">•</span>
                <span className="text-sm text-slate-600">{item.location}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div
            className={`flex items-center space-x-2 transition-opacity duration-200 ${
              showActions ? "opacity-100" : "opacity-0"
            }`}
          >
            <Link to={`/inventory/edit/${item.id}`}>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 hover:bg-slate-100"
              >
                <EditIcon className="w-4 h-4" />
              </Button>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 hover:bg-slate-100"
                >
                  <MoreHorizontalIcon className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <Link to={`/inventory/edit/${item.id}`}>
                  <DropdownMenuItem>
                    <EditIcon className="w-4 h-4 mr-2" />
                    Edit Item
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuItem onClick={() => onDuplicate(item.id)}>
                  <CopyIcon className="w-4 h-4 mr-2" />
                  Duplicate
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onReorder(item.id)}>
                  <RefreshCwIcon className="w-4 h-4 mr-2" />
                  Reorder
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onUpdateStock(item.id)}>
                  <PackageIcon className="w-4 h-4 mr-2" />
                  Update Stock
                </DropdownMenuItem>
                <DropdownMenuItem className="text-red-600">
                  <ArchiveIcon className="w-4 h-4 mr-2" />
                  Archive
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Stock Level */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">
              Stock Level
            </span>
            <Badge
              className={stockLevelConfig[item.stockLevel].color}
              variant="outline"
            >
              <div
                className={`w-2 h-2 rounded-full mr-2 ${stockLevelConfig[item.stockLevel].dot}`}
              ></div>
              {stockLevelConfig[item.stockLevel].label}
            </Badge>
          </div>

          <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
            <span>
              {item.currentStock} {item.unit}
            </span>
            <span>{getStockPercentage()}% of max</span>
          </div>

          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                item.stockLevel === "critical"
                  ? "bg-red-500"
                  : item.stockLevel === "low"
                    ? "bg-amber-500"
                    : item.stockLevel === "good"
                      ? "bg-green-500"
                      : "bg-blue-500"
              }`}
              style={{ width: `${getStockPercentage()}%` }}
            ></div>
          </div>
        </div>

        {/* Alert */}
        {item.alertType && item.alertMessage && (
          <div
            className={`p-3 rounded-lg border mb-4 ${alertTypeConfig[item.alertType].color}`}
          >
            <div className="flex items-center space-x-2">
              <AlertTriangleIcon className="w-4 h-4" />

              <span className="text-sm font-medium">{item.alertMessage}</span>
            </div>
          </div>
        )}

        {/* Usage Rules */}
        {item.usageRules.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-slate-700 mb-2">
              Usage Rules
            </h4>
            <div className="space-y-1">
              {item.usageRules.slice(0, 2).map((rule, index) => (
                <div
                  key={index}
                  className="text-sm text-slate-600 flex items-center justify-between"
                >
                  <span>{rule.service}</span>
                  <span className="text-slate-500">
                    {rule.location} • {rule.usage} {rule.frequency}
                  </span>
                </div>
              ))}
              {item.usageRules.length > 2 && (
                <div className="text-xs text-slate-500">
                  +{item.usageRules.length - 2} more rules
                </div>
              )}
            </div>
          </div>
        )}

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
          <div>
            <div className="text-sm text-slate-600">Daily Usage</div>
            <div className="font-semibold text-slate-900">
              {item.dailyUsage}
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-600">Monthly Cost</div>
            <div className="font-semibold text-slate-900">
              {formatCurrency(item.monthlyCost)}
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-600">Waste %</div>
            <div
              className={`font-semibold ${
                item.wastePercentage > 5
                  ? "text-red-600"
                  : item.wastePercentage > 2
                    ? "text-amber-600"
                    : "text-green-600"
              }`}
            >
              {item.wastePercentage}%
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-600">Total Value</div>
            <div className="font-semibold text-slate-900">
              {formatCurrency(item.totalValue)}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-4">
          <div className="text-xs text-slate-500">
            Last restocked: {formatDate(item.lastRestocked)}
          </div>
          <div className="text-xs text-slate-500">{item.supplier}</div>
        </div>
      </div>
    </div>
  );
};

export default InventoryItemCard;
