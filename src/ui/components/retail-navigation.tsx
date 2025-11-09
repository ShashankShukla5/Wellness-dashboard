import { useState } from "react";
import { Link } from "react-router-dom";
import {
  PlusIcon,
  SparklesIcon,
  DumbbellIcon,
  CalendarIcon,
  PackageIcon,
  StarIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface RetailNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onAddProduct: (productData: any) => void;
  isSticky?: boolean;
}

const tabs = [
  {
    id: "spa",
    label: "Spa",
    icon: SparklesIcon,
    count: 45,
  },
  {
    id: "fitness",
    label: "Fitness",
    icon: DumbbellIcon,
    count: 38,
  },
  {
    id: "other",
    label: "Other",
    icon: StarIcon,
    count: 20,
  },
];

export default function RetailNavigation({
  activeTab,
  onTabChange,
  onAddProduct,
  isSticky = true,
}: RetailNavigationProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newProductData, setNewProductData] = useState({
    title: "",
    category: "",
    description: "",
    price: "",
    costPrice: "",
    sku: "",
    brand: "",
    supplier: "",
    stock: "",
  });

  const handleTabClick = (tabId: string) => {
    onTabChange(tabId);
  };

  const handleAddProduct = () => {
    onAddProduct(newProductData);
    setIsAddDialogOpen(false);
    setNewProductData({
      title: "",
      category: "",
      description: "",
      price: "",
      costPrice: "",
      sku: "",
      brand: "",
      supplier: "",
      stock: "",
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setNewProductData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div
      className={`bg-white border-b border-slate-200/60 ${isSticky ? "sticky top-0 z-40" : ""}`}
    >
      <div className="px-6 py-3">
        {/* Secondary Stats Row */}
        <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
          <div className="flex items-center space-x-4">
            <span>Active: {tabs.find((t) => t.id === activeTab)?.count}</span>
            <span>•</span>
            <span>Avg Rating: 4.6</span>
            <span>•</span>
            <span>Total Revenue: $89.4K</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          {/* Navigation Tabs */}
          <div className="flex items-center space-x-0">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`relative flex items-center space-x-2 px-3 py-2 font-medium text-sm transition-all duration-200 border-b-2 ${
                    isActive
                      ? "text-indigo-700 border-indigo-600"
                      : "text-slate-600 hover:text-slate-900 border-transparent hover:border-slate-300"
                  }`}
                >
                  <Icon className="w-4 h-4" />

                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                      isActive
                        ? "bg-indigo-100 text-indigo-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Add Product Button */}
          <Link to="/retail/new">
            <Button
              size="sm"
              className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-sm rounded-lg font-medium h-8 px-3 text-xs"
            >
              <PlusIcon className="w-3 h-3 mr-1" />
              Add Product
            </Button>
          </Link>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild className="hidden">
              <Button
                size="sm"
                className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-sm rounded-lg font-medium h-8 px-3 text-xs"
              >
                <PlusIcon className="w-3 h-3 mr-1" />
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
                <DialogDescription>
                  Create a new retail product that can be sold through your POS
                  system. This will integrate with your existing inventory and
                  sales tracking.
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Product Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Wellness T-Shirt"
                      value={newProductData.title}
                      onChange={(e) =>
                        handleInputChange("title", e.target.value)
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select
                      value={newProductData.category}
                      onValueChange={(value) =>
                        handleInputChange("category", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="spa">Spa</SelectItem>
                        <SelectItem value="fitness">Fitness</SelectItem>
                        <SelectItem value="events">Events</SelectItem>
                        <SelectItem value="retail">Retail</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the product and its benefits..."
                    value={newProductData.description}
                    onChange={(e) =>
                      handleInputChange("description", e.target.value)
                    }
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Retail Price ($)</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      placeholder="29.99"
                      value={newProductData.price}
                      onChange={(e) =>
                        handleInputChange("price", e.target.value)
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="costPrice">Cost Price ($)</Label>
                    <Input
                      id="costPrice"
                      type="number"
                      step="0.01"
                      placeholder="15.00"
                      value={newProductData.costPrice}
                      onChange={(e) =>
                        handleInputChange("costPrice", e.target.value)
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stock">Initial Stock</Label>
                    <Input
                      id="stock"
                      type="number"
                      placeholder="50"
                      value={newProductData.stock}
                      onChange={(e) =>
                        handleInputChange("stock", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sku">SKU</Label>
                    <Input
                      id="sku"
                      placeholder="e.g., NWT-001-BLK-M"
                      value={newProductData.sku}
                      onChange={(e) => handleInputChange("sku", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="brand">Brand</Label>
                    <Input
                      id="brand"
                      placeholder="e.g., Nuera Wellness"
                      value={newProductData.brand}
                      onChange={(e) =>
                        handleInputChange("brand", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="supplier">Supplier</Label>
                  <Input
                    id="supplier"
                    placeholder="e.g., Local Apparel Co."
                    value={newProductData.supplier}
                    onChange={(e) =>
                      handleInputChange("supplier", e.target.value)
                    }
                  />
                </div>

                <div className="bg-slate-50 rounded-lg p-4">
                  <h4 className="font-medium text-slate-900 mb-2">
                    Integration Features
                  </h4>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• Automatic inventory tracking and low stock alerts</li>
                    <li>• Integration with POS system for seamless sales</li>
                    <li>• Barcode generation and scanning support</li>
                    <li>• Sales analytics and performance reporting</li>
                    <li>• Supplier management and reorder automation</li>
                    <li>• Multi-variant support (sizes, colors, etc.)</li>
                  </ul>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setIsAddDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAddProduct}
                  className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700"
                  disabled={!newProductData.title || !newProductData.category}
                >
                  Create Product
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
