import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  SmartphoneIcon,
  LockIcon,
  GlobeIcon,
  UserIcon,
  CalendarIcon,
  CreditCardIcon,
  EyeIcon,
  UserPlusIcon,
  ShoppingCartIcon,
} from "lucide-react";
import {
  getAccessMode,
  type AppAccessMode,
} from "@/ui/data/app-access-mode-data";

interface AppAccessModePreviewProps {
  selectedMode: AppAccessMode["id"];
  primaryColor: string;
  secondaryColor: string;
  logoUrl: string;
  className?: string;
}

export default function AppAccessModePreview({
  selectedMode,
  primaryColor,
  secondaryColor,
  logoUrl,
  className = "",
}: AppAccessModePreviewProps) {
  const currentMode = getAccessMode(selectedMode);

  if (!currentMode) return null;

  const renderMemberOnlyPreview = () => (
    <div className="bg-slate-900 rounded-3xl p-2 shadow-2xl">
      <div className="bg-white rounded-2xl overflow-hidden h-96 relative">
        {/* Phone Status Bar */}
        <div className="bg-slate-900 h-6 flex items-center justify-center">
          <div className="w-16 h-1 bg-slate-600 rounded-full"></div>
        </div>

        {/* Sign In Screen */}
        <div className="p-6 h-full flex flex-col justify-center">
          <div className="text-center mb-8">
            <img
              src={logoUrl}
              alt="App Logo"
              className="w-16 h-16 rounded-2xl object-cover mx-auto mb-4"
            />

            <h2 className="text-lg font-bold text-slate-900 mb-2">
              Welcome Back
            </h2>
            <p className="text-sm text-slate-600">
              Sign in to access your wellness center
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="h-10 bg-slate-100 rounded-lg flex items-center px-3">
                <span className="text-sm text-slate-500">Email or phone</span>
              </div>
              <div className="h-10 bg-slate-100 rounded-lg flex items-center px-3">
                <span className="text-sm text-slate-500">Password</span>
              </div>
            </div>

            <div
              className="h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: primaryColor }}
            >
              <span className="text-white font-medium text-sm">Sign In</span>
            </div>

            <div className="text-center">
              <span className="text-xs text-slate-500">Forgot password?</span>
            </div>
          </div>

          <div className="mt-8 text-center">
            <div className="flex items-center justify-center space-x-2 text-xs text-slate-400">
              <LockIcon className="w-4 h-4" />

              <span>Members only access</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderFreeAccessPreview = () => (
    <div className="bg-slate-900 rounded-3xl p-2 shadow-2xl">
      <div className="bg-white rounded-2xl overflow-hidden h-96 relative">
        {/* Phone Status Bar */}
        <div className="bg-slate-900 h-6 flex items-center justify-center">
          <div className="w-16 h-1 bg-slate-600 rounded-full"></div>
        </div>

        {/* App Header */}
        <div
          className="px-4 py-3 flex items-center justify-between"
          style={{ backgroundColor: primaryColor }}
        >
          <img
            src={logoUrl}
            alt="App Logo"
            className="w-8 h-8 rounded-lg object-cover"
          />

          <h1 className="text-white font-semibold">Wellness</h1>
          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              variant="ghost"
              className="text-white text-xs p-1"
            >
              Sign In
            </Button>
          </div>
        </div>

        {/* Public Catalog Content */}
        <div className="p-4 space-y-3">
          <div className="text-center mb-3">
            <h2 className="font-semibold text-slate-900 text-sm">
              Browse Services
            </h2>
            <p className="text-xs text-slate-600">
              Book as guest or sign in for member benefits
            </p>
          </div>

          <div className="space-y-2">
            <div className="bg-slate-50 p-3 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-medium">Massage Therapy</div>
                  <div className="text-xs text-slate-600">60 min • $120</div>
                </div>
                <div
                  className="px-2 py-1 rounded text-xs text-white"
                  style={{ backgroundColor: secondaryColor }}
                >
                  Book
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-medium">Yoga Class</div>
                  <div className="text-xs text-slate-600">45 min • $25</div>
                </div>
                <div
                  className="px-2 py-1 rounded text-xs text-white"
                  style={{ backgroundColor: secondaryColor }}
                >
                  Book
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 mt-3">
            <div className="flex items-center space-x-2">
              <UserPlusIcon className="w-4 h-4 text-blue-600" />

              <span className="text-xs text-blue-700">
                Create account to save preferences
              </span>
            </div>
          </div>
        </div>

        {/* App Navigation Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-2">
          <div className="flex justify-around">
            <div className="text-center">
              <div className="w-6 h-6 mx-auto mb-1 bg-slate-200 rounded flex items-center justify-center">
                <GlobeIcon className="w-3 h-3 text-slate-600" />
              </div>
              <div className="text-xs text-slate-600">Browse</div>
            </div>
            <div className="text-center">
              <div className="w-6 h-6 mx-auto mb-1 bg-slate-200 rounded flex items-center justify-center">
                <CalendarIcon className="w-3 h-3 text-slate-600" />
              </div>
              <div className="text-xs text-slate-600">Schedule</div>
            </div>
            <div className="text-center">
              <div className="w-6 h-6 mx-auto mb-1 bg-slate-200 rounded flex items-center justify-center">
                <ShoppingCartIcon className="w-3 h-3 text-slate-600" />
              </div>
              <div className="text-xs text-slate-600">Cart</div>
            </div>
            <div className="text-center">
              <div className="w-6 h-6 mx-auto mb-1 bg-slate-200 rounded flex items-center justify-center">
                <UserIcon className="w-3 h-3 text-slate-600" />
              </div>
              <div className="text-xs text-slate-600">Account</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const getComparisonFeatures = () => {
    const memberOnlyFeatures = [
      {
        label: "Initial Screen",
        memberOnly: "Sign In Required",
        freeAccess: "Public Catalog",
      },
      {
        label: "Guest Browsing",
        memberOnly: "Not Allowed",
        freeAccess: "Full Access",
      },
      {
        label: "Guest Booking",
        memberOnly: "Not Allowed",
        freeAccess: "Allowed",
      },
      { label: "Self Sign-up", memberOnly: "Disabled", freeAccess: "Enabled" },
      {
        label: "Account Creation",
        memberOnly: "Admin Only",
        freeAccess: "Optional Prompts",
      },
      {
        label: "Deep Links",
        memberOnly: "Redirect to Sign In",
        freeAccess: "Direct Access",
      },
    ];

    return memberOnlyFeatures;
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Mode Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <SmartphoneIcon className="w-5 h-5 mr-2" />
            {currentMode.name} Preview
          </CardTitle>
          <p className="text-sm text-slate-600">
            How your app will look and behave in {currentMode.name} mode
          </p>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center">
            <div className="w-64">
              {selectedMode === "member-only"
                ? renderMemberOnlyPreview()
                : renderFreeAccessPreview()}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Feature Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Mode Comparison</CardTitle>
          <p className="text-sm text-slate-600">
            Key differences between Member-Only and Free-to-Access modes
          </p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 font-medium text-slate-900">
                    Feature
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-slate-900">
                    <div className="flex items-center space-x-2">
                      <LockIcon className="w-4 h-4 text-amber-600" />

                      <span>Member-Only</span>
                    </div>
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-slate-900">
                    <div className="flex items-center space-x-2">
                      <GlobeIcon className="w-4 h-4 text-blue-600" />

                      <span>Free-to-Access</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {getComparisonFeatures().map((feature, index) => (
                  <tr key={index} className="border-b border-slate-100">
                    <td className="py-3 px-4 text-sm font-medium text-slate-700">
                      {feature.label}
                    </td>
                    <td className="py-3 px-4">
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          selectedMode === "member-only"
                            ? "bg-amber-50 text-amber-700 border-amber-200"
                            : "text-slate-600"
                        }`}
                      >
                        {feature.memberOnly}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          selectedMode === "free-to-access"
                            ? "bg-blue-50 text-blue-700 border-blue-200"
                            : "text-slate-600"
                        }`}
                      >
                        {feature.freeAccess}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* User Journey */}
      <Card>
        <CardHeader>
          <CardTitle>User Journey</CardTitle>
          <p className="text-sm text-slate-600">
            How users interact with your app in {currentMode.name} mode
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {selectedMode === "member-only" ? (
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-amber-50 rounded-lg">
                  <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                    <span className="text-amber-700 font-semibold text-sm">
                      1
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">
                      App Opens to Sign In
                    </div>
                    <div className="text-sm text-slate-600">
                      Users must authenticate before accessing any features
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                    <span className="text-slate-700 font-semibold text-sm">
                      2
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">
                      Member Dashboard
                    </div>
                    <div className="text-sm text-slate-600">
                      Access to all services, booking, and member features
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-700 font-semibold text-sm">
                      3
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">
                      Secure Checkout
                    </div>
                    <div className="text-sm text-slate-600">
                      All transactions linked to member account
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-700 font-semibold text-sm">
                      1
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">
                      Browse Public Catalog
                    </div>
                    <div className="text-sm text-slate-600">
                      Users can view services, classes, and schedules
                      immediately
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-700 font-semibold text-sm">
                      2
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">
                      Guest Booking
                    </div>
                    <div className="text-sm text-slate-600">
                      Book appointments with contact details, optional account
                      creation
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-700 font-semibold text-sm">
                      3
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">
                      Flexible Checkout
                    </div>
                    <div className="text-sm text-slate-600">
                      Pay as guest or create account for future convenience
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
