import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  PlusIcon,
  PackageIcon,
  DumbbellIcon,
  SparklesIcon,
  CreditCardIcon,
  SearchIcon,
  FilterIcon,
} from "lucide-react";
import {
  posProducts,
  posServices,
  posMemberships,
  type CartItem,
} from "@/ui/data/pos-data";

interface PosProductSelectorProps {
  searchQuery: string;
  onAddToCart: (item: CartItem) => void;
}

type CategoryType = "all" | "products" | "services" | "memberships";

const categories = [
  { id: "all", name: "Most Used", icon: SearchIcon },
  { id: "products", name: "Products", icon: PackageIcon },
  { id: "services", name: "Services", icon: DumbbellIcon },
  { id: "memberships", name: "Memberships", icon: CreditCardIcon },
];

export default function PosProductSelector({
  searchQuery,
  onAddToCart,
}: PosProductSelectorProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryType>("all");
  const [customItemName, setCustomItemName] = useState("");
  const [customItemPrice, setCustomItemPrice] = useState("");
  const [showCustomItem, setShowCustomItem] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  // Combine all items for searching with popularity scores
  const allItems = [
    ...posProducts.map((item, index) => ({
      ...item,
      type: "product" as const,
      popularity: 10 - index,
    })),
    ...posServices.map((item, index) => ({
      ...item,
      type: "service" as const,
      popularity: 8 - index,
    })),
    ...posMemberships.map((item, index) => ({
      ...item,
      type: "membership" as const,
      popularity: 6 - index,
    })),
  ];

  // Filter items based on category and search
  const filteredItems = allItems
    .filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.type === activeCategory.slice(0, -1);
      const matchesSearch =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      // Sort by popularity for "all" category, otherwise by name
      if (activeCategory === "all") {
        return b.popularity - a.popularity;
      }
      return a.name.localeCompare(b.name);
    });

  const handleAddToCart = (item: any) => {
    const cartItem: CartItem = {
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      category: item.category,
      type: item.type,
      practitioner: item.practitioner,
      duration: item.duration,
    };
    onAddToCart(cartItem);
  };

  const handleAddCustomItem = () => {
    if (customItemName && customItemPrice) {
      const customItem: CartItem = {
        id: `custom_${Date.now()}`,
        name: customItemName,
        price: parseFloat(customItemPrice),
        quantity: 1,
        category: "custom",
        type: "custom",
      };
      onAddToCart(customItem);
      setCustomItemName("");
      setCustomItemPrice("");
      setShowCustomItem(false);
    }
  };

  const getItemIcon = (type: string) => {
    switch (type) {
      case "product":
        return <PackageIcon className="w-4 h-4" />;

      case "service":
        return <DumbbellIcon className="w-4 h-4" />;

      case "membership":
        return <CreditCardIcon className="w-4 h-4" />;

      default:
        return <SparklesIcon className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "product":
        return "bg-blue-100 text-blue-800";
      case "service":
        return "bg-green-100 text-green-800";
      case "membership":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/60 p-4 h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <h3 className="text-base font-semibold text-slate-900">Add Items</h3>
          <Select
            value={activeCategory}
            onValueChange={(value: CategoryType) => setActiveCategory(value)}
          >
            <SelectTrigger className="w-32 h-8 text-xs border-slate-200/60">
              <FilterIcon className="w-3 h-3 mr-1" />

              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem
                  key={category.id}
                  value={category.id}
                  className="text-xs"
                >
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowCustomItem(!showCustomItem)}
          className="rounded-lg hover:bg-slate-50 text-xs h-8"
        >
          <PlusIcon className="w-3 h-3 mr-1" />
          Custom
        </Button>
      </div>

      {/* Custom Item Form */}
      {showCustomItem && (
        <div className="mb-4 p-3 bg-slate-50 rounded-lg border border-slate-200/60">
          <div className="flex space-x-2">
            <Input
              placeholder="Item name"
              value={customItemName}
              onChange={(e) => setCustomItemName(e.target.value)}
              className="rounded-lg text-sm h-9"
            />

            <Input
              placeholder="$0.00"
              type="number"
              step="0.01"
              value={customItemPrice}
              onChange={(e) => setCustomItemPrice(e.target.value)}
              className="rounded-lg text-sm h-9 w-20"
            />

            <Button
              onClick={handleAddCustomItem}
              disabled={!customItemName || !customItemPrice}
              size="sm"
              className="bg-indigo-600 hover:bg-indigo-700 rounded-lg h-9"
            >
              Add
            </Button>
          </div>
        </div>
      )}

      {/* Items List - Compact */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {filteredItems.length > 0 ? (
          filteredItems.slice(0, 8).map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 border border-slate-200/60 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="flex items-center space-x-3 flex-1">
                <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                  {getItemIcon(item.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-medium text-slate-900">
                      {item.name}
                    </h4>
                    <Badge
                      className={`text-xs ${getTypeColor(item.type)}`}
                      variant="secondary"
                    >
                      {item.type === "product"
                        ? "P"
                        : item.type === "service"
                          ? "S"
                          : "M"}
                    </Badge>
                  </div>
                  <div className="text-xs text-slate-600">
                    {item.category}
                    {hoveredItem === item.id && (
                      <>
                        {item.practitioner && ` • ${item.practitioner}`}
                        {item.duration && ` • ${item.duration}min`}
                        {item.stock && ` • Stock: ${item.stock}`}
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="text-right">
                  <div className="text-sm font-bold text-slate-900">
                    ${item.price.toFixed(2)}
                  </div>
                </div>
                <Button
                  size="sm"
                  onClick={() => handleAddToCart(item)}
                  className="bg-indigo-600 hover:bg-indigo-700 rounded-lg h-8 w-8 p-0"
                >
                  <PlusIcon className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <SearchIcon className="w-6 h-6 text-slate-400" />
            </div>
            <h4 className="text-sm font-medium text-slate-900 mb-1">
              No items found
            </h4>
            <p className="text-xs text-slate-600">Try adjusting your filter</p>
          </div>
        )}
      </div>
    </div>
  );
}
