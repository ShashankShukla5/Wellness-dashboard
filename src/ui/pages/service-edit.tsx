import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeftIcon,
  SaveIcon,
  EyeIcon,
  CopyIcon,
  MoreHorizontalIcon,
  ImageIcon,
  PlusIcon,
  XIcon,
  ClockIcon,
  DollarSignIcon,
  UsersIcon,
  CalendarIcon,
  TagIcon,
  SettingsIcon,
} from "lucide-react";
import { services } from "@/ui/data/services-data";
import ServiceEditHeader from "@/ui/components/service-edit-header";
import ServiceEditMedia from "@/ui/components/service-edit-media";
import ServiceEditVariants from "@/ui/components/service-edit-variants";
import ServiceEditScheduling from "@/ui/components/service-edit-scheduling";
import ServiceEditPricing from "@/ui/components/service-edit-pricing";
import ServiceEditSidebar from "@/ui/components/service-edit-sidebar";

export default function ServiceEdit() {
  const { serviceId } = useParams();

  // Find the service or create new one
  const existingService = services.find((s) => s.id === serviceId);
  const isNewService = !existingService;

  const [service, setService] = useState(
    existingService || {
      id: `srv_${Date.now()}`,
      title: "",
      category: "spa",
      description: "",
      tags: [],
      price: 0,
      duration: 60,
      practitioner: "",
      status: "draft",
      capacity: 1,
      roomRequired: "",
      equipment: [],
      variants: [],
      isPopular: false,
      isFavorite: false,
      needsAttention: false,
      rating: 0,
      reviewCount: 0,
      bookingStats: { thisWeek: 0, lastWeek: 0, change: 0 },
      utilization: 0,
      revenue: { thisMonth: 0, lastMonth: 0, change: 0 },
    }
  );

  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Auto-save functionality
  useEffect(() => {
    if (isDirty && !isSaving) {
      const timer = setTimeout(() => {
        handleSave(true); // Auto-save
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [service, isDirty]);

  const handleSave = async (isAutoSave = false) => {
    setIsSaving(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    setIsSaving(false);
    setIsDirty(false);
    setLastSaved(new Date());

    if (!isAutoSave) {
      // Show success toast or notification
      console.log("Service saved successfully");
    }
  };

  const handleFieldChange = (field: string, value: any) => {
    setService((prev) => ({ ...prev, [field]: value }));
    setIsDirty(true);
  };

  const handleBack = () => {
    if (isDirty) {
      // Show confirmation dialog
      return window.confirm(
        "You have unsaved changes. Are you sure you want to leave?"
      );
    }
    return true;
  };

  const handleDuplicate = () => {
    const duplicatedService = {
      ...service,
      id: `srv_${Date.now()}`,
      title: `${service.title} (Copy)`,
      status: "draft",
    };

    console.log("Duplicated service:", duplicatedService);
  };

  const handlePreview = () => {
    // Open preview modal or new tab
    console.log("Preview service:", service);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sticky Header */}
      <ServiceEditHeader
        service={service}
        isDirty={isDirty}
        isSaving={isSaving}
        lastSaved={lastSaved}
        onBack={handleBack}
        onSave={() => handleSave(false)}
        onPreview={handlePreview}
        onDuplicate={handleDuplicate}
      />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title & Description */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  Service Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Service Name *
                  </label>
                  <Input
                    value={service.title}
                    onChange={(e) => handleFieldChange("title", e.target.value)}
                    placeholder="e.g., Deep Tissue Massage"
                    className="text-lg font-medium"
                  />

                  <p className="text-xs text-slate-500 mt-1">
                    {service.title.length}/80 characters
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Description
                  </label>
                  <Textarea
                    value={service.description}
                    onChange={(e) =>
                      handleFieldChange("description", e.target.value)
                    }
                    placeholder="Describe your service, what to expect, benefits..."
                    rows={4}
                    className="resize-none"
                  />

                  <p className="text-xs text-slate-500 mt-1">
                    {service.description.length}/500 characters
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Media Gallery */}
            <ServiceEditMedia
              service={service}
              onUpdate={(media) => handleFieldChange("media", media)}
            />

            {/* Options & Variants */}
            <ServiceEditVariants
              service={service}
              onUpdate={(variants) => handleFieldChange("variants", variants)}
            />

            {/* Scheduling & Availability */}
            <ServiceEditScheduling
              service={service}
              onUpdate={(scheduling) =>
                handleFieldChange("scheduling", scheduling)
              }
            />

            {/* Pricing */}
            <ServiceEditPricing
              service={service}
              onUpdate={(pricing) => handleFieldChange("pricing", pricing)}
            />

            {/* Add-ons */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center">
                  <PlusIcon className="w-5 h-5 mr-2" />
                  Add-ons & Extras
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-slate-500">
                  <PlusIcon className="w-8 h-8 mx-auto mb-2 opacity-50" />

                  <p className="text-sm">No add-ons configured</p>
                  <Button variant="outline" size="sm" className="mt-3">
                    Add First Add-on
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Policies & Rules */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center">
                  <SettingsIcon className="w-5 h-5 mr-2" />
                  Policies & Rules
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Cancellation Window (hours)
                    </label>
                    <Input type="number" defaultValue="24" className="w-full" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      No-show Fee ($)
                    </label>
                    <Input type="number" defaultValue="25" className="w-full" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Special Instructions
                  </label>
                  <Textarea
                    placeholder="Age restrictions, health waivers, prerequisites..."
                    rows={3}
                    className="resize-none"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <ServiceEditSidebar
              service={service}
              onUpdate={handleFieldChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
