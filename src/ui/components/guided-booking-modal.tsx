import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  CalendarIcon,
  UserIcon,
  PlusIcon,
  CheckIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
} from "lucide-react";
import EnhancedCheckoutModal from "@/ui/components/enhanced-checkout-modal";
import BookingAvailabilityStep from "@/ui/components/booking-availability-step";
import MemberSelectionStep from "@/ui/components/member-selection-step";
import ServiceSearchStep from "@/ui/components/service-search-step";
import BookingConfirmationStep from "@/ui/components/booking-confirmation-step";
import { services } from "@/ui/data/services-data";
import { members } from "@/ui/data/member-data";
import { commissionUtils, currentUser } from "@/ui/data/commission-data";
import {
  generateAvailability,
  getStaffIdByName,
} from "@/ui/data/booking-utils";
import { upsellItems } from "@/ui/data/upsell-items-data";
import { validateBookingPayment } from "@/ui/data/group-class-payment-utils";

interface GuidedBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  member?: {
    id: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  };
  onBookingCreate: (booking: any) => void;
  // Optional props for pre-filled booking
  preSelectedService?: (typeof services)[0];
  preSelectedDate?: string;
  preSelectedTime?: string;
  skipToCheckout?: boolean;
}

type BookingStep = "member" | "search" | "availability" | "confirm";
type CustomerType = "existing" | "walkin";
type ViewMode = "list" | "calendar";

export default function GuidedBookingModal({
  isOpen,
  onClose,
  member,
  onBookingCreate,
  preSelectedService,
  preSelectedDate,
  preSelectedTime,
  skipToCheckout = false,
}: GuidedBookingModalProps) {
  const [currentStep, setCurrentStep] = useState<BookingStep>(
    member
      ? skipToCheckout &&
        preSelectedService &&
        preSelectedDate &&
        preSelectedTime
        ? "confirm"
        : "search"
      : "member"
  );

  // Check if this is a walk-in booking (member ID is "walk-in")
  const isWalkInMode = member?.id === "walk-in";
  const [customerType, setCustomerType] = useState<CustomerType>("existing");
  const [selectedMember, setSelectedMember] = useState(member || null);
  const [walkInDetails, setWalkInDetails] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
  });
  const [memberSearchQuery, setMemberSearchQuery] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedService, setSelectedService] = useState<
    (typeof services)[0] | null
  >(preSelectedService || null);
  const [selectedPractitioner, setSelectedPractitioner] = useState("any");
  const [selectedDate, setSelectedDate] = useState(
    preSelectedDate ||
      (isWalkInMode ? new Date().toISOString().split("T")[0] : "")
  );
  const [selectedTime, setSelectedTime] = useState(preSelectedTime || "");
  const [selectedSession, setSelectedSession] = useState<any | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [availability, setAvailability] = useState<any[]>([]);
  const [selectedUpsells, setSelectedUpsells] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);
  const [upsellSearchQuery, setUpsellSearchQuery] = useState("");
  const [showAllUpsells, setShowAllUpsells] = useState(false);

  // Checkout state
  const [showCheckout, setShowCheckout] = useState(false);

  // Generate availability when service, date, or practitioner preference changes
  useEffect(() => {
    if (selectedService && selectedDate) {
      const slots = generateAvailability(
        selectedService.id,
        selectedDate,
        selectedPractitioner
      );
      setAvailability(slots);
    }
  }, [selectedService, selectedDate, selectedPractitioner]);

  // Auto-prefill walk-in details when in walk-in mode
  useEffect(() => {
    if (isWalkInMode && member) {
      setWalkInDetails({
        firstName: member.firstName === "Walk-In" ? "" : member.firstName,
        lastName: member.lastName === "Guest" ? "" : member.lastName,
        phone: "",
        email: "",
      });
      setCustomerType("walkin");
    }
  }, [isWalkInMode, member]);

  const handleServiceSelect = (service: (typeof services)[0]) => {
    setSelectedService(service);
    setCurrentStep("availability");
    // Auto-select today's date
    const today = new Date().toISOString().split("T")[0];
    setSelectedDate(today);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setSelectedSession(null); // Clear session for individual appointments
    setCurrentStep("confirm");
  };

  const handleSlotSelect = (session: any) => {
    setSelectedSession(session);
    setSelectedTime(session.start); // Set time from session
    setCurrentStep("confirm");
  };

  const handleSubmit = async () => {
    if (!selectedService || !selectedDate || !selectedTime) return;

    const totalAmount =
      (selectedService.discountPrice || selectedService.price) +
      upsellItems
        .filter((item) => selectedUpsells.includes(item.id))
        .reduce((sum, item) => sum + item.price, 0);

    // Validate booking payment based on service type and payment policy
    const validation = validateBookingPayment(
      selectedService.id,
      totalAmount,
      false // We haven't selected payment method yet
    );

    // If payment is required or this is a group class, open checkout modal
    if (validation.requiresPayment || selectedService.kind === "group_class") {
      setShowCheckout(true);
      return;
    }

    // If no payment needed, proceed with booking creation
    setIsSubmitting(true);

    const selectedUpsellItems = upsellItems.filter((item) =>
      selectedUpsells.includes(item.id)
    );

    const currentMember = selectedMember || {
      id: `walkin_${Date.now()}`,
      firstName: walkInDetails.firstName,
      lastName: walkInDetails.lastName,
      phone: walkInDetails.phone,
      email: walkInDetails.email,
    };

    const booking = {
      id: `booking_${Date.now()}`,
      memberId: currentMember.id,
      memberName: `${currentMember.firstName} ${currentMember.lastName}`,
      memberPhone: currentMember.phone || "N/A",
      memberEmail: currentMember.email || "N/A",
      serviceId: selectedService.id,
      serviceName: selectedService.title,
      practitioner: selectedService.practitioner,
      date: selectedDate,
      time: selectedTime,
      duration: selectedService.duration,
      price: selectedService.discountPrice || selectedService.price,
      category: selectedService.category,
      upsells: selectedUpsellItems,
      totalPrice: totalAmount,
      notes,
      status: "confirmed",
      createdAt: new Date().toISOString(),
      customerType: selectedMember ? "existing" : "walkin",
      paymentMethod: "none",
      paymentStatus: totalAmount > 0 ? "pending" : "completed",
    };

    // Create commission transactions for upsells
    const commissionTransactions = [];

    // Commission for the booking staff (front desk) on upsells
    selectedUpsellItems.forEach((upsell) => {
      const upsellCommissions = commissionUtils.createCommissionTransaction({
        bookingId: booking.id,
        staffId: currentUser.id, // Front desk staff who created the booking
        customerId: currentMember.id,
        customerName: `${currentMember.firstName} ${currentMember.lastName}`,
        serviceId: selectedService.id,
        serviceName: selectedService.title,
        upsellId: upsell.id,
        upsellName: upsell.name,
        amount: upsell.price,
        transactionType: "upsell",
      });
      commissionTransactions.push(...upsellCommissions);
    });

    // Commission for the service provider
    const serviceCommissions = commissionUtils.createCommissionTransaction({
      bookingId: booking.id,
      staffId: getStaffIdByName(selectedService.practitioner), // Get staff ID from practitioner name
      customerId: currentMember.id,
      customerName: `${currentMember.firstName} ${currentMember.lastName}`,
      serviceId: selectedService.id,
      serviceName: selectedService.title,
      amount: selectedService.discountPrice || selectedService.price,
      transactionType: "service",
    });
    commissionTransactions.push(...serviceCommissions);

    // Add commission data to booking
    (booking as any).commissionTransactions = commissionTransactions;

    // Log commission transactions for tracking
    if (commissionTransactions.length > 0) {
      console.log("Commission transactions created:", commissionTransactions);
      // In a real app, these would be saved to the database
    }

    // Complete booking immediately for free bookings
    setTimeout(() => {
      setShowSuccessAnimation(true);
      setTimeout(() => {
        onBookingCreate(booking);
        setIsSubmitting(false);
        setShowSuccessAnimation(false);
        handleClose();
      }, 1500);
    }, 1000);
  };

  const handleClose = () => {
    // Reset to initial state based on props
    setCurrentStep(
      member
        ? skipToCheckout &&
          preSelectedService &&
          preSelectedDate &&
          preSelectedTime
          ? "confirm"
          : "search"
        : "member"
    );
    setCustomerType("existing");
    setSelectedMember(member || null);
    setWalkInDetails({
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
    });
    setMemberSearchQuery("");
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedService(preSelectedService || null);
    setSelectedPractitioner("any");
    setSelectedDate(preSelectedDate || "");
    setSelectedTime(preSelectedTime || "");
    setSelectedUpsells([]);
    setNotes("");
    setUpsellSearchQuery("");
    setShowAllUpsells(false);

    // Reset checkout state
    setShowCheckout(false);

    onClose();
  };

  const handleBack = () => {
    if (currentStep === "search") {
      setCurrentStep("member");
    } else if (currentStep === "availability") {
      setCurrentStep("search");
      setSelectedService(null);
    } else if (currentStep === "confirm") {
      setCurrentStep("availability");
      setSelectedTime("");
    }
  };

  const toggleUpsell = (upsellId: string) => {
    setSelectedUpsells((prev) =>
      prev.includes(upsellId)
        ? prev.filter((id) => id !== upsellId)
        : [...prev, upsellId]
    );
  };

  // Handle checkout completion
  const handleCheckoutComplete = (paymentDetails: any) => {
    const selectedUpsellItems = upsellItems.filter((item) =>
      selectedUpsells.includes(item.id)
    );

    const currentMember = selectedMember || {
      id: `walkin_${Date.now()}`,
      firstName: walkInDetails.firstName,
      lastName: walkInDetails.lastName,
      phone: walkInDetails.phone,
      email: walkInDetails.email,
    };

    const booking = {
      id: `booking_${Date.now()}`,
      memberId: currentMember.id,
      memberName: `${currentMember.firstName} ${currentMember.lastName}`,
      memberPhone: currentMember.phone || "N/A",
      memberEmail: currentMember.email || "N/A",
      serviceId: selectedService!.id,
      serviceName: selectedService!.title,
      practitioner: selectedService!.practitioner,
      date: selectedDate,
      time: selectedTime,
      duration: selectedService!.duration,
      price: selectedService!.discountPrice || selectedService!.price,
      category: selectedService!.category,
      upsells: selectedUpsellItems,
      totalPrice: totalAmount,
      notes,
      status: "confirmed",
      createdAt: new Date().toISOString(),
      customerType: selectedMember ? "existing" : "walkin",
      paymentMethod: paymentDetails.paymentMethod,
      paymentStatus: "completed",
    };

    setShowCheckout(false);
    setShowSuccessAnimation(true);
    setTimeout(() => {
      onBookingCreate(booking);
      setShowSuccessAnimation(false);
      handleClose();
    }, 1500);
  };

  const totalAmount = selectedService
    ? (selectedService.discountPrice || selectedService.price) +
      upsellItems
        .filter((item) => selectedUpsells.includes(item.id))
        .reduce((sum, item) => sum + item.price, 0)
    : 0;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-[95vw] w-full max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <CalendarIcon className="w-5 h-5 text-indigo-600" />

              <span>
                {currentStep === "member" && "Select Customer"}
                {currentStep === "search" && "Search & Select Service"}
                {currentStep === "availability" && "View Availability"}
                {currentStep === "confirm" &&
                  (skipToCheckout ? "Checkout & Confirm" : "Confirm Booking")}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              {currentStep !== "member" && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleBack}
                  className="text-slate-600 hover:text-slate-900"
                >
                  <ArrowLeftIcon className="w-4 h-4 mr-1" />
                  Back
                </Button>
              )}
            </div>
          </DialogTitle>
        </DialogHeader>

        {/* Enhanced Member Information Banner */}
        {selectedMember && (
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-lg p-4 mb-6 shadow-sm">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center overflow-hidden border-2 border-indigo-200">
                {selectedMember.avatar ? (
                  <img
                    src={selectedMember.avatar}
                    alt={`${selectedMember.firstName} ${selectedMember.lastName}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserIcon className="w-6 h-6 text-indigo-600" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-1">
                  <h3 className="text-lg font-semibold text-slate-900">
                    Booking for {selectedMember.firstName}{" "}
                    {selectedMember.lastName}
                  </h3>
                  {skipToCheckout && (
                    <span className="px-3 py-1 bg-indigo-600 text-white rounded-full text-xs font-medium shadow-sm">
                      Express Checkout
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600">
                  Selected member • Continue with service selection below
                </p>
              </div>
              <div className="text-right">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedMember(null);
                    setCurrentStep("member");
                  }}
                  className="text-indigo-600 border-indigo-300 hover:bg-indigo-50"
                >
                  Change Member
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Walk-in Customer Banner */}
        {!selectedMember &&
          customerType === "walkin" &&
          walkInDetails.firstName &&
          walkInDetails.lastName &&
          currentStep !== "member" && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4 mb-6 shadow-sm">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center border-2 border-green-200">
                  <PlusIcon className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-1">
                    <h3 className="text-lg font-semibold text-slate-900">
                      Walk-in Booking for {walkInDetails.firstName}{" "}
                      {walkInDetails.lastName}
                    </h3>
                    <span className="px-3 py-1 bg-green-600 text-white rounded-full text-xs font-medium shadow-sm">
                      New Customer
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">
                    {walkInDetails.email} • {walkInDetails.phone}
                  </p>
                </div>
                <div className="text-right">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setCurrentStep("member");
                    }}
                    className="text-green-600 border-green-300 hover:bg-green-50"
                  >
                    Edit Details
                  </Button>
                </div>
              </div>
            </div>
          )}

        <div className="space-y-6">
          {/* Progress Indicator */}
          <div className="flex items-center justify-center space-x-4">
            {!member && (
              <>
                <div
                  className={`flex items-center space-x-2 cursor-pointer transition-colors ${
                    currentStep === "member"
                      ? "text-indigo-600"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                  onClick={() => {
                    if (
                      currentStep === "search" ||
                      currentStep === "availability" ||
                      currentStep === "confirm"
                    ) {
                      setCurrentStep("member");
                      setSelectedService(null);
                      setSelectedTime("");
                    }
                  }}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                      currentStep === "member"
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-200 text-slate-600 hover:bg-slate-300"
                    }`}
                  >
                    1
                  </div>
                  <span className="text-sm font-medium">Customer</span>
                </div>
                <ArrowRightIcon className="w-4 h-4 text-slate-300" />
              </>
            )}
            <div
              className={`flex items-center space-x-2 cursor-pointer transition-colors ${
                currentStep === "search"
                  ? "text-indigo-600"
                  : "text-slate-400 hover:text-slate-600"
              }`}
              onClick={() => {
                if (
                  currentStep === "availability" ||
                  currentStep === "confirm"
                ) {
                  setCurrentStep("search");
                  setSelectedService(null);
                  setSelectedTime("");
                }
              }}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  currentStep === "search"
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-200 text-slate-600 hover:bg-slate-300"
                }`}
              >
                {member ? "1" : "2"}
              </div>
              <span className="text-sm font-medium">Search</span>
            </div>
            <ArrowRightIcon className="w-4 h-4 text-slate-300" />

            <div
              className={`flex items-center space-x-2 ${
                currentStep === "availability"
                  ? "text-indigo-600"
                  : "text-slate-400"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep === "availability"
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {member ? "2" : "3"}
              </div>
              <span className="text-sm font-medium">Availability</span>
            </div>
            <ArrowRightIcon className="w-4 h-4 text-slate-300" />

            <div
              className={`flex items-center space-x-2 ${
                currentStep === "confirm" ? "text-indigo-600" : "text-slate-400"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep === "confirm"
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {member ? "3" : "4"}
              </div>
              <span className="text-sm font-medium">Confirm</span>
            </div>
          </div>

          {/* Step 1: Member Selection */}
          {currentStep === "member" && (
            <MemberSelectionStep
              customerType={customerType}
              setCustomerType={setCustomerType}
              selectedMember={selectedMember}
              setSelectedMember={setSelectedMember}
              walkInDetails={walkInDetails}
              setWalkInDetails={setWalkInDetails}
              memberSearchQuery={memberSearchQuery}
              setMemberSearchQuery={setMemberSearchQuery}
              setCurrentStep={setCurrentStep}
            />
          )}

          {/* Step 2: Search & Select Service */}
          {currentStep === "search" && (
            <ServiceSearchStep
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              handleServiceSelect={handleServiceSelect}
            />
          )}

          {/* Step 2: View Availability */}
          {currentStep === "availability" && selectedService && (
            <BookingAvailabilityStep
              selectedService={selectedService}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              selectedPractitioner={selectedPractitioner}
              viewMode={viewMode}
              onDateChange={setSelectedDate}
              onTimeSelect={handleTimeSelect}
              onPractitionerChange={setSelectedPractitioner}
              onViewModeChange={setViewMode}
              onBack={() => {
                setCurrentStep("search");
                setSelectedService(null);
              }}
              onSlotSelect={handleSlotSelect}
            />
          )}

          {/* Step 3: Confirm Booking / Checkout */}
          {currentStep === "confirm" &&
            selectedService &&
            selectedDate &&
            selectedTime && (
              <BookingConfirmationStep
                selectedService={selectedService}
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                selectedSession={selectedSession}
                selectedUpsells={selectedUpsells}
                toggleUpsell={toggleUpsell}
                upsellSearchQuery={upsellSearchQuery}
                setUpsellSearchQuery={setUpsellSearchQuery}
                showAllUpsells={showAllUpsells}
                setShowAllUpsells={setShowAllUpsells}
                notes={notes}
                setNotes={setNotes}
                totalAmount={totalAmount}
                isSubmitting={isSubmitting}
                handleSubmit={handleSubmit}
                handleBack={handleBack}
                skipToCheckout={skipToCheckout}
              />
            )}
        </div>

        {/* Enhanced Success Animation with Micro-reward */}
        {showSuccessAnimation && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center z-50 rounded-lg">
            <div className="text-center">
              <div className="relative mb-6">
                {/* Main checkmark with gradient */}
                <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto animate-bounce shadow-lg">
                  <CheckIcon className="w-10 h-10 text-white" />
                </div>
                {/* Sparkle effects */}
                <div className="absolute -top-2 -right-2 w-6 h-6 text-yellow-400 animate-pulse">
                  ✨
                </div>
                <div className="absolute -bottom-1 -left-1 w-4 h-4 text-yellow-400 animate-pulse delay-300">
                  ✨
                </div>
                <div className="absolute top-1/2 -right-4 w-5 h-5 text-yellow-400 animate-pulse delay-150">
                  ✨
                </div>
                {/* Expanding rings */}
                <div className="absolute inset-0 w-20 h-20 bg-green-200 rounded-full mx-auto animate-ping opacity-75"></div>
                <div className="absolute inset-0 w-20 h-20 bg-green-300 rounded-full mx-auto animate-ping opacity-50 delay-75"></div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {skipToCheckout
                  ? "Payment Complete! 🎉"
                  : "Booking Confirmed! 🎉"}
              </h3>
              <p className="text-sm text-slate-600">
                {skipToCheckout
                  ? "Your purchase and appointment have been successfully processed."
                  : "Your appointment has been successfully scheduled."}
              </p>
            </div>
          </div>
        )}

        {/* Enhanced Checkout Modal */}
        {showCheckout && selectedService && (
          <EnhancedCheckoutModal
            isOpen={showCheckout}
            onClose={() => setShowCheckout(false)}
            bookingId={`booking_${Date.now()}`}
            lineItems={[
              {
                id: selectedService.id,
                booking_id: `booking_${Date.now()}`,
                kind: "service",
                name: selectedService.title,
                category: selectedService.category,
                practitioner: selectedService.practitioner,
                duration_minutes: selectedService.duration,
                unit_price:
                  selectedService.discountPrice || selectedService.price,
                discount_amount: selectedService.discountPrice
                  ? selectedService.price - selectedService.discountPrice
                  : 0,
                final_price:
                  selectedService.discountPrice || selectedService.price,
                status: "unpaid" as const,
                quantity: 1,
                is_tip_eligible: selectedService.kind === "appointment", // Only individual appointments are tip eligible
                session_id: selectedSession?.id,
                capacity_remaining:
                  selectedSession?.capacity - selectedSession?.booked_count,
              },
              ...upsellItems
                .filter((item) => selectedUpsells.includes(item.id))
                .map((item) => ({
                  id: item.id,
                  booking_id: `booking_${Date.now()}`,
                  kind: "add_on" as const,
                  name: item.name,
                  category: item.category,
                  unit_price: item.price,
                  discount_amount: 0,
                  final_price: item.price,
                  status: "unpaid" as const,
                  quantity: 1,
                  is_tip_eligible: false,
                })),
            ]}
            member={
              selectedMember
                ? {
                    id: selectedMember.id,
                    name: `${selectedMember.firstName} ${selectedMember.lastName}`,
                    savedCards: [],
                    creditBalance: 0,
                  }
                : {
                    id: `walkin_${Date.now()}`,
                    name: `${walkInDetails.firstName} ${walkInDetails.lastName}`,
                    email: walkInDetails.email,
                    phone: walkInDetails.phone,
                    savedCards: [],
                    creditBalance: 0,
                  }
            }
            onPaymentComplete={handleCheckoutComplete}
            title={
              selectedService.kind === "group_class"
                ? "Group Class Payment"
                : "Booking Checkout"
            }
            context="booking"
            canChargeToAccount={selectedService.kind === "appointment"} // Only individual appointments can charge to account
            canApplyDiscounts={true}
            canUseManualEntry={false}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
