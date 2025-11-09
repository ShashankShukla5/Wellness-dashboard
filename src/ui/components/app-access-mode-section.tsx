import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ShieldCheckIcon,
  UsersIcon,
  LockIcon,
  GlobeIcon,
  CheckCircleIcon,
  XCircleIcon,
  InfoIcon,
  SettingsIcon,
  AlertTriangleIcon,
} from "lucide-react";
import {
  accessModes,
  commonRequirements,
  getAccessMode,
  type AppAccessMode,
} from "@/ui/data/app-access-mode-data";

interface AppAccessModeSectionProps {
  selectedMode: AppAccessMode["id"];
  onModeChange: (mode: AppAccessMode["id"]) => void;
  className?: string;
}

export default function AppAccessModeSection({
  selectedMode,
  onModeChange,
  className = "",
}: AppAccessModeSectionProps) {
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false);
  const currentMode = getAccessMode(selectedMode);

  const getModeIcon = (modeId: AppAccessMode["id"]) => {
    return modeId === "member-only" ? (
      <LockIcon className="w-5 h-5" />
    ) : (
      <GlobeIcon className="w-5 h-5" />
    );
  };

  const getModeColor = (modeId: AppAccessMode["id"]) => {
    return modeId === "member-only"
      ? "border-amber-200 bg-amber-50"
      : "border-blue-200 bg-blue-50";
  };

  const getFeatureIcon = (enabled: boolean) => {
    return enabled ? (
      <CheckCircleIcon className="w-4 h-4 text-green-600" />
    ) : (
      <XCircleIcon className="w-4 h-4 text-red-600" />
    );
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Mode Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <ShieldCheckIcon className="w-5 h-5 mr-2" />
            App Access Mode
          </CardTitle>
          <p className="text-sm text-slate-600">
            Choose how users can access your mobile app and what features are
            available to them.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {accessModes.map((mode) => (
              <div
                key={mode.id}
                className={`relative p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                  selectedMode === mode.id
                    ? `${getModeColor(mode.id)} border-current`
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
                onClick={() => onModeChange(mode.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`p-2 rounded-lg ${
                        mode.id === "member-only"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {getModeIcon(mode.id)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {mode.name}
                      </h3>
                      {selectedMode === mode.id && (
                        <Badge className="bg-green-100 text-green-700 mt-1">
                          Active
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-600 mb-4">
                  {mode.description}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span>Guest Browsing</span>
                    {getFeatureIcon(mode.features.guestBrowsing)}
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span>Guest Booking</span>
                    {getFeatureIcon(mode.features.guestBooking)}
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span>Self Sign-up</span>
                    {getFeatureIcon(mode.features.selfSignup)}
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span>Public Catalog</span>
                    {getFeatureIcon(mode.features.publicCatalog)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Current Mode Details */}
          {currentMode && (
            <div className="bg-slate-50 rounded-lg p-4">
              <h4 className="font-medium text-slate-900 mb-3 flex items-center">
                <InfoIcon className="w-4 h-4 mr-2" />
                {currentMode.name} Configuration
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="text-sm font-medium text-slate-700 mb-2">
                    User Experience
                  </h5>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span>Initial Screen:</span>
                      <Badge variant="outline" className="text-xs">
                        {currentMode.onboarding.initialScreen}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Deep Link Behavior:</span>
                      <Badge variant="outline" className="text-xs">
                        {currentMode.userExperience.deepLinkBehavior}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Checkout Requirement:</span>
                      <Badge variant="outline" className="text-xs">
                        {currentMode.userExperience.checkoutRequirement}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="text-sm font-medium text-slate-700 mb-2">
                    Security
                  </h5>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span>Server-side Auth:</span>
                      {getFeatureIcon(currentMode.security.serverSideAuth)}
                    </div>
                    <div className="flex justify-between">
                      <span>Protected Endpoints:</span>
                      <Badge variant="outline" className="text-xs">
                        {currentMode.security.protectedEndpoints.length}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Public Endpoints:</span>
                      <Badge variant="outline" className="text-xs">
                        {currentMode.security.publicEndpoints.length}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Advanced Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <SettingsIcon className="w-5 h-5 mr-2" />
              Advanced Settings
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAdvancedSettings(!showAdvancedSettings)}
            >
              {showAdvancedSettings ? "Hide" : "Show"} Advanced
            </Button>
          </div>
        </CardHeader>

        {showAdvancedSettings && (
          <CardContent>
            <div className="space-y-6">
              {/* Blocked Action Message */}
              <div>
                <Label className="text-sm font-medium">
                  Blocked Action Message
                </Label>
                <p className="text-xs text-slate-600 mb-2">
                  Message shown when users try to access restricted features
                </p>
                <Textarea
                  value={currentMode?.userExperience.blockedActionMessage || ""}
                  placeholder="Enter custom message for blocked actions"
                  className="mt-1"
                  rows={2}
                />
              </div>

              {/* Account Creation Prompts */}
              {selectedMode === "free-to-access" && (
                <div>
                  <Label className="text-sm font-medium">
                    Account Creation Prompts
                  </Label>
                  <p className="text-xs text-slate-600 mb-2">
                    When to prompt users to create an account
                  </p>
                  <div className="space-y-2">
                    {currentMode?.onboarding.accountCreationPrompts.map(
                      (prompt, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <Switch defaultChecked />

                          <span className="text-sm">{prompt}</span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Security Endpoints */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">
                    Protected Endpoints
                  </Label>
                  <p className="text-xs text-slate-600 mb-2">
                    API endpoints that require authentication
                  </p>
                  <div className="bg-slate-100 rounded p-3 max-h-32 overflow-y-auto">
                    {currentMode?.security.protectedEndpoints.map(
                      (endpoint, index) => (
                        <div
                          key={index}
                          className="text-xs font-mono text-slate-700 py-1"
                        >
                          {endpoint}
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium">
                    Public Endpoints
                  </Label>
                  <p className="text-xs text-slate-600 mb-2">
                    API endpoints accessible without authentication
                  </p>
                  <div className="bg-slate-100 rounded p-3 max-h-32 overflow-y-auto">
                    {currentMode?.security.publicEndpoints.map(
                      (endpoint, index) => (
                        <div
                          key={index}
                          className="text-xs font-mono text-slate-700 py-1"
                        >
                          {endpoint}
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Common Requirements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CheckCircleIcon className="w-5 h-5 mr-2" />
            Common Requirements
          </CardTitle>
          <p className="text-sm text-slate-600">
            These features work identically in both access modes
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 rounded-lg p-4">
              <h4 className="font-medium text-green-900 mb-2">
                Unified Checkout
              </h4>
              <div className="space-y-1 text-xs text-green-700">
                <div>• One tender per transaction</div>
                <div>• Same payment methods</div>
                <div>• Tips, discounts, credits</div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">
                Calendar Service
              </h4>
              <div className="space-y-1 text-xs text-blue-700">
                <div>• Same availability system</div>
                <div>• Respects buffers</div>
                <div>• Class capacity limits</div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-4">
              <h4 className="font-medium text-purple-900 mb-2">Deep Links</h4>
              <div className="space-y-1 text-xs text-purple-700">
                <div>• Consistent behavior</div>
                <div>• Push notifications</div>
                <div>• Share link support</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Implementation Warning */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertTriangleIcon className="w-5 h-5 text-amber-600 mt-0.5" />

          <div>
            <h4 className="font-medium text-amber-900">
              Implementation Requirements
            </h4>
            <p className="text-sm text-amber-700 mt-1">
              Switching App Access Mode requires server-side configuration
              changes. Ensure your API endpoints match the selected mode's
              security requirements before publishing the update.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
