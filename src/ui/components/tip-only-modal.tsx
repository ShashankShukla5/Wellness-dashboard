import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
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
  SparklesIcon,
  CreditCard,
  Smartphone,
  WifiIcon,
  MailIcon,
  MessageSquareIcon,
  PrinterIcon,
  LoaderIcon,
  HeartIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface LineItem {
  id: string;
  booking_id?: string;
  kind: "service" | "add_on" | "product";
  name: string;
  category?: string;
  practitioner?: string;
  duration_minutes?: number;
  unit_price: number;
  final_price: number;
  status: "paid";
  quantity: number;
  is_tip_eligible?: boolean;
}

interface Member {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  creditBalance?: number;
  savedCards?: {
    id: string;
    last4: string;
    brand: string;
    exp_month: number;
    exp_year: number;
  }[];
}

interface TipOnlyModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingId?: string;
  paidItems: LineItem[];
  member?: Member;
  onTipComplete: (tipDetails: {
    paymentMethod: string;
    paymentDetails?: any;
    tipAmount: number;
    tipPractitioner: string;
    receiptOptions: {
      email: boolean;
      sms: boolean;
      print: boolean;
    };
  }) => void;
  title?: string;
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
    description: "Cash payment",
  },
];

const tipPresets = [10, 12.5, 15, 20];

export default function TipOnlyModal({
  isOpen,
  onClose,
  bookingId,
  paidItems,
  member,
  onTipComplete,
  title = "Add Tip",
}: TipOnlyModalProps) {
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

  // Get eligible practitioners for tips from paid items
  const tipEligiblePractitioners = [
    ...new Set(
      paidItems
        .filter(
          (item) =>
            item.is_tip_eligible !== false && // Default to tip eligible unless explicitly false
            item.practitioner &&
            (item.kind === "service" || item.kind === "add_on")
        )
        .map((item) => item.practitioner!)
    ),
  ];

  // Calculate base amount for percentage tips (total of paid services)
  const baseAmount = paidItems.reduce(
    (sum, item) => sum + item.final_price * item.quantity,
    0
  );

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
        amount: tipAmount.toFixed(2),
        last4: "",
        brand: "",
        authCode: "",
        confirmed: false,
      });
    } else if (methodId === "terminal_integrated") {
      setTerminalStatus("idle");
    }
  };

  const canCompleteTip = () => {
    if (!selectedPaymentMethod || tipAmount <= 0 || !tipPractitioner)
      return false;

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
        return received >= tipAmount;
      default:
        return false;
    }
  };

  const handleCompleteTip = async () => {
    if (!canCompleteTip()) return;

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
      }

      const tipDetails = {
        paymentMethod: selectedPaymentMethod!,
        paymentDetails: paymentMethodDetails,
        tipAmount: tipAmount,
        tipPractitioner: tipPractitioner,
        receiptOptions,
      };

      onTipComplete(tipDetails);
      onClose();
    } catch (error) {
      setErrors({ general: "Tip processing failed. Please try again." });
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
      setCashDetails((prev) => ({ ...prev, change: received - tipAmount }));
    }
  }, [cashDetails.received, tipAmount, selectedPaymentMethod]);

  // Update PDQ amount when tip changes
  useEffect(() => {
    if (selectedPaymentMethod === "terminal_pdq") {
      setPdqDetails((prev) => ({ ...prev, amount: tipAmount.toFixed(2) }));
    }
  }, [tipAmount, selectedPaymentMethod]);

  if (tipEligiblePractitioners.length === 0) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <HeartIcon className="w-5 h-5 text-slate-600" />

              <span>No Tip Available</span>
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <HeartIcon className="w-8 h-8 text-slate-500" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                No Tip-Eligible Services
              </h3>
              <p className="text-slate-600 text-sm">
                This appointment doesn't have any services that are eligible for
                tips.
              </p>
            </div>
            <Button onClick={onClose} className="w-full">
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
            <div className="flex items-center space-x-2">
              <HeartIcon className="w-5 h-5 text-indigo-600" />

              <span>{title}</span>
            </div>
            {member && (
              <Badge variant="outline" className="text-xs">
                {member.name}
              </Badge>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Services and Tip */}
          <div className="space-y-6">
            {/* Paid Services */}
            <div className="space-y-3">
              <h3 className="font-semibold text-slate-900">
                Completed Services
              </h3>
              <div className="space-y-2">
                {paidItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-slate-900">
                          {item.name}
                        </span>
                        <Badge
                          variant="outline"
                          className="text-xs bg-green-100 text-green-800"
                        >
                          Paid
                        </Badge>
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
                    <div className="text-right">
                      <div className="font-semibold text-slate-900 text-lg">
                        ${(item.final_price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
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
                      const tipValue = (baseAmount * percentage) / 100;
                      setTipAmount(tipValue);
                      setCustomTip("");
                    }}
                    className={cn(
                      tipAmount === (baseAmount * percentage) / 100 &&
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

              {tipAmount > 0 && (
                <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-indigo-900">
                      Tip for {tipPractitioner}
                    </span>
                    <span className="text-xl font-bold text-indigo-900">
                      ${tipAmount.toFixed(2)}
                    </span>
                  </div>
                </div>
              )}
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
                    method.id === "card_on_file" &&
                    (!member?.savedCards || member.savedCards.length === 0);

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

            {/* Complete Tip Button */}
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
                onClick={handleCompleteTip}
                disabled={!canCompleteTip() || isProcessing}
                className="flex-1 bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700"
              >
                {isProcessing ? (
                  <>
                    <LoaderIcon className="w-4 h-4 animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    <HeartIcon className="w-4 h-4 mr-2" />
                    Add Tip ${tipAmount.toFixed(2)}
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
