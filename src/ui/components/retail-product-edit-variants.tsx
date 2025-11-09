import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  SettingsIcon,
  PlusIcon,
  XIcon,
  EditIcon,
  CopyIcon,
  TrashIcon,
} from "lucide-react";

interface ProductVariant {
  id: string;
  sku: string;
  barcode?: string;
  price: number;
  memberPrice?: number;
  costPrice: number;
  taxClass: string;
  stock: { [location: string]: number };
  options: { [key: string]: string };
}

interface RetailProductEditVariantsProps {
  product: {
    id: string;
    title: string;
    category: string;
    variants?: ProductVariant[];
  };
  onUpdate: (variants: ProductVariant[]) => void;
}

const taxClasses = [
  { value: "standard", label: "Standard (20%)" },
  { value: "reduced", label: "Reduced (5%)" },
  { value: "zero", label: "Zero rate (0%)" },
  { value: "exempt", label: "Exempt" },
];

const locations = [
  { id: "spa-shop", name: "Spa Shop" },
  { id: "fitness-shop", name: "Fitness Shop" },
  { id: "warehouse", name: "Warehouse" },
];

const optionsByCategory = {
  apparel: ["Size", "Color", "Material"],
  skincare: ["Size", "Scent", "Type"],
  supplements: ["Flavor", "Size", "Type"],
  equipment: ["Color", "Size", "Weight"],
  other: ["Size", "Color", "Type"],
};

export default function RetailProductEditVariants({
  product,
  onUpdate,
}: RetailProductEditVariantsProps) {
  const [variants, setVariants] = useState<ProductVariant[]>(
    product.variants || []
  );

  const availableOptions =
    optionsByCategory[product.category as keyof typeof optionsByCategory] ||
    optionsByCategory.other;

  const handleAddVariant = () => {
    const newVariant: ProductVariant = {
      id: `variant_${Date.now()}`,
      sku: `${product.id.toUpperCase()}-${variants.length + 1}`,
      barcode: "",
      price: 0,
      memberPrice: 0,
      costPrice: 0,
      taxClass: "standard",
      stock: {
        "spa-shop": 0,
        "fitness-shop": 0,
        warehouse: 0,
      },
      options: {},
    };

    const updatedVariants = [...variants, newVariant];
    setVariants(updatedVariants);
    onUpdate(updatedVariants);
  };

  const handleUpdateVariant = (
    variantId: string,
    field: string,
    value: any
  ) => {
    const updatedVariants = variants.map((variant) =>
      variant.id === variantId ? { ...variant, [field]: value } : variant
    );
    setVariants(updatedVariants);
    onUpdate(updatedVariants);
  };

  const handleUpdateStock = (
    variantId: string,
    location: string,
    value: number
  ) => {
    const updatedVariants = variants.map((variant) =>
      variant.id === variantId
        ? { ...variant, stock: { ...variant.stock, [location]: value } }
        : variant
    );
    setVariants(updatedVariants);
    onUpdate(updatedVariants);
  };

  const handleUpdateOption = (
    variantId: string,
    optionName: string,
    value: string
  ) => {
    const updatedVariants = variants.map((variant) =>
      variant.id === variantId
        ? { ...variant, options: { ...variant.options, [optionName]: value } }
        : variant
    );
    setVariants(updatedVariants);
    onUpdate(updatedVariants);
  };

  const handleDuplicateVariant = (variantId: string) => {
    const originalVariant = variants.find((v) => v.id === variantId);
    if (!originalVariant) return;

    const duplicatedVariant: ProductVariant = {
      ...originalVariant,
      id: `variant_${Date.now()}`,
      sku: `${originalVariant.sku}-COPY`,
    };

    const updatedVariants = [...variants, duplicatedVariant];
    setVariants(updatedVariants);
    onUpdate(updatedVariants);
  };

  const handleDeleteVariant = (variantId: string) => {
    const updatedVariants = variants.filter(
      (variant) => variant.id !== variantId
    );
    setVariants(updatedVariants);
    onUpdate(updatedVariants);
  };

  const getTotalStock = (variant: ProductVariant) => {
    return Object.values(variant.stock).reduce((sum, stock) => sum + stock, 0);
  };

  const getPriceRange = () => {
    if (variants.length === 0) return "No variants";
    const prices = variants.map((v) => v.price).filter((p) => p > 0);
    if (prices.length === 0) return "No prices set";
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return min === max
      ? `$${min.toFixed(2)}`
      : `$${min.toFixed(2)} - $${max.toFixed(2)}`;
  };

  const [options, setOptions] = useState([
    {
      name: "Size",
      values: ["XS", "S", "M", "L", "XL", "XXL"],
    },
    { name: "Color", values: ["Black", "White", "Navy", "Gray"] },
    { name: "Material", values: ["Cotton", "Polyester", "Blend"] },
  ]);

  const handleBulkPriceUpdate = (percentage: number) => {
    const updatedVariants = variants.map((variant) => ({
      ...variant,
      price: Math.round(variant.price * (1 + percentage / 100) * 100) / 100,
    }));

    setVariants(updatedVariants);
    onUpdate(updatedVariants);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center">
            <SettingsIcon className="w-5 h-5 mr-2" />
            Variants & Options
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Select
              onValueChange={(value) => handleBulkPriceUpdate(parseInt(value))}
            >
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Bulk actions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">Increase 10%</SelectItem>
                <SelectItem value="20">Increase 20%</SelectItem>
                <SelectItem value="-10">Decrease 10%</SelectItem>
                <SelectItem value="-20">Decrease 20%</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleAddVariant} size="sm">
              <PlusIcon className="w-4 h-4 mr-2" />
              Add Variant
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {variants.length === 0 ? (
          <div className="text-center py-8 border-2 border-dashed border-slate-300 rounded-lg">
            <SettingsIcon className="w-8 h-8 mx-auto text-slate-400 mb-2" />

            <h3 className="text-lg font-medium text-slate-900 mb-2">
              No variants configured
            </h3>
            <p className="text-slate-500 mb-4">
              Create variants for different sizes, colors, scents, or pack sizes
            </p>
            <Button onClick={handleAddVariant}>
              <PlusIcon className="w-4 h-4 mr-2" />
              Add First Variant
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Options Configuration */}
            <div>
              <h4 className="text-sm font-medium text-slate-700 mb-3">
                Available Options
              </h4>
              <div className="flex flex-wrap gap-2">
                {options.map((option, index) => (
                  <Badge key={index} variant="outline" className="px-3 py-1">
                    {option.name}: {option.values.join(", ")}
                  </Badge>
                ))}
                <Button variant="outline" size="sm" className="h-7">
                  <PlusIcon className="w-3 h-3 mr-1" />
                  Add Option
                </Button>
              </div>
            </div>

            {/* Variants Table */}
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead className="w-12"></TableHead>
                    <TableHead>Variant</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Barcode</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Member Price</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead>Tax Class</TableHead>
                    {locations.map((location) => (
                      <TableHead key={location.id}>{location.name}</TableHead>
                    ))}
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {variants.map((variant, index) => (
                    <TableRow key={variant.id} className="hover:bg-slate-50">
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDuplicateVariant(variant.id)}
                            className="h-6 w-6 p-0"
                          >
                            <CopyIcon className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="cursor-pointer hover:bg-slate-100 px-2 py-1 rounded">
                          {Object.entries(variant.options).length > 0
                            ? Object.entries(variant.options)
                                .map(([k, v]) => `${k}: ${v}`)
                                .join(", ")
                            : "Click to edit"}
                        </div>
                      </TableCell>

                      <TableCell>
                        <Input
                          value={variant.sku}
                          onChange={(e) =>
                            handleUpdateVariant(
                              variant.id,
                              "sku",
                              e.target.value
                            )
                          }
                          className="h-8 w-24"
                          placeholder="SKU"
                        />
                      </TableCell>

                      <TableCell>
                        <Input
                          value={variant.barcode || ""}
                          onChange={(e) =>
                            handleUpdateVariant(
                              variant.id,
                              "barcode",
                              e.target.value
                            )
                          }
                          className="h-8 w-32"
                          placeholder="Barcode/GTIN"
                        />
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center">
                          <span className="text-sm mr-1">$</span>
                          <Input
                            type="number"
                            value={variant.price}
                            onChange={(e) =>
                              handleUpdateVariant(
                                variant.id,
                                "price",
                                parseFloat(e.target.value)
                              )
                            }
                            className="h-8 w-20"
                          />
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center">
                          <span className="text-sm mr-1">$</span>
                          <Input
                            type="number"
                            value={variant.memberPrice || ""}
                            onChange={(e) =>
                              handleUpdateVariant(
                                variant.id,
                                "memberPrice",
                                parseFloat(e.target.value)
                              )
                            }
                            className="h-8 w-20"
                            placeholder="Same"
                          />
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center">
                          <span className="text-sm mr-1">$</span>
                          <Input
                            type="number"
                            value={variant.costPrice || ""}
                            onChange={(e) =>
                              handleUpdateVariant(
                                variant.id,
                                "costPrice",
                                parseFloat(e.target.value)
                              )
                            }
                            className="h-8 w-20"
                            placeholder="0.00"
                          />
                        </div>
                      </TableCell>

                      <TableCell>
                        <Select
                          value={variant.taxClass}
                          onValueChange={(value) =>
                            handleUpdateVariant(variant.id, "taxClass", value)
                          }
                        >
                          <SelectTrigger className="h-8 w-24">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="standard">Standard</SelectItem>
                            <SelectItem value="reduced">Reduced</SelectItem>
                            <SelectItem value="none">None</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>

                      {/* Multi-location inventory columns */}
                      {locations.map((location) => (
                        <TableCell key={location.id}>
                          <Input
                            type="number"
                            value={variant.stock[location.id] || ""}
                            onChange={(e) =>
                              handleUpdateStock(
                                variant.id,
                                location.id,
                                parseInt(e.target.value) || 0
                              )
                            }
                            className="h-8 w-16"
                            placeholder="0"
                          />
                        </TableCell>
                      ))}

                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteVariant(variant.id)}
                          className="h-6 w-6 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <XIcon className="w-3 h-3" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Variant Summary */}
            <div className="text-sm text-slate-500 bg-slate-50 rounded-lg p-3">
              <div className="flex justify-between items-center">
                <span>
                  {variants.length} variant{variants.length !== 1 ? "s" : ""}{" "}
                  configured
                </span>
                <span>Price range: {getPriceRange()}</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
