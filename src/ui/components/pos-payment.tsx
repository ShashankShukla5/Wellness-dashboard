import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  CreditCardIcon,
  BanknoteIcon,
  UserIcon,
  SplitIcon,
  CheckCircleIcon,
  DollarSignIcon,
} from "lucide-react";
import {
  paymentMethods,
  dailyRevenue,
  type CartItem,
} from "@/ui/data/pos-data";

interface PosPaymentProps {
  items: CartItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  selectedMember: any | null;
  onCompleteSale: (
    paymentMethod: string,
    splitAmounts?: { [key: string]: number }
  ) => void;
}

export default function PosPayment({
  items,
  subtotal,
  discount,
  tax,
  total,
  selectedMember,
  onCompleteSale,
}: PosPaymentProps) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<
    string | null
  >(null);
  const [splitPayments, setSplitPayments] = useState<{ [key: string]: number }>(
    {}
  );
  const [showSplitForm, setShowSplitForm] = useState(false);

  const getPaymentIcon = (methodId: string) => {
    switch (methodId) {
      case "card":
        return <CreditCardIcon className="w-5 h-5" />;

      case "cash":
        return <BanknoteIcon className="w-5 h-5" />;

      case "split":
        return <SplitIcon className="w-5 h-5" />;

      case "account":
        return <UserIcon className="w-5 h-5" />;

      default:
        return <DollarSignIcon className="w-5 h-5" />;
    }
  };

  const handlePaymentMethodSelect = (methodId: string) => {
    setSelectedPaymentMethod(methodId);
    if (methodId === "split") {
      setShowSplitForm(true);
      setSplitPayments({ card: 0, cash: 0 });
    } else {
      setShowSplitForm(false);
      setSplitPayments({});
    }
  };

  const handleSplitAmountChange = (method: string, amount: string) => {
    setSplitPayments((prev) => ({
      ...prev,
      [method]: parseFloat(amount) || 0,
    }));
  };

  const splitTotal = Object.values(splitPayments).reduce(
    (sum, amount) => sum + amount,
    0
  );
  const splitBalance = total - splitTotal;

  const canCompleteSale = () => {
    if (!selectedPaymentMethod || items.length === 0) return false;
    if (selectedPaymentMethod === "split") {
      return Math.abs(splitBalance) < 0.01; // Allow for small rounding differences
    }
    if (selectedPaymentMethod === "account" && selectedMember) {
      return selectedMember.creditBalance >= total;
    }
    return true;
  };

  const handleCompleteSale = () => {
    if (canCompleteSale()) {
      if (selectedPaymentMethod === "split") {
        onCompleteSale(selectedPaymentMethod, splitPayments);
      } else {
        onCompleteSale(selectedPaymentMethod!);
      }
    }
  };

  // Don't render if no items
  if (items.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200/60 p-4">
        <div className="text-center py-8">
          <p className="text-sm text-slate-600">
            Add items to cart to proceed with payment
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200/60 p-4 space-y-4">
      {/* Daily Revenue Display - Compact */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-3 border border-indigo-200">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-indigo-900">
              Today's Revenue
            </h4>
            <p className="text-xs text-indigo-700">
              {dailyRevenue.transactions} transactions
            </p>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-indigo-900">
              ${dailyRevenue.current.toLocaleString()}
            </div>
            <div className="text-xs text-indigo-700">
              {dailyRevenue.percentage}% of target
            </div>
          </div>
        </div>
      </div>

      {/* Payment Summary - Compact */}
      <div className="space-y-2">
        <h3 className="text-base font-semibold text-slate-900">
          Payment Summary
        </h3>
        <div className="space-y-1 p-3 bg-slate-50 rounded-lg">
          <div className="flex justify-between text-xs">
            <span className="text-slate-600">Subtotal</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-xs">
              <span className="text-slate-600">Discount</span>
              <span className="font-medium text-green-600">
                -${discount.toFixed(2)}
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
      </div>

      {/* Member Credit Balance - Compact */}
      {selectedMember && selectedMember.creditBalance > 0 && (
        <div className="p-2 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-green-900">
              Credit Available
            </span>
            <Badge
              variant="secondary"
              className="bg-green-100 text-green-800 text-xs"
            >
              ${selectedMember.creditBalance.toFixed(2)}
            </Badge>
          </div>
        </div>
      )}

      {/* Payment Methods - Compact */}
      <div className="space-y-2">
        <h3 className="text-base font-semibold text-slate-900">
          Payment Method
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {paymentMethods.map((method) => {
            const isSelected = selectedPaymentMethod === method.id;
            const isDisabled =
              method.id === "account" &&
              (!selectedMember || selectedMember.creditBalance < total);

            return (
              <button
                key={method.id}
                onClick={() =>
                  !isDisabled && handlePaymentMethodSelect(method.id)
                }
                disabled={isDisabled}
                className={`flex items-center space-x-2 p-3 rounded-lg border-2 transition-all ${
                  isSelected
                    ? "border-indigo-600 bg-indigo-50"
                    : isDisabled
                      ? "border-slate-200 bg-slate-50 opacity-50 cursor-not-allowed"
                      : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <div
                  className={`${isSelected ? "text-indigo-600" : "text-slate-600"}`}
                >
                  {getPaymentIcon(method.id)}
                </div>
                <div className="text-left">
                  <div
                    className={`text-sm font-medium ${isSelected ? "text-indigo-900" : "text-slate-900"}`}
                  >
                    {method.name}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Split Payment Form - Compact */}
      {showSplitForm && (
        <div className="space-y-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
          <h4 className="text-sm font-medium text-slate-900">Split Payment</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <CreditCardIcon className="w-3 h-3 text-slate-600" />

              <span className="text-xs font-medium text-slate-900 w-12">
                Card
              </span>
              <Input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={splitPayments.card || ""}
                onChange={(e) =>
                  handleSplitAmountChange("card", e.target.value)
                }
                className="flex-1 rounded-lg text-sm h-8"
              />
            </div>
            <div className="flex items-center space-x-2">
              <BanknoteIcon className="w-3 h-3 text-slate-600" />

              <span className="text-xs font-medium text-slate-900 w-12">
                Cash
              </span>
              <Input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={splitPayments.cash || ""}
                onChange={(e) =>
                  handleSplitAmountChange("cash", e.target.value)
                }
                className="flex-1 rounded-lg text-sm h-8"
              />
            </div>
          </div>
          <div className="flex justify-between text-xs pt-2 border-t border-slate-200">
            <span className="text-slate-600">Remaining</span>
            <span
              className={`font-medium ${splitBalance > 0.01 ? "text-red-600" : "text-green-600"}`}
            >
              ${Math.abs(splitBalance).toFixed(2)}
            </span>
          </div>
        </div>
      )}

      {/* Complete Sale Button */}
      <Button
        onClick={handleCompleteSale}
        disabled={!canCompleteSale()}
        className="w-full h-12 text-base font-semibold bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-lg"
      >
        <CheckCircleIcon className="w-4 h-4 mr-2" />
        Complete Sale - ${total.toFixed(2)}
      </Button>

      {/* Payment Method Warnings - Compact */}
      {selectedPaymentMethod === "account" &&
        selectedMember &&
        selectedMember.creditBalance < total && (
          <div className="p-2 bg-amber-50 rounded-lg border border-amber-200">
            <p className="text-xs text-amber-800">
              Insufficient credit. Available: $
              {selectedMember.creditBalance.toFixed(2)}
            </p>
          </div>
        )}

      {showSplitForm && Math.abs(splitBalance) > 0.01 && (
        <div className="p-2 bg-amber-50 rounded-lg border border-amber-200">
          <p className="text-xs text-amber-800">
            Split amounts must equal total.
          </p>
        </div>
      )}
    </div>
  );
}
