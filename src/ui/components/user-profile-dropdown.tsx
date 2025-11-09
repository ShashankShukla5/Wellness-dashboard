import { useState } from "react";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  UserIcon,
  DollarSignIcon,
  SettingsIcon,
  LogOutIcon,
  BellIcon,
  HelpCircleIcon,
  ShieldCheckIcon,
  CreditCardIcon,
} from "lucide-react";
import { currentUser, commissionUtils } from "@/ui/data/commission-data";

interface UserProfileDropdownProps {
  className?: string;
}

export default function UserProfileDropdown({
  className,
}: UserProfileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Get current month commission summary
  const currentPeriod = new Date().toISOString().slice(0, 7); // YYYY-MM
  const commissionSummary = commissionUtils.getStaffCommissionSummary(
    currentUser.id,
    currentPeriod
  );

  const handleLogout = () => {
    // Handle logout logic
    console.log("Logging out...");
    alert("Logout functionality would be implemented here");
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className={`relative h-10 w-10 rounded-full hover:bg-slate-100 transition-colors ${className}`}
        >
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex flex-shrink-0 items-center justify-center overflow-hidden border-2 border-white shadow-sm">
            {currentUser.avatar ? (
              <img
                src={currentUser.avatar}
                alt={`${currentUser.firstName} ${currentUser.lastName}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <UserIcon className="w-4 h-4 text-indigo-600" />
            )}
          </div>

          {/* Commission notification indicator */}
          {commissionSummary.totalCommissions > 0 && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse" />
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-80 p-0" align="end" sideOffset={8}>
        {/* User Info Header */}
        <div className="px-4 py-3 bg-gradient-to-r from-indigo-50 to-blue-50 border-b border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center overflow-hidden border-2 border-indigo-200">
              {currentUser.avatar ? (
                <img
                  src={currentUser.avatar}
                  alt={`${currentUser.firstName} ${currentUser.lastName}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <UserIcon className="w-6 h-6 text-indigo-600" />
              )}
            </div>
            <div className="flex-1">
              <div className="font-semibold text-slate-900">
                {currentUser.firstName} {currentUser.lastName}
              </div>
              <div className="text-sm text-slate-600">{currentUser.email}</div>
              <div className="flex items-center space-x-2 mt-1">
                <Badge variant="secondary" className="text-xs capitalize">
                  {currentUser.role.replace("_", " ")}
                </Badge>
                <Badge variant="outline" className="text-xs capitalize">
                  {currentUser.department}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Commission Summary (if eligible) */}
        {currentUser.commissionEligible && (
          <div className="px-4 py-3 bg-green-50/50 border-b border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <DollarSignIcon className="w-4 h-4 text-green-600" />

                <span className="text-sm font-medium text-slate-900">
                  {commissionUtils.formatPeriod(currentPeriod)} Commissions
                </span>
              </div>
              {commissionSummary.totalCommissions > 0 && (
                <Badge className="bg-green-600 text-white text-xs">
                  {commissionSummary.transactionCount} transactions
                </Badge>
              )}
            </div>
            <div className="flex items-center justify-between">
              <div className="text-lg font-bold text-green-700">
                {commissionUtils.formatCurrency(
                  commissionSummary.totalCommissions
                )}
              </div>
              <Link
                to="/my-commissions"
                className="text-xs text-green-600 hover:text-green-700 font-medium hover:underline"
                onClick={() => setIsOpen(false)}
              >
                View Details →
              </Link>
            </div>
            {commissionSummary.totalCommissions > 0 && (
              <div className="grid grid-cols-2 gap-2 mt-2 text-xs text-slate-600">
                <div>
                  Services:{" "}
                  {commissionUtils.formatCurrency(
                    commissionSummary.serviceCommissions
                  )}
                </div>
                <div>
                  Upsells:{" "}
                  {commissionUtils.formatCurrency(
                    commissionSummary.upsellCommissions
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Menu Items */}
        <div className="py-2">
          <DropdownMenuLabel className="px-4 py-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
            Account
          </DropdownMenuLabel>

          <DropdownMenuItem asChild>
            <Link
              to="/profile"
              className="flex items-center space-x-3 px-4 py-2 text-sm hover:bg-slate-50 cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              <UserIcon className="w-4 h-4 text-slate-500" />

              <span>My Profile</span>
            </Link>
          </DropdownMenuItem>

          {currentUser.commissionEligible && (
            <DropdownMenuItem asChild>
              <Link
                to="/my-commissions"
                className="flex items-center justify-between px-4 py-2 text-sm hover:bg-slate-50 cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                <div className="flex items-center space-x-3">
                  <DollarSignIcon className="w-4 h-4 text-slate-500" />

                  <span>My Commissions</span>
                </div>
                {commissionSummary.totalCommissions > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    {commissionUtils.formatCurrency(
                      commissionSummary.totalCommissions
                    )}
                  </Badge>
                )}
              </Link>
            </DropdownMenuItem>
          )}

          <DropdownMenuItem asChild>
            <Link
              to="/settings"
              className="flex items-center space-x-3 px-4 py-2 text-sm hover:bg-slate-50 cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              <SettingsIcon className="w-4 h-4 text-slate-500" />

              <span>Settings</span>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem asChild>
            <Link
              to="/notifications"
              className="flex items-center space-x-3 px-4 py-2 text-sm hover:bg-slate-50 cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              <BellIcon className="w-4 h-4 text-slate-500" />

              <span>Notifications</span>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          {/* Manager-only items */}
          {(currentUser.role === "manager" || currentUser.role === "admin") && (
            <>
              <DropdownMenuLabel className="px-4 py-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
                Management
              </DropdownMenuLabel>

              <DropdownMenuItem asChild>
                <Link
                  to="/commission-report"
                  className="flex items-center space-x-3 px-4 py-2 text-sm hover:bg-slate-50 cursor-pointer"
                  onClick={() => setIsOpen(false)}
                >
                  <CreditCardIcon className="w-4 h-4 text-slate-500" />

                  <span>Commission Reports</span>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild>
                <Link
                  to="/admin"
                  className="flex items-center space-x-3 px-4 py-2 text-sm hover:bg-slate-50 cursor-pointer"
                  onClick={() => setIsOpen(false)}
                >
                  <ShieldCheckIcon className="w-4 h-4 text-slate-500" />

                  <span>Admin Panel</span>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator />
            </>
          )}

          <DropdownMenuLabel className="px-4 py-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
            Support
          </DropdownMenuLabel>

          <DropdownMenuItem asChild>
            <Link
              to="/help"
              className="flex items-center space-x-3 px-4 py-2 text-sm hover:bg-slate-50 cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              <HelpCircleIcon className="w-4 h-4 text-slate-500" />

              <span>Help & Support</span>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-2 text-sm hover:bg-red-50 text-red-600 cursor-pointer"
          >
            <LogOutIcon className="w-4 h-4" />

            <span>Sign Out</span>
          </DropdownMenuItem>
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-200">
          <div className="text-xs text-slate-500 text-center">
            Member since{" "}
            {new Date(currentUser.hireDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
            })}
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
