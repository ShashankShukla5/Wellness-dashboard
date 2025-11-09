import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangleIcon,
  PackageIcon,
  TruckIcon,
  InfoIcon,
  PlusIcon,
} from "lucide-react";
import BarcodeSKUManager from "@/ui/components/barcode-sku-manager";

interface BarcodeData {
  id: string;
  value: string;
  format: string;
  isPrimary: boolean;
  isValid: boolean;
  source: "manual" | "scanned" | "generated" | "imported";
  createdAt: string;
  lastScanned?: string;
  scanCount: number;
}

interface SKUData {
  internal: string;
  supplier: string;
  manufacturer: string;
  upc: string;
  ean: string;
  isbn?: string;
  gtin?: string;
}

interface InventoryData {
  trackInventory: boolean;
  allowOverselling: boolean;
  stock: number;
  lowStockThreshold: number;
  reorderPoint: number;
  supplier: {
    name: string;
    supplierSku: string;
    contactEmail: string;
    leadTimeDays: number;
    minimumOrderQuantity: number;
    notes: string;
  };
  barcodes: BarcodeData[];
  sku: SKUData;
}

interface RetailProductEditInventoryProps {
  product?: {
    id: string;
    title: string;
    inventory?: InventoryData;
  };
  onUpdate: (inventory: InventoryData) => void;
}

export default function RetailProductEditInventory({
  product,
  onUpdate,
}: RetailProductEditInventoryProps) {
  const [inventory, setInventory] = useState<InventoryData>(
    product?.inventory || {
      trackInventory: true,
      allowOverselling: false,
      stock: 0,
      lowStockThreshold: 5,
      reorderPoint: 20,
      supplier: {
        name: "",
        supplierSku: "",
        contactEmail: "",
        leadTimeDays: 7,
        minimumOrderQuantity: 1,
        notes: "",
      },
      barcodes: [],
      sku: {
        internal: "",
        supplier: "",
        manufacturer: "",
        upc: "",
        ean: "",
        isbn: "",
        gtin: "",
      },
    }
  );

  const handleUpdate = (updates: Partial<InventoryData>) => {
    const updatedInventory = { ...inventory, ...updates };
    setInventory(updatedInventory);
    onUpdate(updatedInventory);
  };

  const handleBarcodeSkuUpdate = (data: {
    barcodes: BarcodeData[];
    sku: SKUData;
  }) => {
    handleUpdate({ barcodes: data.barcodes, sku: data.sku });
  };

  const handleInventoryUpdate = (field: string, value: number) => {
    handleUpdate({ [field]: value });
  };

  const handleSupplierUpdate = (field: string, value: string | number) => {
    const updatedSupplier = {
      ...inventory.supplier,
      [field]: value,
    };
    handleUpdate({ supplier: updatedSupplier });
  };

  const isLowStock = () => {
    return inventory.stock <= inventory.lowStockThreshold;
  };

  const needsReorder = () => {
    return inventory.stock <= inventory.reorderPoint;
  };

  return (
    <div className="space-y-6">
      {/* Inventory Tracking */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <PackageIcon className="w-5 h-5 mr-2" />
            Inventory Tracking
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-slate-900">Track inventory</h4>
              <p className="text-sm text-slate-600">
                Monitor stock levels and get low stock alerts
              </p>
            </div>
            <Switch
              checked={inventory.trackInventory}
              onCheckedChange={(trackInventory) =>
                handleUpdate({ trackInventory })
              }
            />
          </div>

          {inventory.trackInventory && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-slate-900">
                    Allow overselling
                  </h4>
                  <p className="text-sm text-slate-600">
                    Continue selling when out of stock
                  </p>
                </div>
                <Switch
                  checked={inventory.allowOverselling}
                  onCheckedChange={(allowOverselling) =>
                    handleUpdate({ allowOverselling })
                  }
                />
              </div>

              {/* Stock Overview */}
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-medium text-slate-900">Stock Overview</h4>
                  <div className="text-2xl font-bold text-slate-900">
                    {inventory.stock} units
                  </div>
                </div>

                {/* Alerts */}
                {isLowStock() && (
                  <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <AlertTriangleIcon className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />

                      <div className="text-sm">
                        <p className="font-medium text-amber-800">
                          Low stock alert
                        </p>
                        <p className="text-amber-700">
                          Current stock is running low
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {needsReorder() && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <AlertTriangleIcon className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />

                      <div className="text-sm">
                        <p className="font-medium text-red-800">
                          Reorder needed
                        </p>
                        <p className="text-red-700">
                          Stock has reached reorder point and needs restocking
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Inventory Fields */}
                <div className="space-y-4">
                  <div className="border border-slate-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h5 className="font-medium text-slate-900 flex items-center">
                          Inventory Management
                          {isLowStock() && (
                            <Badge
                              variant="destructive"
                              className="ml-2 text-xs"
                            >
                              Low stock
                            </Badge>
                          )}
                          {needsReorder() && (
                            <Badge
                              variant="outline"
                              className="ml-2 text-xs border-red-300 text-red-700"
                            >
                              Reorder
                            </Badge>
                          )}
                        </h5>
                        <p className="text-sm text-slate-600">
                          Manage stock levels and reorder settings
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="current-stock">Current stock</Label>
                        <Input
                          id="current-stock"
                          type="number"
                          value={inventory.stock}
                          onChange={(e) =>
                            handleInventoryUpdate(
                              "stock",
                              parseInt(e.target.value) || 0
                            )
                          }
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="low-stock-threshold">
                          Low stock threshold
                        </Label>
                        <Input
                          id="low-stock-threshold"
                          type="number"
                          value={inventory.lowStockThreshold}
                          onChange={(e) =>
                            handleInventoryUpdate(
                              "lowStockThreshold",
                              parseInt(e.target.value) || 0
                            )
                          }
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="reorder-point">Reorder point</Label>
                        <Input
                          id="reorder-point"
                          type="number"
                          value={inventory.reorderPoint}
                          onChange={(e) =>
                            handleInventoryUpdate(
                              "reorderPoint",
                              parseInt(e.target.value) || 0
                            )
                          }
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Supplier Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <TruckIcon className="w-5 h-5 mr-2" />
            Supplier Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="supplier-name">Supplier/Brand name</Label>
              <Input
                id="supplier-name"
                value={inventory.supplier.name}
                onChange={(e) => handleSupplierUpdate("name", e.target.value)}
                placeholder="e.g., Lululemon, Elemis"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="supplier-sku">Supplier SKU</Label>
              <Input
                id="supplier-sku"
                value={inventory.supplier.supplierSku}
                onChange={(e) =>
                  handleSupplierUpdate("supplierSku", e.target.value)
                }
                placeholder="Supplier's product code"
                className="mt-1"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="contact-email">Contact email</Label>
            <Input
              id="contact-email"
              type="email"
              value={inventory.supplier.contactEmail}
              onChange={(e) =>
                handleSupplierUpdate("contactEmail", e.target.value)
              }
              placeholder="supplier@example.com"
              className="mt-1"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="lead-time">Lead time (days)</Label>
              <Input
                id="lead-time"
                type="number"
                value={inventory.supplier.leadTimeDays}
                onChange={(e) =>
                  handleSupplierUpdate(
                    "leadTimeDays",
                    parseInt(e.target.value) || 0
                  )
                }
                className="mt-1"
              />

              <p className="text-xs text-slate-600 mt-1">
                How long it takes to receive new stock
              </p>
            </div>

            <div>
              <Label htmlFor="min-order">Minimum order quantity</Label>
              <Input
                id="min-order"
                type="number"
                value={inventory.supplier.minimumOrderQuantity}
                onChange={(e) =>
                  handleSupplierUpdate(
                    "minimumOrderQuantity",
                    parseInt(e.target.value) || 1
                  )
                }
                className="mt-1"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="supplier-notes">Notes</Label>
            <Textarea
              id="supplier-notes"
              value={inventory.supplier.notes}
              onChange={(e) => handleSupplierUpdate("notes", e.target.value)}
              placeholder="Additional supplier information, special terms, etc."
              className="mt-1"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Barcode & SKU Management */}
      <BarcodeSKUManager
        productId={product?.id}
        productTitle={product?.title}
        initialBarcodes={inventory.barcodes}
        initialSKU={inventory.sku}
        onUpdate={handleBarcodeSkuUpdate}
      />
    </div>
  );
}
