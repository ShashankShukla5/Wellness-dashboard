import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  UserIcon,
  SearchIcon,
  UserPlusIcon,
  ShoppingCartIcon,
  ArrowRightIcon,
} from "lucide-react";
import { posMembers } from "@/ui/data/pos-data";

interface PosMemberSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onMemberSelect: (member: any) => void;
  onSkip: () => void;
  onCreateWalkIn: () => void;
  cartTotal: number;
  itemCount: number;
}

export default function PosMemberSelectionModal({
  isOpen,
  onClose,
  onMemberSelect,
  onSkip,
  onCreateWalkIn,
  cartTotal,
  itemCount,
}: PosMemberSelectionModalProps) {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter members based on search query
  const filteredMembers = posMembers.filter(
    (member) =>
      member.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.phone.includes(searchQuery)
  );

  const handleMemberSelect = (member: any) => {
    onMemberSelect(member);
    onClose();
  };

  const handleSkipAndProceed = () => {
    onSkip();
    onClose();
  };

  const handleCreateWalkInAndProceed = () => {
    onCreateWalkIn();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <UserIcon className="w-5 h-5 text-indigo-600" />

            <span>Add Member to Transaction</span>
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-hidden flex flex-col space-y-6">
          {/* Transaction Summary */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 border border-indigo-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                  <ShoppingCartIcon className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">
                    Transaction Total: ${cartTotal.toFixed(2)}
                  </p>
                  <p className="text-sm text-slate-600">
                    {itemCount} item{itemCount !== 1 ? "s" : ""} in cart
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Information Banner */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <UserIcon className="w-5 h-5 text-amber-600 mt-0.5" />

              <div>
                <h3 className="font-medium text-amber-900 mb-1">
                  Link this transaction to a member?
                </h3>
                <p className="text-sm text-amber-800">
                  Adding a member allows for loyalty points, purchase history
                  tracking, and personalized service. You can also skip this
                  step for anonymous transactions.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              onClick={handleCreateWalkInAndProceed}
              variant="outline"
              className="h-auto p-4 flex flex-col items-center space-y-2 border-2 hover:border-indigo-300 hover:bg-indigo-50"
            >
              <UserPlusIcon className="w-6 h-6 text-indigo-600" />

              <div className="text-center">
                <div className="font-medium text-slate-900">Create Walk-In</div>
                <div className="text-xs text-slate-600">
                  Quick guest customer
                </div>
              </div>
            </Button>

            <Button
              onClick={handleSkipAndProceed}
              variant="outline"
              className="h-auto p-4 flex flex-col items-center space-y-2 border-2 hover:border-slate-300 hover:bg-slate-50"
            >
              <ArrowRightIcon className="w-6 h-6 text-slate-600" />

              <div className="text-center">
                <div className="font-medium text-slate-900">
                  Skip & Continue
                </div>
                <div className="text-xs text-slate-600">
                  Anonymous transaction
                </div>
              </div>
            </Button>
          </div>

          {/* Member Search */}
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-900">
              Or Select Existing Member
            </h3>

            {/* Search Input */}
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

              <Input
                placeholder="Search by name, email, or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>

            {/* Members List */}
            <div className="flex-1 overflow-y-auto max-h-64 space-y-2">
              {filteredMembers.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  {searchQuery ? (
                    <>
                      <UserIcon className="w-8 h-8 mx-auto mb-2 text-slate-300" />

                      <p>No members found matching "{searchQuery}"</p>
                      <p className="text-sm">Try a different search term</p>
                    </>
                  ) : (
                    <>
                      <UserIcon className="w-8 h-8 mx-auto mb-2 text-slate-300" />

                      <p>Start typing to search for members</p>
                    </>
                  )}
                </div>
              ) : (
                filteredMembers.slice(0, 10).map((member) => (
                  <button
                    key={member.id}
                    onClick={() => handleMemberSelect(member)}
                    className="w-full flex items-center space-x-3 p-3 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-left"
                  >
                    <img
                      src={member.avatar}
                      alt={member.firstName}
                      className="w-10 h-10 rounded-full"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-slate-900">
                        {member.firstName} {member.lastName}
                      </div>
                      <div className="text-sm text-slate-600 truncate">
                        {member.email} • {member.phone}
                      </div>
                      <div className="text-xs text-slate-500">
                        {member.membershipType} • Credit: $
                        {member.creditBalance}
                      </div>
                    </div>
                    <ArrowRightIcon className="w-4 h-4 text-slate-400" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-between items-center pt-4 border-t border-slate-200">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={handleSkipAndProceed}
              className="text-slate-600"
            >
              Skip & Continue
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
