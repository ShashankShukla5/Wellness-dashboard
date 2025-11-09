import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronUpIcon,
  ChevronDownIcon,
  AlertTriangleIcon,
  EditIcon,
  MoreHorizontalIcon,
  PowerIcon,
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
  needsAttention?: boolean;
  variants?: any[];
}

interface RetailTableProps {
  products: Product[];
  onEdit?: (productId: string) => void;
  onDuplicate?: (productId: string) => void;
  onToggleStatus?: (productId: string) => void;
  onDelete?: (productId: string) => void;
  onConfigure?: (productId: string) => void;
  onViewDetails?: (productId: string) => void;
  maxItems?: number;
  onViewMore?: () => void;
}

type SortField = "title" | "status" | "stock" | "category" | "operation";
type SortDirection = "asc" | "desc";

const categoryColors: { [key: string]: string } = {
  apparel: "bg-blue-50 text-blue-700",
  supplements: "bg-green-50 text-green-700",
  skincare: "bg-pink-50 text-pink-700",
  equipment: "bg-purple-50 text-purple-700",
  accessories: "bg-orange-50 text-orange-700",
  spa: "bg-pink-50 text-pink-700",
  fitness: "bg-blue-50 text-blue-700",
  retail: "bg-green-50 text-green-700",
  events: "bg-purple-50 text-purple-700",
  other: "bg-gray-50 text-gray-700",
};

const operationColors: { [key: string]: string } = {
  spa: "bg-pink-50 text-pink-700",
  fitness: "bg-blue-50 text-blue-700",
  other: "bg-gray-50 text-gray-700",
};

// Map categories to operations
const getOperationFromCategory = (category: string): string => {
  switch (category) {
    case "spa":
    case "skincare":
      return "spa";
    case "fitness":
    case "equipment":
    case "supplements":
      return "fitness";
    default:
      return "other";
  }
};

export default function RetailTable({
  products,
  onEdit,
  onDuplicate,
  onToggleStatus,
  onDelete,
  onConfigure,
  onViewDetails,
  maxItems,
  onViewMore,
}: RetailTableProps) {
  const [sortField, setSortField] = useState<SortField>("title");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedProducts = [...products].sort((a, b) => {
    let aValue: any;
    let bValue: any;

    switch (sortField) {
      case "title":
        aValue = a.title.toLowerCase();
        bValue = b.title.toLowerCase();
        break;
      case "status":
        aValue = a.status.toLowerCase();
        bValue = b.status.toLowerCase();
        break;
      case "stock":
        aValue = a.inventory.inStock;
        bValue = b.inventory.inStock;
        break;
      case "category":
        aValue = a.category.toLowerCase();
        bValue = b.category.toLowerCase();
        break;
      case "operation":
        aValue = getOperationFromCategory(a.category).toLowerCase();
        bValue = getOperationFromCategory(b.category).toLowerCase();
        break;
      default:
        return 0;
    }

    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  const displayedProducts = maxItems
    ? sortedProducts.slice(0, maxItems)
    : sortedProducts;

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === "asc" ? (
      <ChevronUpIcon className="w-4 h-4" />
    ) : (
      <ChevronDownIcon className="w-4 h-4" />
    );
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/60 overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-200/60">
              <TableHead>
                <button
                  onClick={() => handleSort("title")}
                  className="flex items-center space-x-1 font-medium text-slate-700 hover:text-slate-900"
                >
                  <span>Product</span>
                  <SortIcon field="title" />
                </button>
              </TableHead>
              <TableHead>
                <button
                  onClick={() => handleSort("status")}
                  className="flex items-center space-x-1 font-medium text-slate-700 hover:text-slate-900"
                >
                  <span>Status</span>
                  <SortIcon field="status" />
                </button>
              </TableHead>
              <TableHead>
                <button
                  onClick={() => handleSort("stock")}
                  className="flex items-center space-x-1 font-medium text-slate-700 hover:text-slate-900"
                >
                  <span>Inventory</span>
                  <SortIcon field="stock" />
                </button>
              </TableHead>
              <TableHead>
                <button
                  onClick={() => handleSort("category")}
                  className="flex items-center space-x-1 font-medium text-slate-700 hover:text-slate-900"
                >
                  <span>Category</span>
                  <SortIcon field="category" />
                </button>
              </TableHead>
              <TableHead>
                <button
                  onClick={() => handleSort("operation")}
                  className="flex items-center space-x-1 font-medium text-slate-700 hover:text-slate-900"
                >
                  <span>Operation</span>
                  <SortIcon field="operation" />
                </button>
              </TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayedProducts.map((product, index) => {
              const statusConfig =
                productStatusConfig[
                  product.status as keyof typeof productStatusConfig
                ];

              const categoryColor =
                categoryColors[product.category] ||
                "bg-slate-50 text-slate-700";
              const isLowStock =
                product.inventory.inStock <=
                product.inventory.lowStockThreshold;

              return (
                <TableRow
                  key={product.id}
                  className={`border-slate-200/60 hover:bg-slate-50/50 transition-colors ${
                    product.needsAttention ? "bg-amber-50/30" : ""
                  }`}
                  style={{
                    animation: `slideInUp 0.3s ease-out ${index * 0.05}s both`,
                  }}
                >
                  <TableCell>
                    <div className="flex items-start space-x-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium text-slate-900 truncate">
                            {product.title}
                          </h4>
                          {product.isPopular && (
                            <Badge
                              variant="secondary"
                              className="bg-indigo-100 text-indigo-700 text-xs"
                            >
                              Popular
                            </Badge>
                          )}
                          {product.needsAttention && (
                            <AlertTriangleIcon className="w-4 h-4 text-amber-500" />
                          )}
                        </div>
                        <div className="text-xs text-slate-500">
                          {product.brand}
                        </div>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`${statusConfig.color}`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${statusConfig.dot} mr-1.5`}
                      ></div>
                      {statusConfig.label}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <div className="space-y-1">
                      <div
                        className={`font-medium ${
                          isLowStock ? "text-red-600" : "text-slate-900"
                        }`}
                      >
                        {product.inventory.inStock}{" "}
                        {product.variants && product.variants.length > 0
                          ? `for ${product.variants.length} variants`
                          : "units"}
                      </div>
                      {isLowStock && (
                        <Badge variant="destructive" className="text-xs">
                          Low Stock
                        </Badge>
                      )}
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`text-xs ${categoryColor} border-current`}
                    >
                      {product.category}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        operationColors[
                          getOperationFromCategory(product.category)
                        ]
                      } border-current`}
                    >
                      {getOperationFromCategory(product.category)
                        .charAt(0)
                        .toUpperCase() +
                        getOperationFromCategory(product.category).slice(1)}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Link to={`/retail/edit/${product.id}`}>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 w-8 p-0"
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                        >
                          <EditIcon className="w-4 h-4" />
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
                          <Link to={`/retail/product/${product.id}`}>
                            <DropdownMenuItem>
                              <EyeIcon className="w-4 h-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                          </Link>
                          <Link to={`/retail/edit/${product.id}`}>
                            <DropdownMenuItem
                              onClick={(e) => {
                                e.stopPropagation();
                              }}
                            >
                              <EditIcon className="w-4 h-4 mr-2" />
                              Edit Product
                            </DropdownMenuItem>
                          </Link>
                          <DropdownMenuItem
                            onClick={() => onDuplicate?.(product.id)}
                          >
                            <CopyIcon className="w-4 h-4 mr-2" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => onConfigure?.(product.id)}
                          >
                            <SettingsIcon className="w-4 h-4 mr-2" />
                            Configure
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />

                          <DropdownMenuItem
                            onClick={() => onToggleStatus?.(product.id)}
                          >
                            <PowerIcon className="w-4 h-4 mr-2" />

                            {product.status === "active"
                              ? "Deactivate"
                              : "Activate"}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />

                          <DropdownMenuItem
                            onClick={() => onDelete?.(product.id)}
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
              );
            })}
          </TableBody>
        </Table>
      </div>

      <style jsx>
        {`
          @keyframes slideInUp {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
}
