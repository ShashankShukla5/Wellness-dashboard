import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CreditCardIcon,
  BanknoteIcon,
  UserIcon,
  CheckCircleIcon,
  DollarSignIcon,
  TrashIcon,
  SparklesIcon,
  CreditCard,
  Smartphone,
  WifiIcon,
  AlertCircleIcon,
  GiftIcon,
  TagIcon,
  PercentIcon,
  HeartIcon,
  MailIcon,
  MessageSquareIcon,
  PrinterIcon,
  LoaderIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface LineItem {
  id: string;
  booking_id?: string;
  cart_id?: string;
  kind: "service" | "add_on" | "product" | "price_difference";
  name: string;
  category?: string;
  practitioner?: string;
  duration_minutes?: number;
  unit_price: number;
  discount_amount: number;
  final_price: number;
  tax_code?: string;
  status: "unpaid" | "paid";
  quantity: number;
  is_tip_eligible?: boolean;
  session_id?: string;
  capacity_remaining?: number;
}

interface PaymentSummary {
  subtotal: number;
  discount_total: number;
  tax_total: number;
  paid_total: number;
  unpaid_total: number;
  balance_due: number;
}

interface Member {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  creditBalance?: number;
  accountLimit?: number;
  savedCards?: {
    id: string;
    last4: string;
    brand: string;
    exp_month: number;
    exp_year: number;
  }[];
  membershipTier?: string;
  permissions?: string[];
}

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingId?: string;
  cartId?: string;
  lineItems: LineItem[];
  member?: Member;
  onPaymentComplete: (paymentDetails: {
    paymentMethod: string;
    paymentDetails?: any;
    paidItems: string[];
    totalPaid: number;
    tipAmount?: number;
    tipPractitioner?: string;
    promoCode?: string;
    accountCreditUsed?: number;
    receiptOptions: {
      email: boolean;
      sms: boolean;
      print: boolean;
    };
  }) => void;
  onRemoveItem?: (itemId: string) => void;
  title?: string;
  context: "booking" | "pos";
  userRole?: string;
  canChargeToAccount?: boolean;
  canApplyDiscounts?: boolean;
  canUseManualEntry?: boolean;
}

const paymentMethods = [
  {
    id: "card_on_file",
    name: "Card on File",
    icon: "card_saved",
    description: "Use saved payment method",
  },
  {
    id: "new_card",
    name: "New Card",
    icon: "card_new",
    description: "Enter new card details",
  },
  {
    id: "terminal_integrated",
    name: "Terminal (Integrated)",
    icon: "terminal",
    description: "Stripe Terminal or similar",
  },
  {
    id: "terminal_pdq",
    name: "Terminal (PDQ/External)",
    icon: "terminal_external",
    description: "External card reader",
  },
  {
    id: "cash",
    name: "Cash",
    icon: "cash",
    description: "Cash payment with change",
  },
  {
    id: "account",
    name: "Charge to Account",
    icon: "account",
    description: "Use member account credit",
  },
];

const tipPresets = [10, 12.5, 15, 20];

export default function CheckoutModal({
  isOpen,
  onClose,
  bookingId,
  cartId,
  lineItems,
  member,
  onPaymentComplete,
  onRemoveItem,
  title = "Checkout",
  context,
  userRole = "staff",
  canChargeToAccount = false,
  canApplyDiscounts = true,
  canUseManualEntry = false,
}: CheckoutModalProps) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<
    string | null
  >(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Payment method specific states
  const [selectedCardId, setSelectedCardId] = useState<string>("");
  const [newCardDetails, setNewCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
    saveCard: false,
  });
  const [terminalStatus, setTerminalStatus] = useState<
    "idle" | "connecting" | "waiting" | "processing" | "success" | "error"
  >("idle");
  const [pdqDetails, setPdqDetails] = useState({
    amount: "",
    last4: "",
    brand: "",
    authCode: "",
    confirmed: false,
  });
  const [cashDetails, setCashDetails] = useState({
    received: "",
    change: 0,
  });

  // Discounts and credits
  const [promoCode, setPromoCode] = useState("");
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [useAccountCredit, setUseAccountCredit] = useState(false);
  const [accountCreditAmount, setAccountCreditAmount] = useState(0);
  const [manualDiscount, setManualDiscount] = useState({
    type: "percentage",
    value: 0,
  });

  // Tips
  const [tipAmount, setTipAmount] = useState(0);
  const [customTip, setCustomTip] = useState("");
  const [tipPractitioner, setTipPractitioner] = useState("");

  // Receipt options
  const [receiptOptions, setReceiptOptions] = useState({
    email: true,
    sms: false,
    print: false,
  });

  // Split payment states
  const [showSplitForm, setShowSplitForm] = useState(false);
  const [splitPayments, setSplitPayments] = useState<{ [key: string]: string }>(
    {}
  );
  const [splitBalance, setSplitBalance] = useState(0);

  // Error states
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Calculate payment summary with all discounts and credits
  const paymentSummary: PaymentSummary = lineItems.reduce(
    (summary, item) => {
      const itemSubtotal = item.unit_price * item.quantity;
      const itemDiscount = item.discount_amount * item.quantity;
      const itemFinal = item.final_price * item.quantity;
      const itemTax = itemFinal - itemSubtotal + itemDiscount || 0;

      return {
        subtotal: summary.subtotal + itemSubtotal,
        discount_total: summary.discount_total + itemDiscount,
        tax_total: summary.tax_total + itemTax,
        paid_total:
          summary.paid_total + (item.status === "paid" ? itemFinal : 0),
        unpaid_total:
          summary.unpaid_total + (item.status === "unpaid" ? itemFinal : 0),
        balance_due:
          summary.balance_due + (item.status === "unpaid" ? itemFinal : 0),
      };
    },
    {
      subtotal: 0,
      discount_total: 0,
      tax_total: 0,
      paid_total: 0,
      unpaid_total: 0,
      balance_due: 0,
    }
  );

  // Apply additional discounts and credits
  const additionalDiscount =
    promoDiscount +
    (manualDiscount.type === "percentage"
      ? (paymentSummary.balance_due * manualDiscount.value) / 100
      : manualDiscount.value);

  const maxCreditUsable = Math.min(
    member?.creditBalance || 0,
    paymentSummary.balance_due - additionalDiscount
  );

  const finalCreditAmount = useAccountCredit ? maxCreditUsable : 0;
  const finalTotal = Math.max(
    0,
    paymentSummary.balance_due - additionalDiscount - finalCreditAmount
  );
  const totalWithTip = finalTotal + tipAmount;

  const unpaidItems = lineItems.filter((item) => item.status === "unpaid");
  const total = totalWithTip;

  // Get eligible practitioners for tips
  const tipEligiblePractitioners = [
    ...new Set(
      unpaidItems
        .filter((item) => item.is_tip_eligible && item.practitioner)
        .map((item) => item.practitioner!)
    ),
  ];

  // Auto-select single practitioner for tips
  useEffect(() => {
    if (tipEligiblePractitioners.length === 1 && !tipPractitioner) {
      setTipPractitioner(tipEligiblePractitioners[0]);
    }
  }, [tipEligiblePractitioners, tipPractitioner]);

  // Calculate cash change
  useEffect(() => {
    if (selectedPaymentMethod === "cash" && cashDetails.received) {
      const received = parseFloat(cashDetails.received) || 0;
      setCashDetails((prev) => ({ ...prev, change: received - total }));
    }
  }, [cashDetails.received, total, selectedPaymentMethod]);

  const getPaymentIcon = (methodId: string) => {
    switch (methodId) {
      case "card_on_file":
        return <CreditCard className="w-5 h-5" />;

      case "new_card":
        return <CreditCardIcon className="w-5 h-5" />;

      case "terminal_integrated":
        return <Smartphone className="w-5 h-5" />;

      case "terminal_pdq":
        return <WifiIcon className="w-5 h-5" />;

      case "cash":
        return <BanknoteIcon className="w-5 h-5" />;

      case "account":
        return <UserIcon className="w-5 h-5" />;

      default:
        return <DollarSignIcon className="w-5 h-5" />;
    }
  };

  const handlePaymentMethodSelect = (methodId: string) => {
    setSelectedPaymentMethod(methodId);
    setErrors({});

    // Reset method-specific states
    if (methodId === "cash") {
      setCashDetails({ received: "", change: 0 });
    } else if (methodId === "terminal_pdq") {
      setPdqDetails({
        amount: total.toFixed(2),
        last4: "",
        brand: "",
        authCode: "",
        confirmed: false,
      });
    } else if (methodId === "terminal_integrated") {
      setTerminalStatus("idle");
    }
  };

  const handlePromoCodeApply = () => {
    if (!promoCode.trim()) return;

    // Mock promo code validation
    const mockPromoCodes: { [key: string]: number } = {
      SAVE10: 10,
      WELCOME20: 20,
      MEMBER15: 15,
    };

    const discount = mockPromoCodes[promoCode.toUpperCase()];
    if (discount) {
      setPromoDiscount(discount);
      setErrors((prev) => ({ ...prev, promo: "" }));
    } else {
      setErrors((prev) => ({ ...prev, promo: "Invalid promo code" }));
    }
  };

  const handleTipPresetSelect = (percentage: number) => {
    const tipValue = (finalTotal * percentage) / 100;
    setTipAmount(tipValue);
    setCustomTip("");
  };

  const handleCustomTipChange = (value: string) => {
    setCustomTip(value);
    const tipValue = parseFloat(value) || 0;
    setTipAmount(tipValue);
  };

  const handleSplitAmountChange = (method: string, value: string) => {
    setSplitPayments((prev) => ({ ...prev, [method]: value }));

    // Calculate remaining balance
    const newSplitPayments = { ...splitPayments, [method]: value };
    const totalSplit = Object.values(newSplitPayments).reduce((sum, amount) => {
      return sum + (parseFloat(amount) || 0);
    }, 0);
    setSplitBalance(total - totalSplit);
  };

  const canCompleteSale = () => {
    if (!selectedPaymentMethod || unpaidItems.length === 0) return false;

    // Validate based on payment method
    switch (selectedPaymentMethod) {
      case "card_on_file":
        return selectedCardId !== "";
      case "new_card":
        return (
          newCardDetails.number &&
          newCardDetails.expiry &&
          newCardDetails.cvv &&
          newCardDetails.name
        );

      case "terminal_integrated":
        return terminalStatus === "success";
      case "terminal_pdq":
        return pdqDetails.confirmed && pdqDetails.authCode && pdqDetails.last4;
      case "cash":
        const received = parseFloat(cashDetails.received) || 0;
        return received >= total;
      case "account":
        return (
          canChargeToAccount && member && (member.creditBalance || 0) >= total
        );

      default:
        return false;
    }
  };

  const handleCompleteSale = async () => {
    if (!canCompleteSale()) return;

    setIsProcessing(true);

    try {
      // Simulate payment processing based on method
      let processingTime = 1500;
      if (selectedPaymentMethod === "terminal_integrated") {
        processingTime = 3000;
      }

      await new Promise((resolve) => setTimeout(resolve, processingTime));

      // Prepare payment details
      let paymentMethodDetails: any = {};

      switch (selectedPaymentMethod) {
        case "card_on_file":
          paymentMethodDetails = { cardId: selectedCardId };
          break;
        case "new_card":
          paymentMethodDetails = {
            ...newCardDetails,
            last4: newCardDetails.number.slice(-4),
          };
          break;
        case "terminal_pdq":
          paymentMethodDetails = pdqDetails;
          break;
        case "cash":
          paymentMethodDetails = cashDetails;
          break;
        case "account":
          paymentMethodDetails = { creditUsed: finalCreditAmount };
          break;
      }

      const paymentDetails = {
        paymentMethod: selectedPaymentMethod!,
        paymentDetails: paymentMethodDetails,
        paidItems: unpaidItems.map((item) => item.id),
        totalPaid: total,
        tipAmount: tipAmount,
        tipPractitioner: tipPractitioner,
        promoCode: promoCode || undefined,
        accountCreditUsed: finalCreditAmount,
        receiptOptions,
      };

      onPaymentComplete(paymentDetails);
      onClose();
    } catch (error) {
      setErrors({ general: "Payment processing failed. Please try again." });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRemoveItem = (itemId: string) => {
    if (onRemoveItem) {
      onRemoveItem(itemId);
    }
  };

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setSelectedPaymentMethod(null);
      setIsProcessing(false);
      setSelectedCardId("");
      setNewCardDetails({
        number: "",
        expiry: "",
        cvv: "",
        name: "",
        saveCard: false,
      });
      setTerminalStatus("idle");
      setPdqDetails({
        amount: "",
        last4: "",
        brand: "",
        authCode: "",
        confirmed: false,
      });
      setCashDetails({ received: "", change: 0 });
      setPromoCode("");
      setPromoDiscount(0);
      setUseAccountCredit(false);
      setAccountCreditAmount(0);
      setManualDiscount({ type: "percentage", value: 0 });
      setTipAmount(0);
      setCustomTip("");
      setTipPractitioner("");
      setReceiptOptions({ email: true, sms: false, print: false });
      setShowSplitForm(false);
      setSplitPayments({});
      setSplitBalance(0);
      setErrors({});
    }
  }, [isOpen]);

  // Auto-apply account credit when enabled
  useEffect(() => {
    if (useAccountCredit && member?.creditBalance) {
      setAccountCreditAmount(maxCreditUsable);
    } else {
      setAccountCreditAmount(0);
    }
  }, [useAccountCredit, maxCreditUsable, member?.creditBalance]);

  // Handle terminal integrated flow
  const handleTerminalPayment = async () => {
    setTerminalStatus("connecting");
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setTerminalStatus("waiting");
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Simulate success/failure
    const success = Math.random() > 0.1; // 90% success rate
    if (success) {
      setTerminalStatus("success");
    } else {
      setTerminalStatus("error");
      setErrors({
        terminal: "Card declined. Please try another payment method.",
      });
    }
  };

  // Zero-due completion flow
  if (unpaidItems.length === 0 && finalTotal === 0) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <CheckCircleIcon className="w-5 h-5 text-emerald-600" />

              <span>Complete Service</span>
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircleIcon className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Ready to Complete
              </h3>
              <p className="text-slate-600 text-sm">
                No outstanding balance. Mark this service as completed.
              </p>
            </div>

            {member && (
              <div className="bg-slate-50 rounded-lg p-3 border">
                <div className="flex items-center space-x-2">
                  <UserIcon className="w-4 h-4 text-slate-500" />

                  <span className="text-sm font-medium text-slate-900">
                    {member.name}
                  </span>
                </div>
              </div>
            )}

            <div className="flex space-x-2">
              <Button variant="outline" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button
                onClick={() => {
                  onPaymentComplete({
                    paymentMethod: "none",
                    paymentDetails: {},
                    paidItems: [],
                    totalPaid: 0,
                    receiptOptions,
                  });
                  onClose();
                }}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700"
              >
                <CheckCircleIcon className="w-4 h-4 mr-2" />
                Complete & Checkout
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  // All items already paid
  if (unpaidItems.length === 0) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <CheckCircleIcon className="w-5 h-5 text-emerald-600" />

              <span>All Items Paid</span>
            </DialogTitle>
          </DialogHeader>
          <div className="text-center py-8">
            <p className="text-slate-600">
              All items in this booking have been paid for.
            </p>
            <Button onClick={onClose} className="mt-4">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>{title}</span>
            {member && (
              <Badge variant="outline" className="text-xs">
                {member.name}
              </Badge>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Items to be paid */}
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-900">Items to Pay</h3>
            <div className="space-y-2">
              {unpaidItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-slate-900">
                        {item.name}
                      </span>
                      {item.kind === "add_on" && (
                        <Badge variant="secondary" className="text-xs">
                          <SparklesIcon className="w-3 h-3 mr-1" />
                          Add-on
                        </Badge>
                      )}
                      {item.category && (
                        <Badge variant="outline" className="text-xs">
                          {item.category}
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm text-slate-600 mt-1">
                      {item.practitioner && <span>{item.practitioner}</span>}
                      {item.duration_minutes && (
                        <span> • {item.duration_minutes} min</span>
                      )}
                      {item.quantity > 1 && (
                        <span> • Qty: {item.quantity}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <div className="space-y-1">
                        {item.discount_amount > 0 && (
                          <div className="text-sm text-slate-500 line-through">
                            ${(item.unit_price * item.quantity).toFixed(2)}
                          </div>
                        )}
                        <div className="font-semibold text-slate-900 text-lg">
                          ${(item.final_price * item.quantity).toFixed(2)}
                        </div>
                        {item.discount_amount > 0 && (
                          <div className="text-xs text-green-600 font-medium">
                            Save $
                            {(item.discount_amount * item.quantity).toFixed(2)}
                          </div>
                        )}
                      </div>
                    </div>
                    {onRemoveItem && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveItem(item.id)}
                        className="h-8 w-8 p-0 text-slate-500 hover:text-red-600"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Summary */}
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-900 text-lg">
              Payment Summary
            </h3>
            <div className="space-y-3 p-5 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border border-slate-200">
              <div className="flex justify-between text-base">
                <span className="text-slate-700 font-medium">Subtotal</span>
                <span className="font-semibold text-slate-900">
                  ${paymentSummary.subtotal.toFixed(2)}
                </span>
              </div>
              {paymentSummary.discount_total > 0 && (
                <div className="flex justify-between text-base">
                  <span className="text-slate-700 font-medium">Discount</span>
                  <span className="font-semibold text-green-600">
                    -${paymentSummary.discount_total.toFixed(2)}
                  </span>
                </div>
              )}
              {paymentSummary.tax_total > 0 && (
                <div className="flex justify-between text-base">
                  <span className="text-slate-700 font-medium">Tax</span>
                  <span className="font-semibold text-slate-900">
                    ${paymentSummary.tax_total.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold border-t border-slate-200 pt-3 mt-2">
                <span className="text-slate-900">Amount Due</span>
                <span className="text-slate-900 text-xl">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Member Credit Balance */}
          {member && (member.creditBalance || 0) > 0 && (
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-green-900">
                  Account Credit Available
                </span>
                <Badge
                  variant="secondary"
                  className="bg-green-100 text-green-800"
                >
                  ${(member.creditBalance || 0).toFixed(2)}
                </Badge>
              </div>
            </div>
          )}

          {/* Payment Methods */}
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-900">Payment Method</h3>
            <div className="grid grid-cols-2 gap-3">
              {paymentMethods.map((method) => {
                const isSelected = selectedPaymentMethod === method.id;
                const isDisabled =
                  method.id === "account" &&
                  (!member || (member.creditBalance || 0) < total);

                return (
                  <button
                    key={method.id}
                    onClick={() =>
                      !isDisabled && handlePaymentMethodSelect(method.id)
                    }
                    disabled={isDisabled}
                    className={cn(
                      "flex items-center space-x-3 p-4 rounded-lg border-2 transition-all",
                      isSelected
                        ? "border-indigo-600 bg-indigo-50"
                        : isDisabled
                          ? "border-slate-200 bg-slate-50 opacity-50 cursor-not-allowed"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    )}
                  >
                    <div
                      className={cn(
                        isSelected ? "text-indigo-600" : "text-slate-600"
                      )}
                    >
                      {getPaymentIcon(method.id)}
                    </div>
                    <div className="text-left">
                      <div
                        className={cn(
                          "font-medium",
                          isSelected ? "text-indigo-900" : "text-slate-900"
                        )}
                      >
                        {method.name}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Split Payment Form */}
          {showSplitForm && (
            <div className="space-y-4 p-4 bg-slate-50 rounded-lg border">
              <h4 className="font-medium text-slate-900">Split Payment</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CreditCardIcon className="w-4 h-4 text-slate-600" />

                  <span className="font-medium text-slate-900 w-16">Card</span>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={splitPayments.card || ""}
                    onChange={(e) =>
                      handleSplitAmountChange("card", e.target.value)
                    }
                    className="flex-1"
                  />
                </div>
                <div className="flex items-center space-x-3">
                  <BanknoteIcon className="w-4 h-4 text-slate-600" />

                  <span className="font-medium text-slate-900 w-16">Cash</span>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={splitPayments.cash || ""}
                    onChange={(e) =>
                      handleSplitAmountChange("cash", e.target.value)
                    }
                    className="flex-1"
                  />
                </div>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-slate-200">
                <span className="text-slate-600">Remaining</span>
                <span
                  className={cn(
                    "font-medium",
                    splitBalance > 0.01 ? "text-red-600" : "text-green-600"
                  )}
                >
                  ${Math.abs(splitBalance).toFixed(2)}
                </span>
              </div>
            </div>
          )}

          {/* Complete Payment Button */}
          <div className="flex space-x-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isProcessing}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCompleteSale}
              disabled={!canCompleteSale() || isProcessing}
              className="flex-1 bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Processing...
                </>
              ) : (
                <>
                  <CheckCircleIcon className="w-4 h-4 mr-2" />
                  Process Payment • ${total.toFixed(2)}
                </>
              )}
            </Button>
          </div>

          {/* Payment Warnings */}
          {selectedPaymentMethod === "account" &&
            member &&
            (member.creditBalance || 0) < total && (
              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-sm text-amber-800">
                  Insufficient credit. Available: $
                  {(member.creditBalance || 0).toFixed(2)}
                </p>
              </div>
            )}

          {showSplitForm && Math.abs(splitBalance) > 0.01 && (
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
              <p className="text-sm text-amber-800">
                Split amounts must equal total amount due.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
