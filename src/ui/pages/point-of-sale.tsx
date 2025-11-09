import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  SearchIcon,
  PlusIcon,
  ShoppingCartIcon,
  ExpandIcon,
  UserPlusIcon,
} from "lucide-react";
import PosFnbSelector from "@/ui/components/pos-fnb-selector";
import { posProducts, type CartItem } from "@/ui/data/pos-data";
import PosHeader from "@/ui/components/pos-header";
import EnhancedCheckoutModal from "@/ui/components/enhanced-checkout-modal";
import PosMemberSelectionModal from "@/ui/components/pos-member-selection-modal";

export default function PointOfSale() {
  const [selectedMember, setSelectedMember] = useState<any | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [customerSearch, setCustomerSearch] = useState("");
  const [activeTab, setActiveTab] = useState("fnb");
  const [itemSearch, setItemSearch] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);
  const [showMemberSelection, setShowMemberSelection] = useState(false);

  // Calculate totals - simplified for F&B and products only
  const calculateItemPrice = (item: CartItem) => {
    return item.price;
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + calculateItemPrice(item) * item.quantity,
    0
  );
  const total = subtotal;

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

  const handleAddToCart = (item: any) => {
    const cartItem: CartItem = {
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      category: item.category,
      type: "product", // Only products (F&B and retail) in POS
      ...(item.description && { description: item.description }),
      ...(item.prepTime && { prepTime: item.prepTime }),
    };

    setCartItems((prev) => {
      const existingItem = prev.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prev.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, cartItem];
    });
  };

  const handleQuickAddFnb = (itemId: string) => {
    const item = posProducts.find((p) => p.id === itemId);
    if (item) {
      handleAddToCart(item);
    }
  };

  const handleProductSearch = (query: string) => {
    setItemSearch(query);
    setActiveTab("fnb"); // Switch to F&B tab when searching products
  };

  const handleBarcodeSearch = () => {
    // Implement barcode scanning logic
    console.log("Barcode scanning activated");
  };

  // Get items based on active tab and search
  const getItems = () => {
    let items = [];
    switch (activeTab) {
      case "fnb":
        // Filter products to show only F&B categories
        items = posProducts.filter((product) =>
          [
            "smoothies",
            "protein-shakes",
            "coffee",
            "cold-beverages",
            "healthy-snacks",
          ].includes(product.category)
        );
        break;
      case "products":
        // Filter products to show non-F&B categories
        items = posProducts.filter(
          (product) =>
            ![
              "smoothies",
              "protein-shakes",
              "coffee",
              "cold-beverages",
              "healthy-snacks",
            ].includes(product.category)
        );
        break;
      default:
        items = [];
    }

    // Filter items based on search query
    if (itemSearch) {
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(itemSearch.toLowerCase()) ||
          item.category.toLowerCase().includes(itemSearch.toLowerCase()) ||
          (item.description &&
            item.description.toLowerCase().includes(itemSearch.toLowerCase()))
      );
    }

    return items;
  };

  const getCategoryBadgeColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "spa":
        return "bg-purple-100 text-purple-800";
      case "fitness":
        return "bg-green-100 text-green-800";
      case "supplements":
        return "bg-blue-100 text-blue-800";
      case "equipment":
        return "bg-orange-100 text-orange-800";
      case "smoothies":
        return "bg-green-100 text-green-800";
      case "protein-shakes":
        return "bg-blue-100 text-blue-800";
      case "coffee":
        return "bg-amber-100 text-amber-800";
      case "cold-beverages":
        return "bg-cyan-100 text-cyan-800";
      case "healthy-snacks":
        return "bg-emerald-100 text-emerald-800";
      case "beverages":
        return "bg-cyan-100 text-cyan-800";
      case "accessories":
        return "bg-pink-100 text-pink-800";
      case "time-extension":
        return "bg-amber-100 text-amber-800";
      case "spa-enhancement":
        return "bg-rose-100 text-rose-800";
      case "wellness-enhancement":
        return "bg-emerald-100 text-emerald-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced POS Header */}
      <PosHeader
        selectedMember={selectedMember}
        onMemberSelect={setSelectedMember}
        onCreateWalkIn={handleCreateWalkIn}
        cartItems={cartItems}
        cartTotal={total}
        onProductSearch={handleProductSearch}
        onBarcodeSearch={handleBarcodeSearch}
        onQuickAddFnb={handleQuickAddFnb}
      />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Add Items Section */}
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900">Add Items</h2>
            <Button variant="outline" size="sm" className="text-slate-600">
              + Custom
            </Button>
          </div>

          {/* Search Items */}
          <div className="relative mb-4">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

            <Input
              placeholder="Search items..."
              value={itemSearch}
              onChange={(e) => setItemSearch(e.target.value)}
              className="pl-10 border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 mb-6 bg-slate-100 rounded-lg p-1">
            {[
              { id: "fnb", label: "F&B" },
              { id: "products", label: "Products" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.id
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Items List */}
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {activeTab === "fnb" ? (
              <PosFnbSelector
                searchQuery={itemSearch}
                onAddToCart={handleAddToCart}
              />
            ) : (
              getItems().map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-medium text-slate-900">
                        {item.name}
                      </h3>
                      <Badge
                        variant="secondary"
                        className={`text-xs ${getCategoryBadgeColor(item.category)}`}
                      >
                        {item.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-600">
                      {item.description || item.category}
                      {item.prepTime && ` • ${item.prepTime} min prep`}
                      {item.isPopular && (
                        <span className="ml-2 text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">
                          Popular
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <span className="font-semibold text-slate-900">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleAddToCart(item)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full w-8 h-8 p-0 flex-shrink-0"
                    >
                      <PlusIcon className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Cart Section */}
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900 flex items-center">
              <ShoppingCartIcon className="w-5 h-5 mr-2" />
              Cart ({cartItems.length})
            </h2>
          </div>

          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCartIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />

              <p className="text-slate-500 mb-2">Cart is empty</p>
              <p className="text-sm text-slate-400">
                Add items to cart to proceed with payment
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Cart Items */}
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-900">
                        {item.name}
                      </h4>
                      <p className="text-sm text-slate-600">
                        ${calculateItemPrice(item).toFixed(2)} × {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-slate-900">
                        ${(calculateItemPrice(item) * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cart Summary */}
              <div className="border-t border-slate-200 pt-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-slate-600">
                    Items in cart: {cartItems.length}
                  </span>
                  <span className="text-sm text-slate-600">
                    Total value: ${total.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Button
                onClick={() => {
                  // Check if member is selected, if not show member selection modal
                  if (!selectedMember) {
                    setShowMemberSelection(true);
                  } else {
                    setShowCheckout(true);
                  }
                }}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 text-base font-semibold"
                disabled={cartItems.length === 0}
              >
                Checkout
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Member Selection Modal */}
      {showMemberSelection && (
        <PosMemberSelectionModal
          isOpen={showMemberSelection}
          onClose={() => setShowMemberSelection(false)}
          onMemberSelect={(member) => {
            setSelectedMember(member);
            setShowMemberSelection(false);
            setShowCheckout(true);
          }}
          onSkip={() => {
            setShowMemberSelection(false);
            setShowCheckout(true);
          }}
          onCreateWalkIn={() => {
            handleCreateWalkIn();
            setShowMemberSelection(false);
            setShowCheckout(true);
          }}
          cartTotal={total}
          itemCount={cartItems.length}
        />
      )}

      {/* Enhanced Checkout Modal */}
      {showCheckout && (
        <EnhancedCheckoutModal
          isOpen={showCheckout}
          onClose={() => setShowCheckout(false)}
          cartId={`pos_cart_${Date.now()}`}
          lineItems={cartItems.map((item) => ({
            id: item.id,
            cart_id: `pos_cart_${Date.now()}`,
            kind: "product",
            name: item.name,
            category: item.category,
            practitioner: item.practitioner,
            duration_minutes: item.duration,
            unit_price: calculateItemPrice(item),
            discount_amount: 0,
            final_price: calculateItemPrice(item),
            status: "unpaid" as const,
            quantity: item.quantity,
            is_tip_eligible: false, // No services in POS
          }))}
          member={
            selectedMember
              ? {
                  id: selectedMember.id,
                  name: `${selectedMember.firstName} ${selectedMember.lastName}`,
                  email: selectedMember.email,
                  phone: selectedMember.phone,
                  creditBalance: selectedMember.creditBalance || 0,
                  savedCards: selectedMember.savedCards || [],
                  membershipTier: selectedMember.membershipType,
                }
              : undefined
          }
          onPaymentComplete={(paymentDetails) => {
            // Handle payment completion
            console.log("Payment completed:", paymentDetails);
            // Clear cart after successful payment
            setCartItems([]);
            setShowCheckout(false);
            // Show success message or redirect
          }}
          title="Point of Sale Checkout"
          context="pos"
          canChargeToAccount={true}
          canApplyDiscounts={true}
          canUseManualEntry={false}
        />
      )}
    </div>
  );
}
