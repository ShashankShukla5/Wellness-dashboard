import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  SearchIcon,
  UserPlusIcon,
  ScanIcon,
  ShoppingCartIcon,
  CoffeeIcon,
} from "lucide-react";
import { posMembers } from "@/ui/data/pos-data";
import type { CartItem } from "@/ui/data/pos-data";

interface PosHeaderProps {
  selectedMember: any | null;
  onMemberSelect: (member: any) => void;
  onCreateWalkIn: () => void;
  cartItems: CartItem[];
  cartTotal: number;
  onProductSearch: (query: string) => void;
  onBarcodeSearch: () => void;
  onQuickAddFnb?: (itemId: string) => void;
}

export default function PosHeader({
  selectedMember,
  onMemberSelect,
  onCreateWalkIn,
  cartItems,
  cartTotal,
  onProductSearch,
  onBarcodeSearch,
  onQuickAddFnb,
}: PosHeaderProps) {
  const [smartSearch, setSmartSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchMode, setSearchMode] = useState<"member" | "product">("member");

  // Filter members and products based on search
  const filteredMembers = posMembers.filter(
    (member) =>
      member.firstName.toLowerCase().includes(smartSearch.toLowerCase()) ||
      member.lastName.toLowerCase().includes(smartSearch.toLowerCase()) ||
      member.email.toLowerCase().includes(smartSearch.toLowerCase())
  );

  const handleMemberSelect = (member: any) => {
    onMemberSelect(member);
    setSmartSearch(`${member.firstName} ${member.lastName}`);
    setShowDropdown(false);
  };

  const handleSearchChange = (value: string) => {
    setSmartSearch(value);
    setShowDropdown(true);

    // Auto-detect search intent
    if (value.includes("@") || /^[A-Za-z]+ [A-Za-z]+$/.test(value)) {
      setSearchMode("member");
    } else if (value.length > 2) {
      setSearchMode("product");
      onProductSearch(value);
    }
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="bg-white rounded-xl border border-slate-200/60 p-4">
      {/* Smart Search Bar */}
      <div className="flex items-center space-x-3">
        <div className="flex-1 relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

          <Input
            placeholder="Search members or add items..."
            value={smartSearch}
            onChange={(e) => handleSearchChange(e.target.value)}
            onFocus={() => setShowDropdown(true)}
            className="pl-10 pr-16 rounded-lg border-slate-200/60 focus:border-indigo-300 focus:ring-1 focus:ring-indigo-100 h-11"
          />

          <Button
            variant="ghost"
            size="sm"
            onClick={onBarcodeSearch}
            className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 p-0 hover:bg-slate-100"
          >
            <ScanIcon className="w-4 h-4" />
          </Button>

          {/* Smart Dropdown */}
          {showDropdown && smartSearch && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
              {searchMode === "member" && filteredMembers.length > 0 ? (
                <>
                  <div className="px-3 py-2 text-xs font-medium text-slate-500 bg-slate-50 border-b">
                    MEMBERS
                  </div>
                  {filteredMembers.slice(0, 5).map((member) => (
                    <button
                      key={member.id}
                      onClick={() => handleMemberSelect(member)}
                      className="w-full flex items-center space-x-3 p-3 hover:bg-slate-50 transition-colors text-left"
                    >
                      <img
                        src={member.avatar}
                        alt={member.firstName}
                        className="w-8 h-8 rounded-full"
                      />

                      <div className="flex-1">
                        <div className="font-medium text-slate-900">
                          {member.firstName} {member.lastName}
                        </div>
                        <div className="text-sm text-slate-600">
                          {member.membershipType}
                        </div>
                      </div>
                      {member.creditBalance > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          ${member.creditBalance}
                        </Badge>
                      )}
                    </button>
                  ))}
                </>
              ) : (
                <div className="p-3 text-sm text-slate-600 text-center">
                  {searchMode === "member"
                    ? "No members found"
                    : "Continue typing to search products..."}
                </div>
              )}
            </div>
          )}
        </div>

        <Button
          variant="outline"
          onClick={onCreateWalkIn}
          className="rounded-lg border-slate-200/60 hover:bg-slate-50 px-4 h-11"
        >
          <UserPlusIcon className="w-4 h-4 mr-2" />
          Walk-In
        </Button>

        {/* Cart Summary - Compact */}
        <div className="flex items-center space-x-2 px-3 py-2 bg-slate-50 rounded-lg border border-slate-200/60">
          <ShoppingCartIcon className="w-4 h-4 text-slate-600" />

          <span className="text-sm font-medium text-slate-900">
            {totalItems} items
          </span>
          <span className="text-sm font-bold text-slate-900">
            ${cartTotal.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Member Status Display */}
      <div className="mt-3">
        {selectedMember ? (
          <div className="flex items-center space-x-3 p-2 bg-indigo-50 rounded-lg border border-indigo-200">
            <img
              src={selectedMember.avatar}
              alt={selectedMember.firstName}
              className="w-8 h-8 rounded-full"
            />

            <div className="flex-1">
              <div className="text-sm font-medium text-indigo-900">
                {selectedMember.firstName} {selectedMember.lastName}
              </div>
              <div className="text-xs text-indigo-700">
                {selectedMember.membershipType}
                {selectedMember.creditBalance > 0 && (
                  <span className="ml-2">
                    • ${selectedMember.creditBalance} credit
                  </span>
                )}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                onMemberSelect(null);
                setSmartSearch("");
              }}
              className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-100 h-8 w-8 p-0"
            >
              ×
            </Button>
          </div>
        ) : (
          <div className="flex items-center space-x-3 p-2 bg-amber-50 rounded-lg border border-amber-200">
            <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
              <UserPlusIcon className="w-4 h-4 text-amber-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-amber-900">
                No member selected
              </div>
              <div className="text-xs text-amber-700">
                You'll be prompted to add a member at checkout (optional)
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDropdown(true)}
              className="text-amber-600 hover:text-amber-700 hover:bg-amber-100 text-xs px-2 py-1 h-6"
            >
              Add Now
            </Button>
          </div>
        )}
      </div>

      {/* F&B Quick Access */}
      {onQuickAddFnb && (
        <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">
              Quick F&B
            </span>
            <span className="text-xs text-slate-500">Popular items</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "fnb_007", name: "Espresso", price: 2.99 },
              { id: "fnb_010", name: "Latte", price: 4.99 },
              { id: "fnb_004", name: "Protein Shake", price: 7.99 },
              { id: "fnb_001", name: "Green Smoothie", price: 8.99 },
            ].map((item) => (
              <Button
                key={item.id}
                variant="outline"
                size="sm"
                onClick={() => onQuickAddFnb(item.id)}
                className="text-xs px-2 py-1 h-7 border-slate-300 hover:bg-slate-100"
              >
                {item.name} • ${item.price}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
