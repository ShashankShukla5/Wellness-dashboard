import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DollarSignIcon,
  PercentIcon,
  TagIcon,
  PlusIcon,
  XIcon,
  CalendarIcon,
  UsersIcon,
} from "lucide-react";

interface ServiceEditPricingProps {
  service: any;
  onUpdate: (pricing: any) => void;
}

export default function ServiceEditPricing({
  service,
  onUpdate,
}: ServiceEditPricingProps) {
  const defaultPricing = {
    basePrice: service.price || 0,
    memberTiers: [
      { tier: "Premium", discount: 10, price: null },
      { tier: "VIP", discount: 15, price: null },
    ],

    promotional: {
      enabled: false,
      type: "percentage", // percentage, fixed
      value: 0,
      startDate: "",
      endDate: "",
      label: "",
    },
    taxClass: "standard",
    bundles: [],
    upsells: [],
  };

  const [pricing, setPricing] = useState({
    ...defaultPricing,
    ...service.pricing,
    memberTiers: service.pricing?.memberTiers || defaultPricing.memberTiers,
    promotional: {
      ...defaultPricing.promotional,
      ...(service.pricing?.promotional || {}),
    },
    bundles: service.pricing?.bundles || [],
    upsells: service.pricing?.upsells || [],
  });

  const memberTiers = [
    { id: "basic", name: "Basic", color: "bg-gray-100 text-gray-800" },
    { id: "premium", name: "Premium", color: "bg-blue-100 text-blue-800" },
    { id: "vip", name: "VIP", color: "bg-purple-100 text-purple-800" },
    {
      id: "corporate",
      name: "Corporate",
      color: "bg-green-100 text-green-800",
    },
  ];

  const taxClasses = [
    { id: "standard", name: "Standard Rate (8.5%)", rate: 8.5 },
    { id: "reduced", name: "Reduced Rate (4%)", rate: 4 },
    { id: "none", name: "Tax Exempt", rate: 0 },
  ];

  const relatedServices = [
    { id: "srv_002", name: "Hot Stone Add-on", price: 25 },
    { id: "srv_003", name: "Aromatherapy", price: 15 },
    { id: "srv_004", name: "Extended Session", price: 40 },
  ];

  const handlePricingChange = (field: string, value: any) => {
    const updatedPricing = { ...pricing, [field]: value };
    setPricing(updatedPricing);
    onUpdate(updatedPricing);
  };

  const handlePromotionalChange = (field: string, value: any) => {
    const updatedPricing = {
      ...pricing,
      promotional: { ...pricing.promotional, [field]: value },
    };
    setPricing(updatedPricing);
    onUpdate(updatedPricing);
  };

  const handleMemberTierChange = (index: number, field: string, value: any) => {
    const updatedTiers = pricing.memberTiers.map((tier: any, i: number) =>
      i === index ? { ...tier, [field]: value } : tier
    );

    const updatedPricing = { ...pricing, memberTiers: updatedTiers };
    setPricing(updatedPricing);
    onUpdate(updatedPricing);
  };

  const addMemberTier = () => {
    const newTier = {
      tier: "Custom",
      discount: 0,
      price: null,
    };

    const updatedPricing = {
      ...pricing,
      memberTiers: [...pricing.memberTiers, newTier],
    };

    setPricing(updatedPricing);
    onUpdate(updatedPricing);
  };

  const removeMemberTier = (index: number) => {
    const updatedTiers = pricing.memberTiers.filter(
      (_: any, i: number) => i !== index
    );
    const updatedPricing = { ...pricing, memberTiers: updatedTiers };

    setPricing(updatedPricing);
    onUpdate(updatedPricing);
  };

  const calculateMemberPrice = (
    basePrice: number,
    discount: number,
    customPrice: number | null
  ) => {
    if (customPrice !== null) return customPrice;
    return basePrice * (1 - discount / 100);
  };

  const calculatePromotionalPrice = () => {
    if (!pricing.promotional.enabled) return pricing.basePrice;

    if (pricing.promotional.type === "percentage") {
      return pricing.basePrice * (1 - pricing.promotional.value / 100);
    } else {
      return pricing.basePrice - pricing.promotional.value;
    }
  };

  const getTaxAmount = (price: number) => {
    const taxClass = taxClasses.find((tc) => tc.id === pricing.taxClass);
    return (price * (taxClass?.rate || 0)) / 100;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center">
          <DollarSignIcon className="w-5 h-5 mr-2" />
          Pricing & Taxes
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Base Price */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Base Price *
          </label>
          <div className="flex items-center">
            <span className="text-lg mr-2">$</span>
            <Input
              type="number"
              step="0.01"
              value={pricing.basePrice}
              onChange={(e) =>
                handlePricingChange(
                  "basePrice",
                  parseFloat(e.target.value) || 0
                )
              }
              className="text-lg font-medium"
            />
          </div>
        </div>

        {/* Member Tier Pricing */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-slate-700">
              Member Tier Pricing
            </h4>
            <Button onClick={addMemberTier} size="sm" variant="outline">
              <PlusIcon className="w-4 h-4 mr-2" />
              Add Tier
            </Button>
          </div>

          {pricing.memberTiers.length > 0 && (
            <div className="space-y-3">
              {pricing.memberTiers.map((tier: any, index: number) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg"
                >
                  <Select
                    value={tier.tier}
                    onValueChange={(value) =>
                      handleMemberTierChange(index, "tier", value)
                    }
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {memberTiers.map((memberTier) => (
                        <SelectItem key={memberTier.id} value={memberTier.name}>
                          <Badge className={memberTier.color}>
                            {memberTier.name}
                          </Badge>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <div className="flex items-center space-x-2">
                    <Input
                      type="number"
                      value={tier.discount}
                      onChange={(e) =>
                        handleMemberTierChange(
                          index,
                          "discount",
                          parseInt(e.target.value) || 0
                        )
                      }
                      className="w-16"
                    />

                    <PercentIcon className="w-4 h-4 text-slate-400" />

                    <span className="text-sm text-slate-500">off</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-slate-500">or</span>
                    <span className="text-sm">$</span>
                    <Input
                      type="number"
                      step="0.01"
                      value={tier.price || ""}
                      onChange={(e) =>
                        handleMemberTierChange(
                          index,
                          "price",
                          parseFloat(e.target.value) || null
                        )
                      }
                      placeholder="Custom"
                      className="w-20"
                    />
                  </div>

                  <div className="flex-1 text-right">
                    <span className="text-sm font-medium">
                      $
                      {calculateMemberPrice(
                        pricing.basePrice,
                        tier.discount,
                        tier.price
                      ).toFixed(2)}
                    </span>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeMemberTier(index)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <XIcon className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Promotional Pricing */}
        <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-slate-700">
              Promotional Pricing
            </h4>
            <Switch
              checked={pricing.promotional.enabled}
              onCheckedChange={(checked) =>
                handlePromotionalChange("enabled", checked)
              }
            />
          </div>

          {pricing.promotional.enabled && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Promotion Label
                </label>
                <Input
                  value={pricing.promotional.label}
                  onChange={(e) =>
                    handlePromotionalChange("label", e.target.value)
                  }
                  placeholder="e.g., Summer Special, New Client Offer"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <Select
                  value={pricing.promotional.type}
                  onValueChange={(value) =>
                    handlePromotionalChange("type", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Percentage</SelectItem>
                    <SelectItem value="fixed">Fixed Amount</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex items-center">
                  {pricing.promotional.type === "percentage" ? (
                    <>
                      <Input
                        type="number"
                        value={pricing.promotional.value}
                        onChange={(e) =>
                          handlePromotionalChange(
                            "value",
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="flex-1"
                      />

                      <PercentIcon className="w-4 h-4 ml-2 text-slate-400" />
                    </>
                  ) : (
                    <>
                      <span className="mr-2">$</span>
                      <Input
                        type="number"
                        step="0.01"
                        value={pricing.promotional.value}
                        onChange={(e) =>
                          handlePromotionalChange(
                            "value",
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="flex-1"
                      />
                    </>
                  )}
                </div>

                <div className="text-right">
                  <span className="text-lg font-medium text-green-600">
                    ${calculatePromotionalPrice().toFixed(2)}
                  </span>
                  <div className="text-sm text-slate-500 line-through">
                    ${pricing.basePrice.toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Start Date
                  </label>
                  <Input
                    type="date"
                    value={pricing.promotional.startDate}
                    onChange={(e) =>
                      handlePromotionalChange("startDate", e.target.value)
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    End Date
                  </label>
                  <Input
                    type="date"
                    value={pricing.promotional.endDate}
                    onChange={(e) =>
                      handlePromotionalChange("endDate", e.target.value)
                    }
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Tax Settings */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Tax Class
          </label>
          <Select
            value={pricing.taxClass}
            onValueChange={(value) => handlePricingChange("taxClass", value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {taxClasses.map((taxClass) => (
                <SelectItem key={taxClass.id} value={taxClass.id}>
                  {taxClass.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Bundles & Upsells */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-slate-700">
            Related Services
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Bundles */}
            <div className="p-3 border border-slate-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h5 className="text-sm font-medium text-slate-700">Bundles</h5>
                <Button size="sm" variant="outline">
                  <PlusIcon className="w-3 h-3 mr-1" />
                  Add
                </Button>
              </div>
              <p className="text-xs text-slate-500">
                Package this service with others at a discounted rate
              </p>
            </div>

            {/* Upsells */}
            <div className="p-3 border border-slate-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h5 className="text-sm font-medium text-slate-700">Upsells</h5>
                <Button size="sm" variant="outline">
                  <PlusIcon className="w-3 h-3 mr-1" />
                  Add
                </Button>
              </div>
              <p className="text-xs text-slate-500">
                Suggest add-ons during booking or check-in
              </p>
            </div>
          </div>
        </div>

        {/* Pricing Summary */}
        <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
          <h4 className="text-sm font-medium text-slate-700 mb-3">
            Pricing Summary
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Base Price:</span>
              <span className="font-medium">
                ${pricing.basePrice.toFixed(2)}
              </span>
            </div>

            {pricing.promotional.enabled && (
              <div className="flex justify-between text-green-600">
                <span>Promotional Price:</span>
                <span className="font-medium">
                  ${calculatePromotionalPrice().toFixed(2)}
                </span>
              </div>
            )}

            <div className="flex justify-between text-slate-500">
              <span>
                Tax (
                {taxClasses.find((tc) => tc.id === pricing.taxClass)?.rate || 0}
                %):
              </span>
              <span>
                +$
                {getTaxAmount(
                  pricing.promotional.enabled
                    ? calculatePromotionalPrice()
                    : pricing.basePrice
                ).toFixed(2)}
              </span>
            </div>

            <div className="border-t border-indigo-300 pt-2 flex justify-between font-medium">
              <span>Total (incl. tax):</span>
              <span>
                $
                {(
                  (pricing.promotional.enabled
                    ? calculatePromotionalPrice()
                    : pricing.basePrice) +
                  getTaxAmount(
                    pricing.promotional.enabled
                      ? calculatePromotionalPrice()
                      : pricing.basePrice
                  )
                ).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
