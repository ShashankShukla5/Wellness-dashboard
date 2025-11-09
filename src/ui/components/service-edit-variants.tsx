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

interface ServiceVariant {
  id: string;
  duration: number;
  price: number;
  memberPrice?: number;
  label: string;
  capacity?: number;
  buffer?: number;
  taxClass: string;
}

interface ServiceEditVariantsProps {
  service: any;
  onUpdate: (variants: ServiceVariant[]) => void;
}

export default function ServiceEditVariants({
  service,
  onUpdate,
}: ServiceEditVariantsProps) {
  const [variants, setVariants] = useState<ServiceVariant[]>(
    service.variants || [
      {
        id: "v1",
        duration: 60,
        price: 120,
        memberPrice: 108,
        label: "60 minutes",
        capacity: 1,
        buffer: 15,
        taxClass: "standard",
      },
      {
        id: "v2",
        duration: 90,
        price: 165,
        memberPrice: 148,
        label: "90 minutes",
        capacity: 1,
        buffer: 15,
        taxClass: "standard",
      },
    ]
  );

  const [options, setOptions] = useState([
    {
      name: "Duration",
      values: ["30min", "45min", "60min", "90min", "120min"],
    },
    { name: "Intensity", values: ["Beginner", "Intermediate", "Advanced"] },
    { name: "Format", values: ["1:1", "Small Group", "Large Group"] },
  ]);

  const [editingVariant, setEditingVariant] = useState<string | null>(null);

  const handleAddVariant = () => {
    const newVariant: ServiceVariant = {
      id: `v${Date.now()}`,
      duration: 60,
      price: 0,
      label: "New variant",
      capacity: 1,
      buffer: 15,
      taxClass: "standard",
    };

    const updatedVariants = [...variants, newVariant];
    setVariants(updatedVariants);
    onUpdate(updatedVariants);
    setEditingVariant(newVariant.id);
  };

  const handleRemoveVariant = (id: string) => {
    const updatedVariants = variants.filter((v) => v.id !== id);
    setVariants(updatedVariants);
    onUpdate(updatedVariants);
  };

  const handleDuplicateVariant = (id: string) => {
    const variant = variants.find((v) => v.id === id);
    if (!variant) return;

    const duplicatedVariant = {
      ...variant,
      id: `v${Date.now()}`,
      label: `${variant.label} (Copy)`,
    };

    const updatedVariants = [...variants, duplicatedVariant];
    setVariants(updatedVariants);
    onUpdate(updatedVariants);
  };

  const handleVariantChange = (id: string, field: string, value: any) => {
    const updatedVariants = variants.map((variant) =>
      variant.id === id ? { ...variant, [field]: value } : variant
    );

    setVariants(updatedVariants);
    onUpdate(updatedVariants);
  };

  const handleBulkPriceUpdate = (percentage: number) => {
    const updatedVariants = variants.map((variant) => ({
      ...variant,
      price: Math.round(variant.price * (1 + percentage / 100)),
    }));

    setVariants(updatedVariants);
    onUpdate(updatedVariants);
  };

  const getServiceTypeColumns = () => {
    const serviceType = service.category;

    switch (serviceType) {
      case "spa":
        return [
          "Duration",
          "Price",
          "Member Price",
          "Buffer (min)",
          "Tax Class",
        ];

      case "fitness":
        return ["Duration", "Price", "Capacity", "Waitlist", "Tax Class"];
      case "events":
        return ["Type", "Price", "Capacity", "Cut-off", "Refund Policy"];
      default:
        return ["Duration", "Price", "Member Price", "Tax Class"];
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center">
            <SettingsIcon className="w-5 h-5 mr-2" />
            Options & Variants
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
              Create variants for different durations, prices, or formats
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
                    {getServiceTypeColumns().map((column) => (
                      <TableHead key={column}>{column}</TableHead>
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
                        {editingVariant === variant.id ? (
                          <Input
                            value={variant.label}
                            onChange={(e) =>
                              handleVariantChange(
                                variant.id,
                                "label",
                                e.target.value
                              )
                            }
                            onBlur={() => setEditingVariant(null)}
                            onKeyDown={(e) =>
                              e.key === "Enter" && setEditingVariant(null)
                            }
                            className="h-8"
                            autoFocus
                          />
                        ) : (
                          <div
                            onClick={() => setEditingVariant(variant.id)}
                            className="cursor-pointer hover:bg-slate-100 px-2 py-1 rounded"
                          >
                            {variant.label}
                          </div>
                        )}
                      </TableCell>

                      <TableCell>
                        <Input
                          type="number"
                          value={variant.duration}
                          onChange={(e) =>
                            handleVariantChange(
                              variant.id,
                              "duration",
                              parseInt(e.target.value)
                            )
                          }
                          className="h-8 w-20"
                        />
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center">
                          <span className="text-sm mr-1">$</span>
                          <Input
                            type="number"
                            value={variant.price}
                            onChange={(e) =>
                              handleVariantChange(
                                variant.id,
                                "price",
                                parseFloat(e.target.value)
                              )
                            }
                            className="h-8 w-20"
                          />
                        </div>
                      </TableCell>

                      {service.category === "spa" && (
                        <>
                          <TableCell>
                            <div className="flex items-center">
                              <span className="text-sm mr-1">$</span>
                              <Input
                                type="number"
                                value={variant.memberPrice || ""}
                                onChange={(e) =>
                                  handleVariantChange(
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
                            <Input
                              type="number"
                              value={variant.buffer || 15}
                              onChange={(e) =>
                                handleVariantChange(
                                  variant.id,
                                  "buffer",
                                  parseInt(e.target.value)
                                )
                              }
                              className="h-8 w-20"
                            />
                          </TableCell>
                        </>
                      )}

                      {service.category === "fitness" && (
                        <>
                          <TableCell>
                            <Input
                              type="number"
                              value={variant.capacity || 1}
                              onChange={(e) =>
                                handleVariantChange(
                                  variant.id,
                                  "capacity",
                                  parseInt(e.target.value)
                                )
                              }
                              className="h-8 w-20"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              defaultValue="5"
                              className="h-8 w-20"
                            />
                          </TableCell>
                        </>
                      )}

                      <TableCell>
                        <Select
                          value={variant.taxClass}
                          onValueChange={(value) =>
                            handleVariantChange(variant.id, "taxClass", value)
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

                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveVariant(variant.id)}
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
                <span>
                  Price range: ${Math.min(...variants.map((v) => v.price))} - $
                  {Math.max(...variants.map((v) => v.price))}
                </span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
