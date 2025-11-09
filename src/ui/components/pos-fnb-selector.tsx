import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { SearchIcon, PlusIcon, ClockIcon, StarIcon } from "lucide-react";
import { posProducts, type CartItem } from "@/ui/data/pos-data";

interface PosFnbSelectorProps {
  searchQuery: string;
  onAddToCart: (item: CartItem) => void;
}

export default function PosFnbSelector({
  searchQuery,
  onAddToCart,
}: PosFnbSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // F&B categories
  const fnbCategories = [
    { id: "all", label: "All F&B", count: 0 },
    { id: "smoothies", label: "Smoothies", count: 0 },
    { id: "protein-shakes", label: "Protein Shakes", count: 0 },
    { id: "coffee", label: "Coffee", count: 0 },
    { id: "cold-beverages", label: "Cold Drinks", count: 0 },
    { id: "healthy-snacks", label: "Healthy Snacks", count: 0 },
  ];

  // Get F&B items
  const fnbItems = posProducts.filter((product) =>
    [
      "smoothies",
      "protein-shakes",
      "coffee",
      "cold-beverages",
      "healthy-snacks",
    ].includes(product.category)
  );

  // Update category counts
  fnbCategories.forEach((category) => {
    if (category.id === "all") {
      category.count = fnbItems.length;
    } else {
      category.count = fnbItems.filter(
        (item) => item.category === category.id
      ).length;
    }
  });

  // Filter items based on category and search
  const getFilteredItems = () => {
    let items = fnbItems;

    // Filter by category
    if (selectedCategory !== "all") {
      items = items.filter((item) => item.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (item.description &&
            item.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Sort by popularity and name
    return items.sort((a, b) => {
      if (a.isPopular && !b.isPopular) return -1;
      if (!a.isPopular && b.isPopular) return 1;
      return a.name.localeCompare(b.name);
    });
  };

  const getCategoryBadgeColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "smoothies":
        return "bg-green-100 text-green-800";
      case "protein-shakes":
        return "bg-blue-100 text-blue-800";
      case "coffee":
        return "bg-amber-100 text-amber-800";
      case "cold-beverages":
        return "bg-cyan-100 text-cyan-800";
      case "healthy-snacks":
        return "bg-emerald-100 text-emerald-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleAddToCart = (item: any) => {
    const cartItem: CartItem = {
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      category: item.category,
      type: "product",
      description: item.description,
      sku: item.sku,
      barcode: item.barcode,
    };
    onAddToCart(cartItem);
  };

  return (
    <div className="space-y-4">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {fnbCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${
              selectedCategory === category.id
                ? "bg-indigo-100 text-indigo-800 border border-indigo-200"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200"
            }`}
          >
            {category.label}
            <span className="ml-1 text-xs opacity-75">({category.count})</span>
          </button>
        ))}
      </div>

      {/* F&B Items Grid */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {getFilteredItems().length === 0 ? (
          <div className="text-center py-8 bg-slate-50 rounded-lg border border-slate-200">
            <SearchIcon className="w-8 h-8 text-slate-300 mx-auto mb-2" />

            <p className="text-slate-500 mb-1">No F&B items found</p>
            <p className="text-sm text-slate-400">
              Try adjusting your search or category filter
            </p>
          </div>
        ) : (
          getFilteredItems().map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-medium text-slate-900">{item.name}</h3>
                  <Badge
                    variant="secondary"
                    className={`text-xs ${getCategoryBadgeColor(item.category)}`}
                  >
                    {item.category.replace("-", " ")}
                  </Badge>
                  {item.isPopular && (
                    <Badge className="text-xs bg-orange-100 text-orange-700 border-orange-200">
                      <StarIcon className="w-3 h-3 mr-1" />
                      Popular
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-slate-600 mb-2">
                  {item.description}
                </p>
                <div className="flex items-center space-x-4 text-xs text-slate-500">
                  {item.prepTime !== undefined && (
                    <div className="flex items-center">
                      <ClockIcon className="w-3 h-3 mr-1" />

                      {item.prepTime === 0
                        ? "Ready to serve"
                        : `${item.prepTime} min prep`}
                    </div>
                  )}
                  {item.stock !== undefined && (
                    <div>
                      {item.stock === 0
                        ? "Made to order"
                        : `${item.stock} in stock`}
                    </div>
                  )}
                  {item.sku && <div className="font-mono">SKU: {item.sku}</div>}
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <span className="font-semibold text-slate-900">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
                <Button
                  size="sm"
                  onClick={() => handleAddToCart(item)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full w-8 h-8 p-0 flex-shrink-0"
                >
                  <PlusIcon className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Quick Stats */}
      {getFilteredItems().length > 0 && (
        <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">
              Showing {getFilteredItems().length} F&B items
            </span>
            <div className="flex items-center space-x-4 text-slate-500">
              <span>
                {getFilteredItems().filter((item) => item.isPopular).length}{" "}
                popular
              </span>
              <span>
                {
                  getFilteredItems().filter((item) => item.prepTime === 0)
                    .length
                }{" "}
                ready to serve
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
