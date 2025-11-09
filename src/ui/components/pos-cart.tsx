import { useState } from "react";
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
  MinusIcon,
  PlusIcon,
  TrashIcon,
  TagIcon,
  PercentIcon,
} from "lucide-react";
import { predefinedDiscounts, type CartItem } from "@/ui/data/pos-data";

interface PosCartProps {
  items: CartItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onApplyDiscount: (discount: { type: string; value: number }) => void;
  discount: { type: string; value: number } | null;
  onClearCart: () => void;
}

export default function PosCart({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onApplyDiscount,
  discount,
  onClearCart,
}: PosCartProps) {
  const [customDiscountValue, setCustomDiscountValue] = useState("");
  const [customDiscountType, setCustomDiscountType] = useState<
    "percentage" | "fixed"
  >("percentage");

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const discountAmount = discount
    ? discount.type === "percentage"
      ? (subtotal * discount.value) / 100
      : discount.value
    : 0;

  const tax = (subtotal - discountAmount) * 0.08; // 8% tax rate
  const total = subtotal - discountAmount + tax;

  const handleQuantityChange = (itemId: string, change: number) => {
    const item = items.find((i) => i.id === itemId);
    if (item) {
      const newQuantity = Math.max(1, item.quantity + change);
      onUpdateQuantity(itemId, newQuantity);
    }
  };

  const handlePredefinedDiscount = (discountId: string) => {
    const selectedDiscount = predefinedDiscounts.find(
      (d) => d.id === discountId
    );
    if (selectedDiscount) {
      onApplyDiscount({
        type: selectedDiscount.type,
        value: selectedDiscount.value,
      });
    }
  };

  const handleCustomDiscount = () => {
    const value = parseFloat(customDiscountValue);
    if (value > 0) {
      onApplyDiscount({
        type: customDiscountType,
        value,
      });
      setCustomDiscountValue("");
    }
  };

  const getItemIcon = (type: string) => {
    switch (type) {
      case "product":
        return "📦";
      case "service":
        return "💪";
      case "membership":
        return "💳";
      case "custom":
        return "⚡";
      default:
        return "📋";
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/60 p-4 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-slate-900">
          Cart {items.length > 0 && `(${items.length})`}
        </h3>
        {items.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearCart}
            className="text-red-600 hover:text-red-700 hover:bg-red-50 text-xs h-8"
          >
            Clear
          </Button>
        )}
      </div>

      {/* Cart Items */}
      <div className="flex-1 space-y-2 mb-4 max-h-64 overflow-y-auto">
        {items.length > 0 ? (
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center space-x-3 p-2 border border-slate-200/60 rounded-lg"
            >
              <div className="text-lg">{getItemIcon(item.type)}</div>
              <div className="flex-1">
                <div className="text-sm font-medium text-slate-900">
                  {item.name}
                </div>
                <div className="text-xs text-slate-600">
                  ${item.price.toFixed(2)} each
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuantityChange(item.id, -1)}
                  disabled={item.quantity <= 1}
                  className="w-6 h-6 p-0 rounded"
                >
                  <MinusIcon className="w-3 h-3" />
                </Button>
                <span className="w-6 text-center text-sm font-medium">
                  {item.quantity}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuantityChange(item.id, 1)}
                  className="w-6 h-6 p-0 rounded"
                >
                  <PlusIcon className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveItem(item.id)}
                  className="w-6 h-6 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <TrashIcon className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-4">
            <p className="text-sm text-slate-600">Your cart is empty</p>
          </div>
        )}
      </div>

      {/* Discount Section - Collapsed by default */}
      {items.length > 0 && (
        <div className="space-y-3 mb-4 p-3 bg-slate-50 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <TagIcon className="w-3 h-3 text-slate-600" />

              <h4 className="text-sm font-medium text-slate-900">Discount</h4>
            </div>
            <Select onValueChange={handlePredefinedDiscount}>
              <SelectTrigger className="w-24 h-8 text-xs">
                <SelectValue placeholder="None" />
              </SelectTrigger>
              <SelectContent>
                {predefinedDiscounts.map((discount) => (
                  <SelectItem key={discount.id} value={discount.id}>
                    {discount.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Applied Discount Display */}
          {discount && (
            <div className="flex items-center justify-between p-2 bg-green-50 rounded border border-green-200">
              <span className="text-xs font-medium text-green-900">
                Discount Applied
              </span>
              <div className="text-xs font-medium text-green-900">
                -
                {discount.type === "percentage"
                  ? `${discount.value}%`
                  : `${discount.value}`}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Cart Summary */}
      {items.length > 0 && (
        <div className="space-y-2 pt-3 border-t border-slate-200">
          <div className="flex justify-between text-xs">
            <span className="text-slate-600">Subtotal</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>
          {discount && (
            <div className="flex justify-between text-xs">
              <span className="text-slate-600">Discount</span>
              <span className="font-medium text-green-600">
                -${discountAmount.toFixed(2)}
              </span>
            </div>
          )}
          <div className="flex justify-between text-xs">
            <span className="text-slate-600">Tax (8%)</span>
            <span className="font-medium">${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-base font-bold border-t border-slate-200 pt-2">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
