import React, { useState } from "react";
import {
  ChevronUpIcon,
  ChevronDownIcon,
  AlertTriangleIcon,
  PackageIcon,
  MoreHorizontalIcon,
  EditIcon,
  CopyIcon,
  RefreshCwIcon,
  ArchiveIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link } from "react-router-dom";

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

interface InventoryTableProps {
  items: InventoryItem[];
  onEdit: (itemId: string) => void;
  onDuplicate: (itemId: string) => void;
  onReorder: (itemId: string) => void;
  onUpdateStock: (itemId: string) => void;
  onArchive: (itemId: string) => void;
}

type SortField = keyof InventoryItem;
type SortDirection = "asc" | "desc";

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

const InventoryTable: React.FC<InventoryTableProps> = ({
  items,
  onEdit,
  onDuplicate,
  onReorder,
  onUpdateStock,
  onArchive,
}) => {
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedItems = [...items].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortDirection === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    if (typeof aValue === "number" && typeof bValue === "number") {
      return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
    }

    return 0;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const getStockPercentage = (current: number, max: number) => {
    return Math.round((current / max) * 100);
  };

  const SortableHeader: React.FC<{
    field: SortField;
    children: React.ReactNode;
    className?: string;
  }> = ({ field, children, className = "" }) => (
    <TableHead
      className={`cursor-pointer hover:bg-slate-50 transition-colors ${className}`}
      onClick={() => handleSort(field)}
    >
      <div className="flex items-center space-x-1">
        <span>{children}</span>
        {sortField === field &&
          (sortDirection === "asc" ? (
            <ChevronUpIcon className="w-4 h-4" />
          ) : (
            <ChevronDownIcon className="w-4 h-4" />
          ))}
      </div>
    </TableHead>
  );

  return (
    <div className="bg-white rounded-xl border border-slate-200/60 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-200/60">
              <SortableHeader field="name" className="w-[300px]">
                Item
              </SortableHeader>
              <SortableHeader field="stockLevel" className="w-[120px]">
                Stock Level
              </SortableHeader>
              <SortableHeader field="currentStock" className="w-[100px]">
                Current
              </SortableHeader>
              <SortableHeader field="categoryLabel" className="w-[120px]">
                Category
              </SortableHeader>
              <SortableHeader field="location" className="w-[150px]">
                Location
              </SortableHeader>
              <SortableHeader field="dailyUsage" className="w-[100px]">
                Daily Usage
              </SortableHeader>
              <SortableHeader field="monthlyCost" className="w-[120px]">
                Monthly Cost
              </SortableHeader>
              <SortableHeader field="wastePercentage" className="w-[100px]">
                Waste %
              </SortableHeader>
              <TableHead className="w-[80px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedItems.map((item) => (
              <TableRow
                key={item.id}
                className={`border-slate-200/60 hover:bg-slate-50/50 transition-colors ${
                  item.needsAttention ? "bg-amber-50/30" : ""
                }`}
              >
                {/* Item */}
                <TableCell className="py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                      <PackageIcon className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <div className="font-medium text-slate-900">
                          {item.name}
                        </div>
                        {item.needsAttention && (
                          <AlertTriangleIcon className="w-4 h-4 text-amber-500" />
                        )}
                      </div>
                      <div className="text-sm text-slate-500">
                        {item.supplier}
                      </div>
                      <div className="text-xs text-slate-400">
                        Last restocked: {formatDate(item.lastRestocked)}
                      </div>
                    </div>
                  </div>
                </TableCell>

                {/* Stock Level */}
                <TableCell>
                  <Badge
                    className={stockLevelConfig[item.stockLevel].color}
                    variant="outline"
                  >
                    <div
                      className={`w-2 h-2 rounded-full mr-2 ${stockLevelConfig[item.stockLevel].dot}`}
                    ></div>
                    {stockLevelConfig[item.stockLevel].label}
                  </Badge>
                </TableCell>

                {/* Current Stock */}
                <TableCell>
                  <div className="space-y-1">
                    <div className="font-medium text-slate-900">
                      {item.currentStock} {item.unit}
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          item.stockLevel === "critical"
                            ? "bg-red-500"
                            : item.stockLevel === "low"
                              ? "bg-amber-500"
                              : item.stockLevel === "good"
                                ? "bg-green-500"
                                : "bg-blue-500"
                        }`}
                        style={{
                          width: `${getStockPercentage(item.currentStock, item.maxStock)}%`,
                        }}
                      ></div>
                    </div>
                    <div className="text-xs text-slate-500">
                      {getStockPercentage(item.currentStock, item.maxStock)}% of
                      max
                    </div>
                  </div>
                </TableCell>

                {/* Category */}
                <TableCell>
                  <Badge variant="outline" className="text-xs">
                    {item.categoryLabel}
                  </Badge>
                </TableCell>

                {/* Location */}
                <TableCell>
                  <div className="text-sm text-slate-600">{item.location}</div>
                </TableCell>

                {/* Daily Usage */}
                <TableCell>
                  <div className="font-medium text-slate-900">
                    {item.dailyUsage}
                  </div>
                  <div className="text-xs text-slate-500">per day</div>
                </TableCell>

                {/* Monthly Cost */}
                <TableCell>
                  <div className="font-medium text-slate-900">
                    {formatCurrency(item.monthlyCost)}
                  </div>
                  <div className="text-xs text-slate-500">
                    {formatCurrency(item.costPerUnit)} per {item.unit}
                  </div>
                </TableCell>

                {/* Waste % */}
                <TableCell>
                  <div
                    className={`font-medium ${
                      item.wastePercentage > 5
                        ? "text-red-600"
                        : item.wastePercentage > 2
                          ? "text-amber-600"
                          : "text-green-600"
                    }`}
                  >
                    {item.wastePercentage}%
                  </div>
                </TableCell>

                {/* Actions */}
                <TableCell>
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
                      <DropdownMenuItem
                        onClick={() => onArchive(item.id)}
                        className="text-red-600"
                      >
                        <ArchiveIcon className="w-4 h-4 mr-2" />
                        Archive
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default InventoryTable;
