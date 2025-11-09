import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarIcon, InfoIcon } from "lucide-react";

interface PricingData {
  basePrice: number;
  costPrice: number;
  taxClass: string;
  memberTiers: {
    [tier: string]: {
      enabled: boolean;
      discountType: "percentage" | "fixed";
      discountValue: number;
    };
  };
  promotional: {
    enabled: boolean;
    price?: number;
    startDate: string;
    endDate: string;
  };
  compareAtPrice?: number;
}

interface RetailProductEditPricingProps {
  product: {
    id: string;
    title: string;
    price: number;
    pricing?: PricingData;
  };
  onUpdate: (pricing: PricingData) => void;
}

const taxClasses = [
  { value: "standard", label: "Standard rate (20%)", rate: 0.2 },
  { value: "reduced", label: "Reduced rate (5%)", rate: 0.05 },
  { value: "zero", label: "Zero rate (0%)", rate: 0 },
  { value: "exempt", label: "Exempt", rate: 0 },
];

const memberTiers = [
  { id: "basic", name: "Basic Members", description: "Standard membership" },
  { id: "premium", name: "Premium Members", description: "Premium membership" },
  { id: "vip", name: "VIP Members", description: "VIP membership" },
];

export default function RetailProductEditPricing({
  product,
  onUpdate,
}: RetailProductEditPricingProps) {
  const [pricing, setPricing] = useState<PricingData>(
    product.pricing || {
      basePrice: product?.price || 0,
      costPrice: 0,
      taxClass: "standard",
      memberTiers: {
        basic: { enabled: false, discountType: "percentage", discountValue: 0 },
        premium: {
          enabled: false,
          discountType: "percentage",
          discountValue: 10,
        },
        vip: { enabled: false, discountType: "percentage", discountValue: 15 },
      },
      promotional: {
        enabled: false,
        price: 0,
        startDate: "",
        endDate: "",
      },
    }
  );

  const handleUpdate = (updates: Partial<PricingData>) => {
    const updatedPricing = { ...pricing, ...updates };
    setPricing(updatedPricing);
    onUpdate(updatedPricing);
  };

  const handleMemberTierUpdate = (
    tierId: string,
    updates: Partial<PricingData["memberTiers"][string]>
  ) => {
    const updatedTiers = {
      ...pricing.memberTiers,
      [tierId]: { ...pricing.memberTiers[tierId], ...updates },
    };
    handleUpdate({ memberTiers: updatedTiers });
  };

  const calculateMemberPrice = (tierId: string) => {
    const tier = pricing.memberTiers[tierId];
    if (!tier.enabled) return pricing.basePrice;

    if (tier.discountType === "percentage") {
      return pricing.basePrice * (1 - tier.discountValue / 100);
    } else {
      return pricing.basePrice - tier.discountValue;
    }
  };

  const calculateTax = (price: number) => {
    const taxClass = taxClasses.find((tc) => tc.value === pricing.taxClass);
    return price * (taxClass?.rate || 0);
  };

  const calculateMargin = () => {
    if (pricing.costPrice === 0) return 0;
    return ((pricing.basePrice - pricing.costPrice) / pricing.basePrice) * 100;
  };

  const getPromotionalSavings = () => {
    if (
      !pricing.promotional.enabled ||
      !pricing.promotional.price ||
      pricing.promotional.price === 0
    )
      return 0;
    return pricing.basePrice - pricing.promotional.price;
  };

  return (
    <div className="space-y-6">
      {/* Base Pricing */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Pricing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="base-price">Base price</Label>
              <div className="relative mt-1">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-600">
                  $
                </span>
                <Input
                  id="base-price"
                  type="number"
                  step="0.01"
                  value={pricing.basePrice}
                  onChange={(e) =>
                    handleUpdate({ basePrice: parseFloat(e.target.value) || 0 })
                  }
                  className="pl-8"
                  placeholder="0.00"
                />
              </div>
              <p className="text-xs text-slate-600 mt-1">
                The price customers will pay for this product
              </p>
            </div>

            <div>
              <Label htmlFor="cost-price">Cost per item</Label>
              <div className="relative mt-1">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-600">
                  $
                </span>
                <Input
                  id="cost-price"
                  type="number"
                  step="0.01"
                  value={pricing.costPrice}
                  onChange={(e) =>
                    handleUpdate({ costPrice: parseFloat(e.target.value) || 0 })
                  }
                  className="pl-8"
                  placeholder="0.00"
                />
              </div>
              <p className="text-xs text-slate-600 mt-1">
                Your cost for this product (for margin calculation)
              </p>
            </div>
          </div>

          <div>
            <Label htmlFor="compare-price">Compare at price (optional)</Label>
            <div className="relative mt-1">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-600">
                $
              </span>
              <Input
                id="compare-price"
                type="number"
                step="0.01"
                value={pricing.compareAtPrice || ""}
                onChange={(e) =>
                  handleUpdate({
                    compareAtPrice: parseFloat(e.target.value) || undefined,
                  })
                }
                className="pl-8"
                placeholder="0.00"
              />
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Show customers how much they're saving with a higher compare at
              price
            </p>
          </div>

          <div>
            <Label htmlFor="tax-class">Tax class</Label>
            <Select
              value={pricing.taxClass}
              onValueChange={(value) => handleUpdate({ taxClass: value })}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {taxClasses.map((taxClass) => (
                  <SelectItem key={taxClass.value} value={taxClass.value}>
                    {taxClass.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Pricing Summary */}
          <div className="bg-slate-50 rounded-lg p-4">
            <h4 className="font-medium text-slate-900 mb-3">Pricing Summary</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Base price:</span>
                <span className="font-medium">
                  ${pricing.basePrice.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">
                  Tax ({pricing.taxClass}):
                </span>
                <span className="font-medium">
                  ${calculateTax(pricing.basePrice).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span className="text-slate-900 font-medium">Total price:</span>
                <span className="font-semibold">
                  $
                  {(
                    pricing.basePrice + calculateTax(pricing.basePrice)
                  ).toFixed(2)}
                </span>
              </div>
              {pricing.costPrice > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-600">Profit margin:</span>
                  <span
                    className={`font-medium ${
                      calculateMargin() > 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {calculateMargin().toFixed(1)}%
                  </span>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Member Tier Pricing */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Member Pricing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {memberTiers.map((tier) => (
            <div
              key={tier.id}
              className="border border-slate-200 rounded-lg p-4 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-slate-900">{tier.name}</h4>
                  <p className="text-sm text-slate-600">{tier.description}</p>
                </div>
                <Switch
                  checked={pricing.memberTiers[tier.id].enabled}
                  onCheckedChange={(enabled) =>
                    handleMemberTierUpdate(tier.id, { enabled })
                  }
                />
              </div>

              {pricing.memberTiers[tier.id].enabled && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label>Discount type</Label>
                    <Select
                      value={pricing.memberTiers[tier.id].discountType}
                      onValueChange={(value: "percentage" | "fixed") =>
                        handleMemberTierUpdate(tier.id, { discountType: value })
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="percentage">Percentage</SelectItem>
                        <SelectItem value="fixed">Fixed amount</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Discount value</Label>
                    <div className="relative mt-1">
                      {pricing.memberTiers[tier.id].discountType ===
                        "fixed" && (
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-600">
                          $
                        </span>
                      )}
                      <Input
                        type="number"
                        step={
                          pricing.memberTiers[tier.id].discountType ===
                          "percentage"
                            ? "1"
                            : "0.01"
                        }
                        value={pricing.memberTiers[tier.id].discountValue}
                        onChange={(e) =>
                          handleMemberTierUpdate(tier.id, {
                            discountValue: parseFloat(e.target.value) || 0,
                          })
                        }
                        className={
                          pricing.memberTiers[tier.id].discountType === "fixed"
                            ? "pl-8"
                            : ""
                        }
                      />

                      {pricing.memberTiers[tier.id].discountType ===
                        "percentage" && (
                        <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-600">
                          %
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label>Member price</Label>
                    <div className="mt-1 p-2 bg-slate-50 rounded border text-sm font-medium">
                      ${calculateMemberPrice(tier.id).toFixed(2)}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Promotional Pricing */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Promotional Pricing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-slate-900">
                Enable promotional pricing
              </h4>
              <p className="text-sm text-slate-600">
                Set a temporary sale price for this product
              </p>
            </div>
            <Switch
              checked={pricing.promotional.enabled}
              onCheckedChange={(enabled) =>
                handleUpdate({
                  promotional: { ...pricing.promotional, enabled },
                })
              }
            />
          </div>

          {pricing.promotional.enabled && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="promo-price">Sale price</Label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-600">
                    $
                  </span>
                  <Input
                    id="promo-price"
                    type="number"
                    step="0.01"
                    value={pricing.promotional.price}
                    onChange={(e) =>
                      handleUpdate({
                        promotional: {
                          ...pricing.promotional,
                          price: parseFloat(e.target.value) || 0,
                        },
                      })
                    }
                    className="pl-8"
                    placeholder="0.00"
                  />
                </div>
                {getPromotionalSavings() > 0 && (
                  <p className="text-xs text-green-600 mt-1">
                    Customers save ${getPromotionalSavings().toFixed(2)} (
                    {(
                      (getPromotionalSavings() / pricing.basePrice) *
                      100
                    ).toFixed(1)}
                    %)
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="start-date">Start date</Label>
                  <div className="relative mt-1">
                    <Input
                      id="start-date"
                      type="date"
                      value={pricing.promotional.startDate}
                      onChange={(e) =>
                        handleUpdate({
                          promotional: {
                            ...pricing.promotional,
                            startDate: e.target.value,
                          },
                        })
                      }
                    />

                    <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="end-date">End date</Label>
                  <div className="relative mt-1">
                    <Input
                      id="end-date"
                      type="date"
                      value={pricing.promotional.endDate}
                      onChange={(e) =>
                        handleUpdate({
                          promotional: {
                            ...pricing.promotional,
                            endDate: e.target.value,
                          },
                        })
                      }
                    />

                    <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start space-x-2">
                <InfoIcon className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />

                <div className="text-sm text-blue-800">
                  <p className="font-medium">Promotional pricing active</p>
                  <p>
                    This product will show the sale price of $
                    {(pricing.promotional.price || 0).toFixed(2)} with the
                    original price of ${pricing.basePrice.toFixed(2)} crossed
                    out.
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
