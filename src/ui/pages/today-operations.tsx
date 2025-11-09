import { useState } from "react";
import PosHeader from "@/ui/components/pos-header";
import PosProductSelector from "@/ui/components/pos-product-selector";
import PosCart from "@/ui/components/pos-cart";
import PosPayment from "@/ui/components/pos-payment";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircleIcon,
  PrinterIcon,
  ReceiptIcon,
  RefreshCwIcon,
} from "lucide-react";
import { type CartItem } from "@/ui/data/pos-data";

export default function TodayOperations() {
  const [selectedMember, setSelectedMember] = useState<any | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [productSearchQuery, setProductSearchQuery] = useState("");
  const [discount, setDiscount] = useState<{
    type: string;
    value: number;
  } | null>(null);
  const [lastTransaction, setLastTransaction] = useState<any | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Calculate totals
  const subtotal = cartItems.reduce(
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

  const handleMemberSelect = (member: any) => {
    setSelectedMember(member);
  };

  const handleCreateWalkIn = () => {
    const walkInCustomer = {
      id: `walkin_${Date.now()}`,
      firstName: "Walk-In",
      lastName: "Customer",
      email: "",
      phone: "",
      avatar: "https://github.com/polymet-ai.png",
      membershipType: "Guest",
      creditBalance: 0,
      totalVisits: 0,
      lastVisit: new Date().toISOString().split("T")[0],
    };
    setSelectedMember(walkInCustomer);
  };

  const handleAddToCart = (item: CartItem) => {
    setCartItems((prev) => {
      const existingItem = prev.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prev.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, item];
    });
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleApplyDiscount = (newDiscount: {
    type: string;
    value: number;
  }) => {
    setDiscount(newDiscount);
  };

  const handleClearCart = () => {
    setCartItems([]);
    setDiscount(null);
  };

  const handleCompleteSale = (
    paymentMethod: string,
    splitAmounts?: { [key: string]: number }
  ) => {
    const transaction = {
      id: `txn_${Date.now()}`,
      items: cartItems,
      subtotal,
      discount: discountAmount,
      tax,
      total,
      paymentMethod,
      splitAmounts,
      memberId: selectedMember?.id,
      memberName: selectedMember
        ? `${selectedMember.firstName} ${selectedMember.lastName}`
        : null,
      timestamp: new Date(),
      status: "completed" as const,
    };

    setLastTransaction(transaction);
    setShowSuccessModal(true);

    // Clear the cart and reset state
    setTimeout(() => {
      setCartItems([]);
      setDiscount(null);
      setSelectedMember(null);
      setProductSearchQuery("");
      setShowSuccessModal(false);
    }, 3000);
  };

  const handleProductSearch = (query: string) => {
    setProductSearchQuery(query);
  };

  const handleBarcodeSearch = () => {
    console.log("Opening barcode scanner");
    // In a real implementation, this would open a barcode scanner
  };

  const handlePrintReceipt = () => {
    console.log("Printing receipt for transaction:", lastTransaction?.id);
  };

  const handleEmailReceipt = () => {
    console.log("Emailing receipt for transaction:", lastTransaction?.id);
  };

  const handleNewTransaction = () => {
    setLastTransaction(null);
    setShowSuccessModal(false);
  };

  return (
    <div className="space-y-4">
      {/* Success Modal */}
      {showSuccessModal && lastTransaction && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircleIcon className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                Sale Completed!
              </h2>
              <div className="space-y-2">
                <p className="text-slate-600">
                  Transaction #{lastTransaction.id.slice(-6)}
                </p>
                <p className="text-3xl font-bold text-green-600">
                  ${lastTransaction.total.toFixed(2)}
                </p>
                <p className="text-sm text-slate-600">
                  Payment: {lastTransaction.paymentMethod}
                  {lastTransaction.memberName && (
                    <span className="block">
                      Customer: {lastTransaction.memberName}
                    </span>
                  )}
                </p>
              </div>
              <div className="flex space-x-3 pt-4">
                <Button
                  variant="outline"
                  onClick={handlePrintReceipt}
                  className="flex-1 rounded-xl"
                >
                  <PrinterIcon className="w-4 h-4 mr-2" />
                  Print
                </Button>
                <Button
                  variant="outline"
                  onClick={handleEmailReceipt}
                  className="flex-1 rounded-xl"
                >
                  <ReceiptIcon className="w-4 h-4 mr-2" />
                  Email
                </Button>
              </div>
              <Button
                onClick={handleNewTransaction}
                className="w-full bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 rounded-xl"
              >
                New Transaction
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Smart Search Header */}
      <div>
        <PosHeader
          selectedMember={selectedMember}
          onMemberSelect={handleMemberSelect}
          onCreateWalkIn={handleCreateWalkIn}
          cartItems={cartItems}
          cartTotal={total}
          onProductSearch={handleProductSearch}
          onBarcodeSearch={handleBarcodeSearch}
        />
      </div>

      {/* Main 3-Column POS Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column - Products & Services */}
        <div className="space-y-4">
          <PosProductSelector
            searchQuery={productSearchQuery}
            onAddToCart={handleAddToCart}
          />
        </div>

        {/* Middle Column - Cart & Checkout */}
        <div className="space-y-4">
          <PosCart
            items={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onApplyDiscount={handleApplyDiscount}
            discount={discount}
            onClearCart={handleClearCart}
          />
        </div>

        {/* Right Column - Payment */}
        <div>
          <PosPayment
            items={cartItems}
            subtotal={subtotal}
            discount={discountAmount}
            tax={tax}
            total={total}
            selectedMember={selectedMember}
            onCompleteSale={handleCompleteSale}
          />
        </div>
      </div>

      {/* Sticky Checkout Bar - Bottom of screen */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-indigo-600 text-white rounded-xl p-4 shadow-2xl z-40 min-w-80">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">
                {cartItems.length} items in cart
              </div>
              <div className="text-sm opacity-90">
                {selectedMember
                  ? `${selectedMember.firstName} ${selectedMember.lastName}`
                  : "Walk-in customer"}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xl font-bold">${total.toFixed(2)}</div>
              <div className="text-sm opacity-90">Total</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
