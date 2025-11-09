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

interface EnhancedCheckoutModalProps {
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

export default function EnhancedCheckoutModal({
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
}: EnhancedCheckoutModalProps) {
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

  // Error states
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Calculate payment summary
  const unpaidItems = lineItems.filter((item) => item.status === "unpaid");

  const baseTotal = unpaidItems.reduce(
    (sum, item) => sum + item.final_price * item.quantity,
    0
  );
  const additionalDiscount =
    promoDiscount +
    (manualDiscount.type === "percentage"
      ? (baseTotal * manualDiscount.value) / 100
      : manualDiscount.value);

  const maxCreditUsable = Math.min(
    member?.creditBalance || 0,
    baseTotal - additionalDiscount
  );

  const finalCreditAmount = useAccountCredit ? maxCreditUsable : 0;
  const finalTotal = Math.max(
    0,
    baseTotal - additionalDiscount - finalCreditAmount
  );
  const totalWithTip = finalTotal + tipAmount;

  // Get eligible practitioners for tips
  const tipEligiblePractitioners = [
    ...new Set(
      unpaidItems
        .filter((item) => item.is_tip_eligible && item.practitioner)
        .map((item) => item.practitioner!)
    ),
  ];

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

    if (methodId === "cash") {
      setCashDetails({ received: "", change: 0 });
    } else if (methodId === "terminal_pdq") {
      setPdqDetails({
        amount: totalWithTip.toFixed(2),
        last4: "",
        brand: "",
        authCode: "",
        confirmed: false,
      });
    } else if (methodId === "terminal_integrated") {
      setTerminalStatus("idle");
    }
  };

  const canCompleteSale = () => {
    if (!selectedPaymentMethod || unpaidItems.length === 0) return false;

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
        return received >= totalWithTip;
      case "account":
        return (
          canChargeToAccount &&
          member &&
          (member.creditBalance || 0) >= totalWithTip
        );

      default:
        return false;
    }
  };

  const handleCompleteSale = async () => {
    if (!canCompleteSale()) return;

    setIsProcessing(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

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
        totalPaid: totalWithTip,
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
      setManualDiscount({ type: "percentage", value: 0 });
      setTipAmount(0);
      setCustomTip("");
      setTipPractitioner("");
      setReceiptOptions({ email: true, sms: false, print: false });
      setErrors({});
    }
  }, [isOpen]);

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
      setCashDetails((prev) => ({ ...prev, change: received - totalWithTip }));
    }
  }, [cashDetails.received, totalWithTip, selectedPaymentMethod]);

  // Zero-due completion flow
  if (unpaidItems.length === 0 && finalTotal === 0) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <CheckCircleIcon className="w-5 h-5 text-emerald-600" />

              <span>Complete & Check out</span>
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
                No outstanding balance.{" "}
                {context === "booking"
                  ? "Mark this service as completed."
                  : "Complete this transaction."}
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
                Complete & Check out
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Items and Summary */}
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
                          <Badge
                            variant="secondary"
                            className={cn(
                              "text-xs",
                              item.duration_minutes && item.duration_minutes > 0
                                ? "bg-blue-100 text-blue-800 border-blue-200"
                                : "bg-slate-100 text-slate-800 border-slate-200"
                            )}
                          >
                            <SparklesIcon className="w-3 h-3 mr-1" />

                            {item.duration_minutes && item.duration_minutes > 0
                              ? "Timed Add-on"
                              : "Add-on"}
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
                          <span>
                            {" "}
                            • {item.duration_minutes} min
                            {item.kind === "add_on" && (
                              <span className="text-blue-600 font-medium ml-1">
                                (extends appointment)
                              </span>
                            )}
                          </span>
                        )}
                        {item.quantity > 1 && (
                          <span> • Qty: {item.quantity}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="text-right">
                        <div className="font-semibold text-slate-900 text-lg">
                          ${(item.final_price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                      {onRemoveItem && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onRemoveItem(item.id)}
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

            {/* Discounts and Credits */}
            {canApplyDiscounts && (
              <div className="space-y-3">
                <h3 className="font-semibold text-slate-900">
                  Discounts & Credits
                </h3>

                {/* Promo Code */}
                <div className="flex space-x-2">
                  <Input
                    placeholder="Promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1"
                  />

                  <Button
                    variant="outline"
                    onClick={() => {
                      // Mock promo validation
                      if (promoCode === "SAVE10") setPromoDiscount(10);
                    }}
                  >
                    <GiftIcon className="w-4 h-4 mr-2" />
                    Apply
                  </Button>
                </div>
                {errors.promo && (
                  <p className="text-sm text-red-600">{errors.promo}</p>
                )}

                {/* Account Credit */}
                {member && member.creditBalance && member.creditBalance > 0 && (
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="use-credit"
                      checked={useAccountCredit}
                      onCheckedChange={setUseAccountCredit}
                    />

                    <label htmlFor="use-credit" className="text-sm">
                      Use account credit (${member.creditBalance.toFixed(2)}{" "}
                      available)
                    </label>
                  </div>
                )}
              </div>
            )}

            {/* Tips */}
            {tipEligiblePractitioners.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-semibold text-slate-900">Add Tip</h3>

                {tipEligiblePractitioners.length > 1 && (
                  <Select
                    value={tipPractitioner}
                    onValueChange={setTipPractitioner}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select practitioner" />
                    </SelectTrigger>
                    <SelectContent>
                      {tipEligiblePractitioners.map((practitioner) => (
                        <SelectItem key={practitioner} value={practitioner}>
                          {practitioner}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}

                <div className="grid grid-cols-4 gap-2">
                  {tipPresets.map((percentage) => (
                    <Button
                      key={percentage}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const tipValue = (finalTotal * percentage) / 100;
                        setTipAmount(tipValue);
                        setCustomTip("");
                      }}
                      className={cn(
                        tipAmount === (finalTotal * percentage) / 100 &&
                          "bg-indigo-50 border-indigo-600"
                      )}
                    >
                      {percentage}%
                    </Button>
                  ))}
                </div>

                <Input
                  placeholder="Custom tip amount"
                  value={customTip}
                  onChange={(e) => {
                    setCustomTip(e.target.value);
                    setTipAmount(parseFloat(e.target.value) || 0);
                  }}
                  type="number"
                  step="0.01"
                />
              </div>
            )}

            {/* Payment Summary */}
            <div className="space-y-3 p-5 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border border-slate-200">
              <h3 className="font-semibold text-slate-900 text-lg">
                Payment Summary
              </h3>

              <div className="space-y-2">
                <div className="flex justify-between text-base">
                  <span className="text-slate-700">Subtotal</span>
                  <span className="font-semibold">${baseTotal.toFixed(2)}</span>
                </div>

                {additionalDiscount > 0 && (
                  <div className="flex justify-between text-base">
                    <span className="text-slate-700">Discount</span>
                    <span className="font-semibold text-green-600">
                      -${additionalDiscount.toFixed(2)}
                    </span>
                  </div>
                )}

                {finalCreditAmount > 0 && (
                  <div className="flex justify-between text-base">
                    <span className="text-slate-700">Account Credit</span>
                    <span className="font-semibold text-green-600">
                      -${finalCreditAmount.toFixed(2)}
                    </span>
                  </div>
                )}

                {tipAmount > 0 && (
                  <div className="flex justify-between text-base">
                    <span className="text-slate-700">Tip</span>
                    <span className="font-semibold">
                      ${tipAmount.toFixed(2)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between text-lg font-bold border-t border-slate-200 pt-3 mt-2">
                  <span className="text-slate-900">Total Due</span>
                  <span className="text-slate-900 text-xl">
                    ${totalWithTip.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Payment Methods */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-slate-900">Payment Method</h3>
              <div className="space-y-2">
                {paymentMethods.map((method) => {
                  const isSelected = selectedPaymentMethod === method.id;
                  const isDisabled =
                    (method.id === "account" &&
                      (!canChargeToAccount ||
                        !member ||
                        (member.creditBalance || 0) < totalWithTip)) ||
                    (method.id === "card_on_file" &&
                      (!member?.savedCards || member.savedCards.length === 0));

                  return (
                    <button
                      key={method.id}
                      onClick={() =>
                        !isDisabled && handlePaymentMethodSelect(method.id)
                      }
                      disabled={isDisabled}
                      className={cn(
                        "w-full flex items-center space-x-3 p-4 rounded-lg border-2 transition-all text-left",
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
                      <div className="flex-1">
                        <div
                          className={cn(
                            "font-medium",
                            isSelected ? "text-indigo-900" : "text-slate-900"
                          )}
                        >
                          {method.name}
                        </div>
                        <div className="text-sm text-slate-600">
                          {method.description}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Payment Method Forms */}
            {selectedPaymentMethod === "card_on_file" && member?.savedCards && (
              <div className="space-y-3">
                <h4 className="font-medium text-slate-900">Select Card</h4>
                <Select
                  value={selectedCardId}
                  onValueChange={setSelectedCardId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose saved card" />
                  </SelectTrigger>
                  <SelectContent>
                    {member.savedCards.map((card) => (
                      <SelectItem key={card.id} value={card.id}>
                        {card.brand} •••• {card.last4} ({card.exp_month}/
                        {card.exp_year})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {selectedPaymentMethod === "new_card" && (
              <div className="space-y-3">
                <h4 className="font-medium text-slate-900">Card Details</h4>
                <Input
                  placeholder="Card number"
                  value={newCardDetails.number}
                  onChange={(e) =>
                    setNewCardDetails((prev) => ({
                      ...prev,
                      number: e.target.value,
                    }))
                  }
                />

                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="MM/YY"
                    value={newCardDetails.expiry}
                    onChange={(e) =>
                      setNewCardDetails((prev) => ({
                        ...prev,
                        expiry: e.target.value,
                      }))
                    }
                  />

                  <Input
                    placeholder="CVV"
                    value={newCardDetails.cvv}
                    onChange={(e) =>
                      setNewCardDetails((prev) => ({
                        ...prev,
                        cvv: e.target.value,
                      }))
                    }
                  />
                </div>
                <Input
                  placeholder="Cardholder name"
                  value={newCardDetails.name}
                  onChange={(e) =>
                    setNewCardDetails((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                />

                {member && (
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="save-card"
                      checked={newCardDetails.saveCard}
                      onCheckedChange={(checked) =>
                        setNewCardDetails((prev) => ({
                          ...prev,
                          saveCard: !!checked,
                        }))
                      }
                    />

                    <label htmlFor="save-card" className="text-sm">
                      Save card for future use
                    </label>
                  </div>
                )}
              </div>
            )}

            {selectedPaymentMethod === "terminal_integrated" && (
              <div className="space-y-3">
                <h4 className="font-medium text-slate-900">Terminal Payment</h4>
                <div className="p-4 border rounded-lg">
                  {terminalStatus === "idle" && (
                    <Button
                      onClick={async () => {
                        setTerminalStatus("connecting");
                        await new Promise((resolve) =>
                          setTimeout(resolve, 1000)
                        );
                        setTerminalStatus("waiting");
                        await new Promise((resolve) =>
                          setTimeout(resolve, 2000)
                        );
                        setTerminalStatus("success");
                      }}
                      className="w-full"
                    >
                      Start Terminal Payment
                    </Button>
                  )}
                  {terminalStatus === "connecting" && (
                    <div className="flex items-center space-x-2">
                      <LoaderIcon className="w-4 h-4 animate-spin" />

                      <span>Connecting to terminal...</span>
                    </div>
                  )}
                  {terminalStatus === "waiting" && (
                    <div className="flex items-center space-x-2">
                      <LoaderIcon className="w-4 h-4 animate-spin" />

                      <span>Present card to terminal</span>
                    </div>
                  )}
                  {terminalStatus === "success" && (
                    <div className="flex items-center space-x-2 text-green-600">
                      <CheckCircleIcon className="w-4 h-4" />

                      <span>Payment approved</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedPaymentMethod === "terminal_pdq" && (
              <div className="space-y-3">
                <h4 className="font-medium text-slate-900">
                  External Terminal
                </h4>
                <Input
                  placeholder="Last 4 digits"
                  value={pdqDetails.last4}
                  onChange={(e) =>
                    setPdqDetails((prev) => ({
                      ...prev,
                      last4: e.target.value,
                    }))
                  }
                />

                <Input
                  placeholder="Authorization code"
                  value={pdqDetails.authCode}
                  onChange={(e) =>
                    setPdqDetails((prev) => ({
                      ...prev,
                      authCode: e.target.value,
                    }))
                  }
                />

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="pdq-confirmed"
                    checked={pdqDetails.confirmed}
                    onCheckedChange={(checked) =>
                      setPdqDetails((prev) => ({
                        ...prev,
                        confirmed: !!checked,
                      }))
                    }
                  />

                  <label htmlFor="pdq-confirmed" className="text-sm">
                    Payment confirmed on terminal
                  </label>
                </div>
              </div>
            )}

            {selectedPaymentMethod === "cash" && (
              <div className="space-y-3">
                <h4 className="font-medium text-slate-900">Cash Payment</h4>
                <Input
                  placeholder="Amount received"
                  value={cashDetails.received}
                  onChange={(e) =>
                    setCashDetails((prev) => ({
                      ...prev,
                      received: e.target.value,
                    }))
                  }
                  type="number"
                  step="0.01"
                />

                {cashDetails.change !== 0 && (
                  <div
                    className={cn(
                      "p-3 rounded-lg",
                      cashDetails.change >= 0
                        ? "bg-green-50 text-green-800"
                        : "bg-red-50 text-red-800"
                    )}
                  >
                    Change due: ${Math.abs(cashDetails.change).toFixed(2)}
                  </div>
                )}
              </div>
            )}

            {/* Receipt Options */}
            <div className="space-y-3">
              <h4 className="font-medium text-slate-900">Receipt Options</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="email-receipt"
                    checked={receiptOptions.email}
                    onCheckedChange={(checked) =>
                      setReceiptOptions((prev) => ({
                        ...prev,
                        email: !!checked,
                      }))
                    }
                  />

                  <MailIcon className="w-4 h-4 text-slate-500" />

                  <label htmlFor="email-receipt" className="text-sm">
                    Email receipt
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="sms-receipt"
                    checked={receiptOptions.sms}
                    onCheckedChange={(checked) =>
                      setReceiptOptions((prev) => ({ ...prev, sms: !!checked }))
                    }
                  />

                  <MessageSquareIcon className="w-4 h-4 text-slate-500" />

                  <label htmlFor="sms-receipt" className="text-sm">
                    SMS receipt
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="print-receipt"
                    checked={receiptOptions.print}
                    onCheckedChange={(checked) =>
                      setReceiptOptions((prev) => ({
                        ...prev,
                        print: !!checked,
                      }))
                    }
                  />

                  <PrinterIcon className="w-4 h-4 text-slate-500" />

                  <label htmlFor="print-receipt" className="text-sm">
                    Print receipt
                  </label>
                </div>
              </div>
            </div>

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
                    <LoaderIcon className="w-4 h-4 animate-spin mr-2" />
                    Processing...
                  </>
                ) : totalWithTip === 0 ? (
                  <>
                    <CheckCircleIcon className="w-4 h-4 mr-2" />
                    Complete & Check out
                  </>
                ) : (
                  <>
                    <CheckCircleIcon className="w-4 h-4 mr-2" />
                    Pay ${totalWithTip.toFixed(2)}
                  </>
                )}
              </Button>
            </div>

            {/* Error Messages */}
            {errors.general && (
              <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                <p className="text-sm text-red-800">{errors.general}</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
