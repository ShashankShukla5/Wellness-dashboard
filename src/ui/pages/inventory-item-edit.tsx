import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeftIcon, SaveIcon, MoreHorizontalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import InventoryItemUsageRules from "@/ui/components/inventory-item-usage-rules";
import { inventoryItems } from "@/ui/data/inventory-data";

const InventoryItemEdit: React.FC = () => {
  const { itemId } = useParams();
  const [isSaving, setIsSaving] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  // Find the item or create new one
  const existingItem = inventoryItems.find((item) => item.id === itemId);
  const isNewItem = !existingItem;

  const [formData, setFormData] = useState({
    name: existingItem?.name || "",
    category: existingItem?.category || "",
    location: existingItem?.location || "",
    currentStock: existingItem?.currentStock || 0,
    minStock: existingItem?.minStock || 0,
    maxStock: existingItem?.maxStock || 0,
    unit: existingItem?.unit || "",
    costPerUnit: existingItem?.costPerUnit || 0,
    supplier: existingItem?.supplier || "",
    barcode: existingItem?.barcode || "",
    expiryDate: existingItem?.expiryDate || "",
    usageRules: existingItem?.usageRules || [],
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setIsDirty(true);
  };

  const handleUsageRulesUpdate = (rules: any[]) => {
    handleInputChange("usageRules", rules);
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate save
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    setIsDirty(false);
    console.log("Saved item:", formData);
  };

  const handleBack = () => {
    console.log("Navigate back to inventory");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBack}
                className="rounded-xl"
              >
                <ArrowLeftIcon className="w-4 h-4 mr-2" />
                Back to Inventory
              </Button>
              <div>
                <h1 className="text-xl font-semibold text-slate-900">
                  {isNewItem ? "Add New Item" : formData.name}
                </h1>
                <p className="text-sm text-slate-600">
                  {isNewItem
                    ? "Create a new inventory item"
                    : `Item ID: ${itemId}`}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm" className="rounded-xl">
                Preview
              </Button>
              <Button
                onClick={handleSave}
                disabled={isSaving || !isDirty}
                size="sm"
                className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl"
              >
                {isSaving ? (
                  <>Saving...</>
                ) : (
                  <>
                    <SaveIcon className="w-4 h-4 mr-2" />
                    Save
                  </>
                )}
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="rounded-xl">
                    <MoreHorizontalIcon className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Duplicate Item</DropdownMenuItem>
                  <DropdownMenuItem>Export Data</DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600">
                    Archive Item
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>
                  Essential details about this inventory item
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="name">Item Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Enter item name"
                    className="mt-1"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) =>
                        handleInputChange("category", value)
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="spa-consumables">
                          Spa Consumables
                        </SelectItem>
                        <SelectItem value="fitness-equipment">
                          Fitness Equipment
                        </SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                        <SelectItem value="cleaning">
                          Cleaning Supplies
                        </SelectItem>
                        <SelectItem value="office">Office Supplies</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) =>
                        handleInputChange("location", e.target.value)
                      }
                      placeholder="Storage location"
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="unit">Unit of Measurement</Label>
                    <Input
                      id="unit"
                      value={formData.unit}
                      onChange={(e) =>
                        handleInputChange("unit", e.target.value)
                      }
                      placeholder="e.g., bottles, pieces, sets"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="costPerUnit">Cost per Unit</Label>
                    <Input
                      id="costPerUnit"
                      type="number"
                      step="0.01"
                      value={formData.costPerUnit}
                      onChange={(e) =>
                        handleInputChange(
                          "costPerUnit",
                          parseFloat(e.target.value) || 0
                        )
                      }
                      placeholder="0.00"
                      className="mt-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stock Management */}
            <Card>
              <CardHeader>
                <CardTitle>Stock Management</CardTitle>
                <CardDescription>
                  Current stock levels and reorder thresholds
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="currentStock">Current Stock</Label>
                    <Input
                      id="currentStock"
                      type="number"
                      value={formData.currentStock}
                      onChange={(e) =>
                        handleInputChange(
                          "currentStock",
                          parseInt(e.target.value) || 0
                        )
                      }
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="minStock">Minimum Stock</Label>
                    <Input
                      id="minStock"
                      type="number"
                      value={formData.minStock}
                      onChange={(e) =>
                        handleInputChange(
                          "minStock",
                          parseInt(e.target.value) || 0
                        )
                      }
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="maxStock">Maximum Stock</Label>
                    <Input
                      id="maxStock"
                      type="number"
                      value={formData.maxStock}
                      onChange={(e) =>
                        handleInputChange(
                          "maxStock",
                          parseInt(e.target.value) || 0
                        )
                      }
                      className="mt-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Usage Rules */}
            <InventoryItemUsageRules
              usageRules={formData.usageRules}
              onUpdate={handleUsageRulesUpdate}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Supplier Information */}
            <Card>
              <CardHeader>
                <CardTitle>Supplier Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="supplier">Supplier</Label>
                  <Input
                    id="supplier"
                    value={formData.supplier}
                    onChange={(e) =>
                      handleInputChange("supplier", e.target.value)
                    }
                    placeholder="Supplier name"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="barcode">Barcode/SKU</Label>
                  <Input
                    id="barcode"
                    value={formData.barcode}
                    onChange={(e) =>
                      handleInputChange("barcode", e.target.value)
                    }
                    placeholder="Product barcode"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="expiryDate">Expiry Date</Label>
                  <Input
                    id="expiryDate"
                    type="date"
                    value={formData.expiryDate}
                    onChange={(e) =>
                      handleInputChange("expiryDate", e.target.value)
                    }
                    className="mt-1"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            {!isNewItem && (
              <Card>
                <CardHeader>
                  <CardTitle>Usage Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Daily Usage</span>
                    <span className="text-sm font-medium">
                      {existingItem?.dailyUsage}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Monthly Cost</span>
                    <span className="text-sm font-medium">
                      ${existingItem?.monthlyCost}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Waste %</span>
                    <span className="text-sm font-medium">
                      {existingItem?.wastePercentage}%
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryItemEdit;
