import {
  CheckIcon,
  ShoppingCartIcon,
  SearchIcon,
  XIcon,
  PlusIcon,
  CreditCardIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { upsellItems } from "@/ui/data/upsell-items-data";
import { getAvailableDates } from "@/ui/data/booking-utils";
import GroupClassPaymentNotice from "@/ui/components/group-class-payment-notice";
import { getPaymentButtonText } from "@/ui/data/group-class-payment-utils";

interface BookingConfirmationStepProps {
  selectedService: any;
  selectedDate: string;
  selectedTime: string;
  selectedSession: any;
  selectedUpsells: string[];
  toggleUpsell: (upsellId: string) => void;
  upsellSearchQuery: string;
  setUpsellSearchQuery: (query: string) => void;
  showAllUpsells: boolean;
  setShowAllUpsells: (show: boolean) => void;
  notes: string;
  setNotes: (notes: string) => void;
  totalAmount: number;
  isSubmitting: boolean;
  handleSubmit: () => void;
  handleBack: () => void;
  skipToCheckout?: boolean;
}

export default function BookingConfirmationStep({
  selectedService,
  selectedDate,
  selectedTime,
  selectedSession,
  selectedUpsells,
  toggleUpsell,
  upsellSearchQuery,
  setUpsellSearchQuery,
  showAllUpsells,
  setShowAllUpsells,
  notes,
  setNotes,
  totalAmount,
  isSubmitting,
  handleSubmit,
  handleBack,
  skipToCheckout = false,
}: BookingConfirmationStepProps) {
  const getRelevantUpsells = () => {
    if (!selectedService) return [];
    return upsellItems.filter(
      (item) =>
        item.category === selectedService.category || item.category === "retail"
    );
  };

  const getFilteredUpsells = () => {
    let items = showAllUpsells ? upsellItems : getRelevantUpsells();

    if (upsellSearchQuery.trim() === "") {
      return items;
    }

    const query = upsellSearchQuery.toLowerCase();
    return items.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  };

  return (
    <div className="space-y-6">
      {/* Booking Summary */}
      <Card
        className={
          skipToCheckout
            ? "bg-indigo-50 border-indigo-200"
            : "bg-green-50 border-green-200"
        }
      >
        <CardContent className="p-4">
          <div className="flex items-center space-x-2 mb-3">
            {skipToCheckout ? (
              <ShoppingCartIcon className="w-5 h-5 text-indigo-600" />
            ) : (
              <CheckIcon className="w-5 h-5 text-green-600" />
            )}
            <span
              className={
                skipToCheckout
                  ? "font-medium text-indigo-900"
                  : "font-medium text-green-900"
              }
            >
              {skipToCheckout ? "Express Checkout" : "Booking Summary"}
            </span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Service:</span>
              <span className="font-medium text-slate-900">
                {selectedService.title}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">
                {selectedService.kind === "group_class"
                  ? "Instructor:"
                  : "Practitioner:"}
              </span>
              <span className="font-medium text-slate-900">
                {selectedSession
                  ? selectedSession.instructor_ids &&
                    selectedSession.instructor_ids.length > 0
                    ? "Instructor"
                    : selectedService.practitioner
                  : selectedService.practitioner}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Date & Time:</span>
              <span className="font-medium text-slate-900">
                {
                  getAvailableDates().find((d) => d.value === selectedDate)
                    ?.fullLabel
                }{" "}
                at {selectedTime}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Duration:</span>
              <span className="font-medium text-slate-900">
                {selectedService.duration} minutes
              </span>
            </div>
            {selectedSession && (
              <div className="flex justify-between">
                <span className="text-slate-600">Class Capacity:</span>
                <span className="font-medium text-slate-900">
                  {selectedSession.booked_count + 1}/{selectedSession.capacity}{" "}
                  enrolled
                </span>
              </div>
            )}
            <div
              className={`flex justify-between border-t pt-2 ${
                skipToCheckout ? "border-indigo-200" : "border-green-200"
              }`}
            >
              <span className="text-slate-600">Service Price:</span>
              <span className="font-bold text-slate-900">
                ${selectedService.discountPrice || selectedService.price}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Upsell Opportunities with Search */}
      <Card className={skipToCheckout ? "ring-1 ring-indigo-200" : ""}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <ShoppingCartIcon className="w-5 h-5 text-indigo-600" />

              <span className="font-medium text-slate-900">
                Enhance Your Experience
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAllUpsells(!showAllUpsells)}
              className="text-xs"
            >
              {showAllUpsells ? "Show Recommended" : "Browse All Add-ons"}
            </Button>
          </div>

          {/* Search Bar for Add-ons */}
          <div className="mb-4">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

              <Input
                placeholder="Search add-ons (aromatherapy, protein, towels...)"
                value={upsellSearchQuery}
                onChange={(e) => setUpsellSearchQuery(e.target.value)}
                className="pl-10 text-sm"
              />
            </div>
            {upsellSearchQuery && (
              <div className="flex items-center justify-between mt-2">
                <p className="text-xs text-slate-600">
                  {getFilteredUpsells().length} add-on
                  {getFilteredUpsells().length !== 1 ? "s" : ""} found
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setUpsellSearchQuery("")}
                  className="text-xs h-6 px-2"
                >
                  <XIcon className="w-3 h-3 mr-1" />
                  Clear
                </Button>
              </div>
            )}
          </div>

          {/* Add-ons Grid */}
          <div className="max-h-64 overflow-y-auto">
            {getFilteredUpsells().length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {getFilteredUpsells().map((upsell) => (
                  <Card
                    key={upsell.id}
                    className={`cursor-pointer transition-all ${
                      selectedUpsells.includes(upsell.id)
                        ? "ring-2 ring-indigo-500 bg-indigo-50"
                        : "hover:shadow-md hover:border-indigo-200"
                    }`}
                    onClick={() => toggleUpsell(upsell.id)}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <div className="font-medium text-sm text-slate-900">
                              {upsell.name}
                            </div>
                            {!getRelevantUpsells().some(
                              (item) => item.id === upsell.id
                            ) && (
                              <Badge
                                variant="secondary"
                                className="text-xs px-1.5 py-0.5"
                              >
                                {upsell.category}
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 mb-1">
                            {upsell.description}
                          </p>
                          {/* Tags for better searchability */}
                          <div className="flex flex-wrap gap-1">
                            {upsell.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded"
                              >
                                {tag}
                              </span>
                            ))}
                            {upsell.tags.length > 2 && (
                              <span className="text-xs text-slate-400">
                                +{upsell.tags.length - 2} more
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 ml-3">
                          <span className="font-medium text-slate-900">
                            +${upsell.price}
                          </span>
                          {selectedUpsells.includes(upsell.id) ? (
                            <CheckIcon className="w-4 h-4 text-indigo-600" />
                          ) : (
                            <PlusIcon className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <SearchIcon className="w-8 h-8 text-slate-300 mx-auto mb-2" />

                <p className="text-sm text-slate-600 mb-1">No add-ons found</p>
                <p className="text-xs text-slate-500">
                  Try different keywords or browse all add-ons
                </p>
              </div>
            )}
          </div>

          {/* Quick suggestion chips */}
          {!upsellSearchQuery && !showAllUpsells && (
            <div className="mt-4 pt-3 border-t border-slate-200">
              <p className="text-xs text-slate-600 mb-2">Quick search:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "aromatherapy",
                  "towel",
                  "protein",
                  "massage",
                  "recovery",
                ].map((suggestion) => (
                  <Button
                    key={suggestion}
                    variant="outline"
                    size="sm"
                    onClick={() => setUpsellSearchQuery(suggestion)}
                    className="text-xs h-6 px-2 capitalize"
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Total Price */}
      <Card className="bg-slate-50 border-slate-200">
        <CardContent className="p-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Service Price:</span>
              <span className="text-slate-900">
                ${selectedService.discountPrice || selectedService.price}
              </span>
            </div>
            {selectedUpsells.length > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Add-ons:</span>
                <span className="text-slate-900">
                  +$
                  {upsellItems
                    .filter((item) => selectedUpsells.includes(item.id))
                    .reduce((sum, item) => sum + item.price, 0)}
                </span>
              </div>
            )}
            <div className="flex justify-between border-t border-slate-200 pt-2 font-bold">
              <span className="text-slate-900">Total:</span>
              <span className="text-slate-900">${totalAmount}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Notice */}
      {totalAmount > 0 && (
        <Card className="border-2 border-indigo-200 bg-indigo-50/30">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 mb-3">
              <CreditCardIcon className="w-5 h-5 text-indigo-600" />

              <span className="font-medium text-indigo-900">
                {selectedService.kind === "group_class"
                  ? "Upfront Payment Required"
                  : "Payment Required"}
              </span>
            </div>
            <p className="text-sm text-indigo-700 mb-3">
              Total amount: ${totalAmount.toFixed(2)}
            </p>
            <p className="text-xs text-indigo-600">
              {selectedService.kind === "group_class"
                ? "Group classes require full payment at booking to secure your spot."
                : "Payment will be processed securely in the next step."}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Group Class Payment Notice - Always show for group classes */}
      <GroupClassPaymentNotice
        isGroupClass={selectedService.kind === "group_class"}
        totalAmount={totalAmount}
      />

      {/* Notes */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-slate-700">
          Special Requests (Optional)
        </Label>
        <Textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any special requests or notes for this booking..."
          className="min-h-[80px]"
        />
      </div>

      {/* Confirm Button */}
      <div className="flex justify-end space-x-3">
        {!skipToCheckout && (
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={isSubmitting}
          >
            Back to Availability
          </Button>
        )}
        <Button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={`bg-gradient-to-r ${
            skipToCheckout
              ? "from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
              : selectedService.kind === "group_class"
                ? "from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800"
                : "from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800"
          }`}
        >
          {isSubmitting
            ? "Processing..."
            : skipToCheckout
              ? "Complete Purchase"
              : getPaymentButtonText(
                  selectedService.id,
                  totalAmount,
                  isSubmitting
                )}
        </Button>
      </div>
    </div>
  );
}
