import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ClockIcon,
  UserIcon,
  CalendarIcon,
  MapPinIcon,
  PhoneIcon,
  MailIcon,
  EditIcon,
  SaveIcon,
  XIcon,
  AlertCircleIcon,
  CheckCircleIcon,
  TrendingUpIcon,
  SparklesIcon,
  PlusIcon,
  ShoppingBagIcon,
  GiftIcon,
  ArrowLeftIcon,
  SearchIcon,
  TagIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import BookingAvailabilityCalendar from "@/ui/components/booking-availability-calendar";
import EnhancedCheckoutModal from "@/ui/components/enhanced-checkout-modal";
import AppointmentOutstandingBalance from "@/ui/components/appointment-outstanding-balance";
import AppointmentTimingAdjuster from "@/ui/components/appointment-timing-adjuster";
import { trackCommission } from "@/ui/data/commission-data";
import {
  calculateTimingAdjustment,
  generateTimingNotification,
  requiresTimingAdjustment,
  updateAppointmentTiming,
  validateTimingAdjustment,
  getMockPractitionerSchedule,
} from "@/ui/data/booking-timing-utils";

interface Member {
  name: string;
  avatar: string;
  id: string;
  email?: string;
  phone?: string;
}

interface Appointment {
  id: string;
  time: string;
  service: string;
  member: Member;
  status:
    | "scheduled"
    | "confirmed"
    | "not-confirmed"
    | "checked-in"
    | "no-show"
    | "completed";
  practitioner: string;
  duration: number;
  isRisky: boolean;
  room?: string;
  price?: number;
  notes?: string;
  prepaidAmount?: number;
  servicePrice?: number;
  unpaidItems?: LineItem[];
  _changeMode?: "treatment" | "addon"; // Internal flag for modal mode
}

interface TherapistAvailability {
  hasExtendedTime: boolean;
  availableMinutes: number;
  nextAppointment?: string;
  canExtend: boolean;
}

interface AIOpportunity {
  id: string;
  type: "upsell" | "cross-sell" | "add-on" | "package";
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  confidence: number;
  reasoning: string;
  category: string;
  icon: "upgrade" | "add" | "package" | "gift";
  timeframe?: string;
  benefits: string[];
}

interface ManualAddOn {
  id: string;
  name: string;
  category: string;
  tags: string[];
  duration?: number;
  price: number;
  originalPrice?: number;
  description: string;
  eligibleFor: string[]; // service types this add-on is eligible for
}

interface LineItem {
  id: string;
  booking_id: string;
  kind: "service" | "add_on" | "product";
  name: string;
  category?: string;
  practitioner?: string;
  duration_minutes?: number;
  unit_price: number;
  discount_amount: number;
  final_price: number;
  tax_code?: string;
  status: "unpaid" | "paid";
  quantity: number;
}

interface AppointmentDetailModalProps {
  appointment: Appointment | null;
  isOpen: boolean;
  onClose: () => void;
  onSave?: (appointment: Appointment) => void;
  onStatusChange?: (appointmentId: string, status: string) => void;
  onCheckout?: (appointmentId: string, lineItems: LineItem[]) => void;
  className?: string;
}

const statusConfig = {
  scheduled: {
    label: "Scheduled",
    className: "bg-slate-50 text-slate-700 border-slate-200",
    dotColor: "bg-slate-500",
  },
  confirmed: {
    label: "Confirmed",
    className: "bg-blue-50 text-blue-700 border-blue-200",
    dotColor: "bg-blue-500",
  },
  "not-confirmed": {
    label: "Not Confirmed",
    className: "bg-yellow-50 text-yellow-700 border-yellow-200",
    dotColor: "bg-yellow-500",
  },
  "checked-in": {
    label: "Checked In",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dotColor: "bg-emerald-500",
  },
  "no-show": {
    label: "No Show",
    className: "bg-red-50 text-red-700 border-red-200",
    dotColor: "bg-red-500",
  },
  completed: {
    label: "Completed",
    className: "bg-slate-50 text-slate-700 border-slate-200",
    dotColor: "bg-slate-500",
  },
};

export default function AppointmentDetailModal({
  appointment,
  isOpen,
  onClose,
  onSave,
  onStatusChange,
  onCheckout,
  className,
}: AppointmentDetailModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedAppointment, setEditedAppointment] =
    useState<Appointment | null>(null);
  const [showReschedule, setShowReschedule] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingAction, setProcessingAction] = useState<string | null>(null);
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [addedItems, setAddedItems] = useState<LineItem[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [selectedAddOn, setSelectedAddOn] = useState<AIOpportunity | null>(
    null
  );
  const [activeAddOnTab, setActiveAddOnTab] = useState<"ai" | "manual">("ai");
  const [manualSearchQuery, setManualSearchQuery] = useState("");
  const [isChangingService, setIsChangingService] = useState(false);
  const [newServiceSelection, setNewServiceSelection] = useState<any>(null);
  const [priceDifference, setPriceDifference] = useState<number>(0);
  const [creditLineItem, setCreditLineItem] = useState<LineItem | null>(null);
  const [showTimingAdjustment, setShowTimingAdjustment] = useState(false);
  const [pendingTimingItems, setPendingTimingItems] = useState<LineItem[]>([]);

  // Mock therapist availability data - in real app this would come from API
  const getTherapistAvailability = (
    appointment: Appointment
  ): TherapistAvailability => {
    // Simulate checking therapist schedule
    const availableMinutes = Math.floor(Math.random() * 60) + 30; // 30-90 minutes
    const hasExtendedTime = availableMinutes >= appointment.duration + 30;

    return {
      hasExtendedTime,
      availableMinutes,
      nextAppointment: hasExtendedTime
        ? undefined
        : "2:30 PM - Swedish Massage",
      canExtend: hasExtendedTime && appointment.status !== "no-show",
    };
  };

  // Mock manual add-ons data - in real app this would come from API
  const getManualAddOns = (appointment: Appointment): ManualAddOn[] => {
    const allAddOns: ManualAddOn[] = [
      {
        id: "addon_aromatherapy",
        name: "Aromatherapy Enhancement",
        category: "Spa Enhancement",
        tags: ["relaxation", "essential oils", "stress relief"],
        price: 25,
        description:
          "Custom essential oil blend to enhance your massage experience",
        eligibleFor: ["massage", "spa"],
      },
      {
        id: "addon_hot_stones",
        name: "Hot Stone Add-on",
        category: "Spa Enhancement",
        tags: ["therapeutic", "heat therapy", "muscle relief"],
        duration: 15,
        price: 35,
        description: "Heated volcanic stones for deeper muscle relaxation",
        eligibleFor: ["massage"],
      },
      {
        id: "addon_nutrition_consult",
        name: "Nutrition Consultation",
        category: "Wellness",
        tags: ["nutrition", "meal planning", "health"],
        duration: 30,
        price: 75,
        originalPrice: 95,
        description: "Personalized nutrition guidance and meal planning",
        eligibleFor: ["training", "fitness"],
      },
      {
        id: "addon_recovery_smoothie",
        name: "Post-Workout Recovery Smoothie",
        category: "Nutrition",
        tags: ["protein", "recovery", "energy"],
        price: 12,
        description: "Protein-rich smoothie to aid muscle recovery",
        eligibleFor: ["training", "fitness", "hiit"],
      },
      {
        id: "addon_cupping",
        name: "Cupping Therapy",
        category: "Therapeutic",
        tags: ["therapeutic", "circulation", "recovery"],
        duration: 20,
        price: 45,
        description: "Traditional cupping therapy for improved circulation",
        eligibleFor: ["massage", "training"],
      },
      {
        id: "addon_stretching",
        name: "Assisted Stretching Session",
        category: "Fitness",
        tags: ["flexibility", "mobility", "recovery"],
        duration: 30,
        price: 40,
        description: "Professional assisted stretching to improve flexibility",
        eligibleFor: ["training", "fitness"],
      },
    ];

    // Filter add-ons based on service type
    const serviceType = appointment.service.toLowerCase();
    return allAddOns.filter((addon) =>
      addon.eligibleFor.some((eligible) => serviceType.includes(eligible))
    );
  };

  const getFilteredManualAddOns = (
    addOns: ManualAddOn[],
    searchQuery: string
  ): ManualAddOn[] => {
    if (!searchQuery.trim()) return addOns;

    const query = searchQuery.toLowerCase();
    return addOns.filter(
      (addon) =>
        addon.name.toLowerCase().includes(query) ||
        addon.category.toLowerCase().includes(query) ||
        addon.description.toLowerCase().includes(query) ||
        addon.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  };

  // AI-powered opportunity detection - only shows genuine opportunities
  const getAIOpportunities = (appointment: Appointment): AIOpportunity[] => {
    const opportunities: AIOpportunity[] = [];

    // Only generate opportunities for certain conditions to avoid spam
    const memberName = appointment.member.name.toLowerCase();
    const service = appointment.service.toLowerCase();
    const isHighValueMember =
      memberName.includes("harris") || memberName.includes("chen");
    const isRegularService =
      service.includes("massage") || service.includes("training");

    // Upsell opportunity for massage services
    if (service.includes("massage") && appointment.duration < 90) {
      opportunities.push({
        id: "extend-massage",
        type: "upsell",
        title: "Extend to 90-Minute Session",
        description:
          "Based on member history, longer sessions provide better therapeutic results",
        price: 45,
        confidence: 85,
        reasoning:
          "Member has booked 75+ min sessions 3 times in the past 2 months",
        category: "Service Extension",
        icon: "upgrade",
        timeframe: "Today",
        benefits: [
          "Deeper muscle relief",
          "Better stress reduction",
          "Enhanced recovery",
        ],
      });
    }

    // Cross-sell opportunity for training sessions
    if (service.includes("training") && isHighValueMember) {
      opportunities.push({
        id: "nutrition-addon",
        type: "cross-sell",
        title: "Add Nutrition Consultation",
        description:
          "Complement your training with personalized nutrition guidance",
        price: 75,
        originalPrice: 95,
        confidence: 78,
        reasoning: "Member inquired about nutrition plans during last 2 visits",
        category: "Wellness Add-on",
        icon: "add",
        timeframe: "Next 2 weeks",
        benefits: [
          "Personalized meal plans",
          "Supplement recommendations",
          "Progress tracking",
        ],
      });
    }

    // Package opportunity for frequent visitors
    if (isHighValueMember && service.includes("massage")) {
      opportunities.push({
        id: "wellness-package",
        type: "package",
        title: "Monthly Wellness Package",
        description: "Save 20% with our comprehensive wellness package",
        price: 320,
        originalPrice: 400,
        confidence: 92,
        reasoning:
          "Member visits 3-4 times monthly and spends $400+ on services",
        category: "Value Package",
        icon: "package",
        timeframe: "This month",
        benefits: [
          "4 massage sessions",
          "2 fitness consultations",
          "Priority booking",
        ],
      });
    }

    // Add-on opportunity for spa services
    if (service.includes("massage") && !service.includes("hot stone")) {
      opportunities.push({
        id: "aromatherapy-addon",
        type: "add-on",
        title: "Add Aromatherapy Enhancement",
        description: "Enhance relaxation with custom essential oil blends",
        price: 25,
        confidence: 70,
        reasoning: "Member has shown interest in holistic wellness approaches",
        category: "Service Enhancement",
        icon: "gift",
        timeframe: "Today",
        benefits: ["Stress relief", "Improved sleep quality", "Enhanced mood"],
      });
    }

    // Return only high-confidence opportunities (75%+) to avoid spam
    return opportunities.filter((opp) => opp.confidence >= 75);
  };

  const getOpportunityIcon = (iconType: string) => {
    switch (iconType) {
      case "upgrade":
        return TrendingUpIcon;
      case "add":
        return PlusIcon;
      case "package":
        return ShoppingBagIcon;
      case "gift":
        return GiftIcon;
      default:
        return SparklesIcon;
    }
  };

  const therapistAvailability = appointment
    ? getTherapistAvailability(appointment)
    : null;

  const aiOpportunities = appointment ? getAIOpportunities(appointment) : [];
  const manualAddOns = appointment ? getManualAddOns(appointment) : [];
  const filteredManualAddOns = getFilteredManualAddOns(
    manualAddOns,
    manualSearchQuery
  );

  const handleEdit = () => {
    setEditedAppointment(appointment);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editedAppointment && onSave) {
      onSave(editedAppointment);
    }
    setIsEditing(false);
    setEditedAppointment(null);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedAppointment(null);
  };

  const handleStatusChange = async (newStatus: string) => {
    if (!appointment || isProcessing) return;

    setIsProcessing(true);
    setProcessingAction(newStatus);

    // Show processing animation for 1.5 seconds
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Show success animation
    setShowSuccessAnimation(true);
    setSuccessMessage(
      newStatus === "checked-in"
        ? "✅ Successfully Checked In!"
        : "❌ Marked as No-Show"
    );

    // Call the status change handler
    if (onStatusChange) {
      onStatusChange(appointment.id, newStatus);
    }

    // Show success for 2 seconds then close
    setTimeout(() => {
      setIsProcessing(false);
      setProcessingAction(null);
      setShowSuccessAnimation(false);
      onClose();
    }, 2000);
  };

  const handleReschedule = () => {
    setShowReschedule(true);
  };

  const handleRescheduleBack = () => {
    setShowReschedule(false);
  };

  const handleTimeSlotSelect = (slot: any) => {
    // Handle the rescheduling logic here
    console.log("Rescheduling to:", slot);

    // Update the appointment with new time/date
    if (appointment && onSave) {
      const updatedAppointment = {
        ...appointment,
        time: slot.time,
        practitioner: slot.practitioner,
      };
      onSave(updatedAppointment);
    }

    // Close reschedule view
    setShowReschedule(false);

    // Show success message
    setShowSuccessAnimation(true);
    setSuccessMessage("📅 Appointment Rescheduled Successfully!");

    setTimeout(() => {
      setShowSuccessAnimation(false);
      onClose();
    }, 2000);
  };

  const handleAddToBooking = (opportunity: AIOpportunity) => {
    setSelectedAddOn(opportunity);
    setShowPaymentOptions(true);
  };

  const handleServiceChange = () => {
    setIsChangingService(true);
  };

  const handleServiceSelect = (service: any) => {
    if (!appointment) return;

    const currentPrice = appointment.servicePrice || appointment.price || 0;
    const prepaid = appointment.prepaidAmount || 0;
    const newTotal = service.price;
    const difference = newTotal - prepaid;

    setNewServiceSelection(service);
    setPriceDifference(difference);

    // If difference is negative, create a credit line item
    if (difference < 0) {
      const creditItem: LineItem = {
        id: `credit_${Date.now()}`,
        booking_id: appointment.id,
        kind: "credit" as any,
        name: "Service Change Credit",
        unit_price: Math.abs(difference),
        discount_amount: 0,
        final_price: Math.abs(difference),
        status: "paid",
        quantity: 1,
      };
      setCreditLineItem(creditItem);
    } else {
      setCreditLineItem(null);
    }

    // Update the appointment with new service details
    const updatedAppointment = {
      ...appointment,
      service: service.name,
      duration: service.duration,
      price: service.price,
      practitioner: service.practitioner || appointment.practitioner,
    };

    setEditedAppointment(updatedAppointment);
    setIsChangingService(false);

    // Show payment options if there's a positive difference
    if (difference > 0) {
      const diffOpportunity: AIOpportunity = {
        id: "service_change_diff",
        type: "upsell",
        title: "Service Change - Price Difference",
        description: `Additional payment required for ${service.name}`,
        price: difference,
        confidence: 100,
        reasoning: "Service upgrade requires additional payment",
        category: "Service Change",
        icon: "upgrade",
        benefits: ["Enhanced service", "Better results"],
      };
      setSelectedAddOn(diffOpportunity);
      setShowPaymentOptions(true);
    } else {
      // Show success for credit or no difference
      setShowSuccessAnimation(true);
      setSuccessMessage(
        difference < 0
          ? `✅ Service changed! ${Math.abs(difference).toFixed(2)} credit applied.`
          : "✅ Service changed successfully!"
      );

      setTimeout(() => {
        setShowSuccessAnimation(false);
      }, 2000);
    }
  };

  const mockServices = [
    {
      id: "S001",
      name: "Deep Tissue Massage",
      duration: 60,
      price: 120,
      practitioner: "Sarah Martinez",
      department: "Spa",
    },
    {
      id: "S002",
      name: "Hot Stone Therapy",
      duration: 90,
      price: 180,
      practitioner: "Maria Rodriguez",
      department: "Spa",
    },
    {
      id: "S003",
      name: "Swedish Massage",
      duration: 60,
      price: 100,
      practitioner: "Sarah Martinez",
      department: "Spa",
    },
    {
      id: "S004",
      name: "Aromatherapy Massage",
      duration: 75,
      price: 140,
      practitioner: "Lisa Rodriguez",
      department: "Spa",
    },
  ];

  const handleManualAddOnSelect = (addOn: ManualAddOn) => {
    // Convert ManualAddOn to AIOpportunity format for consistency
    const opportunity: AIOpportunity = {
      id: addOn.id,
      type: "add-on",
      title: addOn.name,
      description: addOn.description,
      price: addOn.price,
      originalPrice: addOn.originalPrice,
      confidence: 100, // Manual selection is 100% confident
      reasoning: "Manually selected by staff",
      category: addOn.category,
      icon: "add",
      benefits: addOn.tags,
    };

    setSelectedAddOn(opportunity);
    setShowPaymentOptions(true);
  };

  // Helper function to get add-on duration based on name
  const getAddOnDuration = (addOnName: string): number | undefined => {
    const durationMap: { [key: string]: number } = {
      "Hot Stone Add-on": 15,
      "Hot Stone Enhancement": 20,
      "Aromatherapy Enhancement": 10,
      "Cupping Therapy": 20,
      "Assisted Stretching Session": 30,
      "Extend to 90-Minute Session": 30,
    };

    return durationMap[addOnName];
  };

  // Handle timing adjustment completion
  const handleTimingUpdate = (updatedAppointment: Appointment) => {
    if (onSave) {
      onSave(updatedAppointment);
    }

    // Add pending items to the appointment
    if (pendingTimingItems.length > 0) {
      const finalAppointment = {
        ...updatedAppointment,
        unpaidItems: [
          ...(updatedAppointment.unpaidItems || []),
          ...pendingTimingItems,
        ],
      };

      if (onSave) {
        onSave(finalAppointment);
      }

      setAddedItems((prev) => [...prev, ...pendingTimingItems]);
    }

    setShowTimingAdjustment(false);
    setPendingTimingItems([]);

    // Show success message
    setShowSuccessAnimation(true);
    const timingAdjustment = calculateTimingAdjustment(
      appointment,
      pendingTimingItems
    );
    const message = timingAdjustment
      ? generateTimingNotification(
          appointment,
          timingAdjustment,
          pendingTimingItems
        )
      : "✅ Add-on added successfully!";

    setSuccessMessage(message);

    setTimeout(() => {
      setShowSuccessAnimation(false);
    }, 3000);
  };

  // Handle timing adjustment conflicts
  const handleConflictResolution = (
    action: "reschedule" | "override" | "cancel"
  ) => {
    switch (action) {
      case "reschedule":
        // In a real app, this would open a rescheduling interface
        setShowSuccessAnimation(true);
        setSuccessMessage(
          "📅 Conflicting appointment will be rescheduled automatically."
        );
        setTimeout(() => {
          setShowSuccessAnimation(false);
          // Proceed with timing update after conflict resolution
          if (appointment) {
            handleTimingUpdate(appointment);
          }
        }, 2000);
        break;
      case "override":
        // Manager override - proceed with timing update
        if (appointment) {
          handleTimingUpdate(appointment);
        }
        break;
      case "cancel":
        // Cancel the add-on
        setShowTimingAdjustment(false);
        setPendingTimingItems([]);
        setShowSuccessAnimation(true);
        setSuccessMessage("❌ Add-on cancelled due to scheduling conflict.");
        setTimeout(() => {
          setShowSuccessAnimation(false);
        }, 2000);
        break;
    }
  };

  const handlePayNow = () => {
    if (!selectedAddOn || !appointment) return;

    const newLineItem: LineItem = {
      id: `addon_${Date.now()}`,
      booking_id: appointment.id,
      kind: "add_on",
      name: selectedAddOn.title,
      category: selectedAddOn.category,
      practitioner: appointment.practitioner,
      duration_minutes: getAddOnDuration(selectedAddOn.title), // Add duration if applicable
      unit_price: selectedAddOn.originalPrice || selectedAddOn.price,
      discount_amount: selectedAddOn.originalPrice
        ? selectedAddOn.originalPrice - selectedAddOn.price
        : 0,
      final_price: selectedAddOn.price,
      status: "unpaid",
      quantity: 1,
    };

    // Check if timing adjustment is needed
    if (requiresTimingAdjustment([newLineItem])) {
      setPendingTimingItems([newLineItem]);
      setShowTimingAdjustment(true);
      setShowPaymentOptions(false);
      setSelectedAddOn(null);
      return;
    }

    setAddedItems([newLineItem]);
    setShowPaymentOptions(false);
    setShowCheckout(true);
  };

  const handlePayLater = () => {
    if (!selectedAddOn || !appointment) return;

    const newLineItem: LineItem = {
      id: `addon_${Date.now()}`,
      booking_id: appointment.id,
      kind: "add_on",
      name: selectedAddOn.title,
      category: selectedAddOn.category,
      practitioner: appointment.practitioner,
      duration_minutes: getAddOnDuration(selectedAddOn.title), // Add duration if applicable
      unit_price: selectedAddOn.originalPrice || selectedAddOn.price,
      discount_amount: selectedAddOn.originalPrice
        ? selectedAddOn.originalPrice - selectedAddOn.price
        : 0,
      final_price: selectedAddOn.price,
      status: "unpaid",
      quantity: 1,
    };

    // Check if timing adjustment is needed
    if (requiresTimingAdjustment([newLineItem])) {
      setPendingTimingItems([newLineItem]);
      setShowTimingAdjustment(true);
      setShowPaymentOptions(false);
      setSelectedAddOn(null);
      return;
    }

    // Update the appointment with the new unpaid item
    const updatedAppointment = {
      ...appointment,
      unpaidItems: [...(appointment.unpaidItems || []), newLineItem],
    };

    // Save the updated appointment to persist the unpaid items
    if (onSave) {
      onSave(updatedAppointment);
    }

    // Add to local state for immediate UI feedback
    setAddedItems((prev) => [...prev, newLineItem]);
    setShowPaymentOptions(false);
    setSelectedAddOn(null);

    // Show success message
    setShowSuccessAnimation(true);
    setSuccessMessage(
      "✅ Add-on added to booking! Payment can be processed later."
    );

    setTimeout(() => {
      setShowSuccessAnimation(false);
    }, 2000);
  };

  const handleCheckoutComplete = (paymentDetails: any) => {
    // Track commission for add-on sale
    if (selectedAddOn && appointment) {
      trackCommission({
        staffId: "staff_001", // Current staff member
        type: "upsell",
        amount: selectedAddOn.price,
        serviceId: appointment.id,
        memberId: appointment.member.id,
        description: `Upsell: ${selectedAddOn.title}`,
      });
    }

    setShowCheckout(false);
    setSelectedAddOn(null);
    setAddedItems([]);

    // Show success message
    setShowSuccessAnimation(true);
    setSuccessMessage("💳 Payment completed successfully!");

    setTimeout(() => {
      setShowSuccessAnimation(false);
    }, 2000);
  };

  const handleOutstandingBalanceCheckout = () => {
    if (appointment?.unpaidItems && appointment.unpaidItems.length > 0) {
      setAddedItems(appointment.unpaidItems);
      setShowCheckout(true);
    }
  };

  const handleShowCheckout = () => {
    if (addedItems.length > 0) {
      setShowCheckout(true);
    }
  };

  // Reset states when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setIsProcessing(false);
      setProcessingAction(null);
      setShowSuccessAnimation(false);
      setShowReschedule(false);
      setShowCheckout(false);
      setShowPaymentOptions(false);
      setSelectedAddOn(null);
      setAddedItems([]);
      setActiveAddOnTab("ai");
      setManualSearchQuery("");
      setIsChangingService(false);
      setNewServiceSelection(null);
      setPriceDifference(0);
      setCreditLineItem(null);
      setShowTimingAdjustment(false);
      setPendingTimingItems([]);
    }
  }, [isOpen]);

  // Set initial tab based on change mode
  useEffect(() => {
    if (appointment?._changeMode === "addon") {
      setActiveAddOnTab("ai");
    }
  }, [appointment?._changeMode]);

  const handleExtendAppointment = () => {
    if (editedAppointment && therapistAvailability) {
      const extendedDuration = Math.min(
        editedAppointment.duration + 30,
        therapistAvailability.availableMinutes
      );
      setEditedAppointment({
        ...editedAppointment,
        duration: extendedDuration,
      });
    }
  };

  if (!appointment) return null;

  const currentAppointment = editedAppointment || appointment;

  // Success Animation Component
  const SuccessAnimation = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-sm mx-4 text-center">
        <div className="relative mb-6">
          {/* Animated rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 border-4 border-emerald-200 rounded-full animate-ping"></div>
            <div
              className="absolute w-16 h-16 border-4 border-emerald-300 rounded-full animate-ping"
              style={{ animationDelay: "0.2s" }}
            ></div>
            <div
              className="absolute w-12 h-12 border-4 border-emerald-400 rounded-full animate-ping"
              style={{ animationDelay: "0.4s" }}
            ></div>
          </div>

          {/* Success checkmark */}
          <div className="relative z-10 w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto animate-bounce">
            <CheckCircleIcon className="w-10 h-10 text-white" />
          </div>

          {/* Sparkles */}
          <div className="absolute -top-2 -right-2 text-yellow-400 animate-pulse">
            <SparklesIcon className="w-6 h-6" />
          </div>
          <div
            className="absolute -bottom-2 -left-2 text-yellow-400 animate-pulse"
            style={{ animationDelay: "0.3s" }}
          >
            <SparklesIcon className="w-4 h-4" />
          </div>
          <div
            className="absolute top-1/2 -right-4 text-yellow-400 animate-pulse"
            style={{ animationDelay: "0.6s" }}
          >
            <SparklesIcon className="w-3 h-3" />
          </div>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-2">
          {successMessage}
        </h3>
        <p className="text-slate-600 text-sm">Action completed successfully</p>
      </div>
    </div>
  );

  // Processing Animation Component
  const ProcessingAnimation = () => (
    <div className="absolute inset-0 bg-white/95 flex items-center justify-center z-40 rounded-lg">
      <div className="text-center">
        <div className="relative mb-4">
          <div className="w-16 h-16 border-4 border-indigo-200 rounded-full animate-spin border-t-indigo-600 mx-auto"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            {processingAction === "checked-in" ? (
              <CheckCircleIcon className="w-6 h-6 text-indigo-600 animate-pulse" />
            ) : (
              <XIcon className="w-6 h-6 text-red-600 animate-pulse" />
            )}
          </div>
        </div>
        <p className="text-slate-700 font-medium">
          {processingAction === "checked-in"
            ? "Processing Check-in..."
            : "Marking as No-Show..."}
        </p>
        <p className="text-slate-500 text-sm mt-1">Please wait a moment</p>
      </div>
    </div>
  );

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent
          className={cn(
            "max-w-4xl max-h-[90vh] overflow-y-auto relative",
            "fixed left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%]",
            "w-[95vw] sm:w-[90vw] md:w-[85vw] lg:w-[80vw]",
            showReschedule && "max-w-5xl lg:w-[90vw]"
          )}
        >
          {/* Processing Overlay */}
          {isProcessing && <ProcessingAnimation />}
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {showReschedule && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleRescheduleBack}
                    className="h-8 w-8 p-0"
                  >
                    <ArrowLeftIcon className="w-4 h-4" />
                  </Button>
                )}
                <span>
                  {showReschedule
                    ? "Reschedule Appointment"
                    : "Appointment Details"}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                {!isEditing ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleEdit}
                    className="h-8"
                  >
                    <EditIcon className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                ) : (
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCancel}
                      className="h-8"
                    >
                      <XIcon className="w-4 h-4 mr-1" />
                      Cancel
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleSave}
                      className="h-8 bg-indigo-600 hover:bg-indigo-700"
                    >
                      <SaveIcon className="w-4 h-4 mr-1" />
                      Save
                    </Button>
                  </div>
                )}
              </div>
            </DialogTitle>
          </DialogHeader>

          {showReschedule ? (
            /* Reschedule View */
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="flex items-center space-x-2 mb-2">
                  <CalendarIcon className="w-5 h-5 text-blue-600" />

                  <h3 className="font-semibold text-blue-900">
                    Rescheduling Appointment
                  </h3>
                </div>
                <p className="text-blue-700 text-sm">
                  Select a new time slot for{" "}
                  <strong>{appointment?.member.name}</strong>
                  's {appointment?.service} appointment.
                </p>
              </div>

              <div className="space-y-4">
                <BookingAvailabilityCalendar
                  selectedService={{
                    id: "service_001",
                    title: appointment?.service || "",
                    category: "spa",
                    duration: appointment?.duration || 60,
                    price: appointment?.price || 85,
                    discountPrice: appointment?.price || 85,
                  }}
                  onTimeSlotSelect={handleTimeSlotSelect}
                />
              </div>
            </div>
          ) : (
            /* Normal Appointment Details View */
            <div className="space-y-6">
              {/* Member Information */}
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={currentAppointment.member.avatar}
                    alt={currentAppointment.member.name}
                    className="w-16 h-16 rounded-full border-2 border-white shadow-sm"
                  />

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-900">
                      {currentAppointment.member.name}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-slate-600 mt-1">
                      {currentAppointment.member.email && (
                        <div className="flex items-center space-x-1">
                          <MailIcon className="w-4 h-4" />

                          <span>{currentAppointment.member.email}</span>
                        </div>
                      )}
                      {currentAppointment.member.phone && (
                        <div className="flex items-center space-x-1">
                          <PhoneIcon className="w-4 h-4" />

                          <span>{currentAppointment.member.phone}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge
                      className={cn(
                        "px-3 py-1",
                        statusConfig[currentAppointment.status].className
                      )}
                    >
                      <div
                        className={cn(
                          "w-2 h-2 rounded-full mr-2",
                          statusConfig[currentAppointment.status].dotColor
                        )}
                      />

                      {statusConfig[currentAppointment.status].label}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Appointment Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-slate-700">
                      Service
                    </Label>
                    {isChangingService ? (
                      <div className="mt-1 space-y-2">
                        <div className="text-sm text-slate-600 mb-2">
                          Select new service:
                        </div>
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                          {mockServices.map((service) => (
                            <div
                              key={service.id}
                              onClick={() => handleServiceSelect(service)}
                              className="p-3 border border-slate-200 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 cursor-pointer transition-colors"
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="font-medium text-slate-900">
                                    {service.name}
                                  </div>
                                  <div className="text-sm text-slate-600">
                                    {service.duration}min •{" "}
                                    {service.practitioner}
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="font-semibold text-slate-900">
                                    ${service.price}
                                  </div>
                                  {appointment && (
                                    <div className="text-xs text-slate-500">
                                      {service.price > (appointment.price || 0)
                                        ? "+"
                                        : ""}
                                      $
                                      {(
                                        service.price - (appointment.price || 0)
                                      ).toFixed(2)}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setIsChangingService(false)}
                          className="w-full"
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <div className="mt-1 flex items-center justify-between">
                        <div className="text-slate-900 font-medium">
                          {currentAppointment.service}
                        </div>
                        {!isEditing && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={handleServiceChange}
                            className="h-6 px-2 text-xs text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                          >
                            <EditIcon className="w-3 h-3 mr-1" />
                            Edit
                          </Button>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-slate-700">
                      Time
                    </Label>
                    <div className="mt-1 flex items-center space-x-2 text-slate-900">
                      <ClockIcon className="w-4 h-4 text-slate-500" />

                      <span className="font-medium">
                        {currentAppointment.time}
                      </span>
                      <span className="text-slate-500">
                        ({currentAppointment.duration} minutes)
                      </span>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-slate-700">
                      Practitioner
                    </Label>
                    <div className="mt-1 flex items-center space-x-2 text-slate-900">
                      <UserIcon className="w-4 h-4 text-slate-500" />

                      <span className="font-medium">
                        {currentAppointment.practitioner}
                      </span>
                    </div>
                  </div>

                  {currentAppointment.room && (
                    <div>
                      <Label className="text-sm font-medium text-slate-700">
                        Room
                      </Label>
                      <div className="mt-1 flex items-center space-x-2 text-slate-900">
                        <MapPinIcon className="w-4 h-4 text-slate-500" />

                        <span className="font-medium">
                          {currentAppointment.room}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-slate-700">
                      Status
                    </Label>
                    {isEditing ? (
                      <Select
                        value={currentAppointment.status}
                        onValueChange={(value) =>
                          setEditedAppointment({
                            ...currentAppointment,
                            status: value as any,
                          })
                        }
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="confirmed">Confirmed</SelectItem>
                          <SelectItem value="not-confirmed">
                            Not Confirmed
                          </SelectItem>
                          <SelectItem value="checked-in">Checked In</SelectItem>
                          <SelectItem value="no-show">No Show</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="mt-1">
                        <Badge
                          className={cn(
                            "px-3 py-1",
                            statusConfig[currentAppointment.status].className
                          )}
                        >
                          {statusConfig[currentAppointment.status].label}
                        </Badge>
                      </div>
                    )}
                  </div>

                  {currentAppointment.price && (
                    <div>
                      <Label className="text-sm font-medium text-slate-700">
                        Price
                      </Label>
                      <div className="mt-1 text-slate-900 font-medium">
                        ${currentAppointment.price}
                      </div>
                    </div>
                  )}

                  <div>
                    <Label className="text-sm font-medium text-slate-700">
                      Duration
                    </Label>
                    {isEditing ? (
                      <div className="mt-1 flex items-center space-x-2">
                        <Input
                          type="number"
                          value={currentAppointment.duration}
                          onChange={(e) =>
                            setEditedAppointment({
                              ...currentAppointment,
                              duration: parseInt(e.target.value) || 0,
                            })
                          }
                          className="w-20"
                          min="15"
                          max="180"
                          step="15"
                        />

                        <span className="text-slate-500">minutes</span>
                      </div>
                    ) : (
                      <div className="mt-1 text-slate-900 font-medium">
                        {currentAppointment.duration} minutes
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Price Difference Alert */}
              {priceDifference !== 0 && (
                <div
                  className={cn(
                    "rounded-lg p-4 border",
                    priceDifference > 0
                      ? "bg-amber-50 border-amber-200"
                      : "bg-emerald-50 border-emerald-200"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4
                        className={cn(
                          "font-semibold",
                          priceDifference > 0
                            ? "text-amber-900"
                            : "text-emerald-900"
                        )}
                      >
                        {priceDifference > 0
                          ? "Outstanding Balance"
                          : "Credit Available"}
                      </h4>
                      <p
                        className={cn(
                          "text-sm mt-1",
                          priceDifference > 0
                            ? "text-amber-700"
                            : "text-emerald-700"
                        )}
                      >
                        Service change{" "}
                        {priceDifference > 0
                          ? "requires additional payment"
                          : "creates account credit"}{" "}
                        of ${Math.abs(priceDifference).toFixed(2)}
                      </p>
                    </div>
                    {priceDifference < 0 && (
                      <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">
                        Credit applied
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              {/* Add-ons Section - Always Visible */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 mb-3">
                  <ShoppingBagIcon className="w-5 h-5 text-indigo-600" />

                  <h4 className="font-semibold text-slate-900">
                    Add-ons & Enhancements
                  </h4>
                </div>

                {/* Tab Navigation */}
                <div className="flex space-x-1 bg-slate-100 rounded-lg p-1">
                  <button
                    onClick={() => setActiveAddOnTab("ai")}
                    className={cn(
                      "flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                      activeAddOnTab === "ai"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    )}
                  >
                    <SparklesIcon className="w-4 h-4 mr-1 inline" />
                    AI Recommendations
                    {aiOpportunities.length > 0 && (
                      <Badge variant="secondary" className="ml-2 text-xs">
                        {aiOpportunities.length}
                      </Badge>
                    )}
                  </button>
                  <button
                    onClick={() => setActiveAddOnTab("manual")}
                    className={cn(
                      "flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                      activeAddOnTab === "manual"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    )}
                  >
                    <PlusIcon className="w-4 h-4 mr-1 inline" />
                    Manual Add-on
                    <Badge variant="secondary" className="ml-2 text-xs">
                      {manualAddOns.length}
                    </Badge>
                  </button>
                </div>

                {/* Tab Content */}
                <div className="min-h-[200px]">
                  {activeAddOnTab === "ai" ? (
                    /* AI Recommendations Tab */
                    <div className="space-y-3">
                      {aiOpportunities.length > 0 ? (
                        aiOpportunities.map((opportunity) => {
                          const IconComponent = getOpportunityIcon(
                            opportunity.icon
                          );
                          return (
                            <div
                              key={opportunity.id}
                              className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 border border-purple-200 hover:shadow-md transition-shadow"
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex items-start space-x-3 flex-1">
                                  <div className="flex-shrink-0">
                                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                                      <IconComponent className="w-4 h-4 text-purple-600" />
                                    </div>
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center space-x-2 mb-1">
                                      <h5 className="font-semibold text-slate-900 text-sm">
                                        {opportunity.title}
                                      </h5>
                                      <Badge
                                        variant="outline"
                                        className="text-xs bg-white border-purple-200 text-purple-700"
                                      >
                                        {opportunity.type}
                                      </Badge>
                                      <div className="flex items-center space-x-1">
                                        <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                                        <span className="text-xs text-emerald-600 font-medium">
                                          {opportunity.confidence}% match
                                        </span>
                                      </div>
                                    </div>
                                    <p className="text-sm text-slate-700 mb-2">
                                      {opportunity.description}
                                    </p>
                                    <div className="text-xs text-slate-600 mb-3">
                                      <strong>Why:</strong>{" "}
                                      {opportunity.reasoning}
                                    </div>
                                    {opportunity.benefits && (
                                      <div className="flex flex-wrap gap-1 mb-3">
                                        {opportunity.benefits
                                          .slice(0, 2)
                                          .map((benefit, idx) => (
                                            <span
                                              key={idx}
                                              className="text-xs bg-white px-2 py-1 rounded-full text-slate-600 border border-slate-200"
                                            >
                                              {benefit}
                                            </span>
                                          ))}
                                        {opportunity.benefits.length > 2 && (
                                          <span className="text-xs text-slate-500">
                                            +{opportunity.benefits.length - 2}{" "}
                                            more
                                          </span>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                </div>
                                <div className="flex flex-col items-end space-y-2 ml-4">
                                  <div className="text-right">
                                    <div className="font-semibold text-slate-900">
                                      ${opportunity.price}
                                      {opportunity.originalPrice && (
                                        <span className="text-sm text-slate-500 line-through ml-1">
                                          ${opportunity.originalPrice}
                                        </span>
                                      )}
                                    </div>
                                    {opportunity.timeframe && (
                                      <div className="text-xs text-slate-600">
                                        {opportunity.timeframe}
                                      </div>
                                    )}
                                  </div>
                                  <Button
                                    size="sm"
                                    onClick={() =>
                                      handleAddToBooking(opportunity)
                                    }
                                    className="bg-purple-600 hover:bg-purple-700 text-white h-8 px-3"
                                  >
                                    Add to Booking
                                  </Button>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="text-center py-8 text-slate-500">
                          <SparklesIcon className="w-12 h-12 mx-auto mb-3 text-slate-300" />

                          <p className="text-sm">
                            No AI recommendations available for this
                            appointment.
                          </p>
                          <p className="text-xs mt-1">
                            Try the Manual Add-on tab to browse available
                            options.
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Manual Add-on Tab */
                    <div className="space-y-4">
                      {/* Search Input */}
                      <div className="relative">
                        <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

                        <Input
                          placeholder="Search add-ons, services, products..."
                          value={manualSearchQuery}
                          onChange={(e) => setManualSearchQuery(e.target.value)}
                          className="pl-10"
                        />
                      </div>

                      {/* Manual Add-ons List */}
                      <div className="space-y-2">
                        {filteredManualAddOns.length > 0 ? (
                          filteredManualAddOns.map((addOn) => (
                            <div
                              key={addOn.id}
                              className="bg-white rounded-lg p-3 border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all"
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <h6 className="font-medium text-slate-900 text-sm">
                                      {addOn.name}
                                    </h6>
                                    <Badge
                                      variant="outline"
                                      className="text-xs"
                                    >
                                      {addOn.category}
                                    </Badge>
                                    {addOn.duration && (
                                      <span className="text-xs text-slate-500">
                                        {addOn.duration}min
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-slate-600 mb-2">
                                    {addOn.description}
                                  </p>
                                  <div className="flex flex-wrap gap-1">
                                    {addOn.tags.slice(0, 3).map((tag, idx) => (
                                      <span
                                        key={idx}
                                        className="inline-flex items-center text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full"
                                      >
                                        <TagIcon className="w-2.5 h-2.5 mr-1" />

                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <div className="flex items-center space-x-3 ml-4">
                                  <div className="text-right">
                                    <div className="font-semibold text-slate-900">
                                      ${addOn.price}
                                      {addOn.originalPrice && (
                                        <span className="text-sm text-slate-500 line-through ml-1">
                                          ${addOn.originalPrice}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  <Button
                                    size="sm"
                                    onClick={() =>
                                      handleManualAddOnSelect(addOn)
                                    }
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white h-7 px-2 text-xs"
                                  >
                                    Add to Booking
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-8 text-slate-500">
                            <SearchIcon className="w-12 h-12 mx-auto mb-3 text-slate-300" />

                            <p className="text-sm">
                              {manualSearchQuery.trim()
                                ? `No add-ons found for "${manualSearchQuery}"`
                                : "No eligible add-ons available for this service."}
                            </p>
                            {manualSearchQuery.trim() && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setManualSearchQuery("")}
                                className="mt-2 text-xs"
                              >
                                Clear search
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Therapist Availability - Condensed */}
              {therapistAvailability && (
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {therapistAvailability.canExtend ? (
                        <CheckCircleIcon className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <AlertCircleIcon className="w-4 h-4 text-amber-600" />
                      )}
                      <span className="text-sm font-medium text-slate-900">
                        {therapistAvailability.canExtend
                          ? `${therapistAvailability.availableMinutes}min available`
                          : "Limited time after"}
                      </span>
                    </div>

                    {isEditing && therapistAvailability.canExtend && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleExtendAppointment}
                        className="h-7 px-2 text-xs"
                      >
                        <TrendingUpIcon className="w-3 h-3 mr-1" />
                        Extend +30min
                      </Button>
                    )}
                  </div>
                </div>
              )}

              {/* Notes */}
              <div>
                <Label className="text-sm font-medium text-slate-700">
                  Notes
                </Label>
                {isEditing ? (
                  <Textarea
                    value={currentAppointment.notes || ""}
                    onChange={(e) =>
                      setEditedAppointment({
                        ...currentAppointment,
                        notes: e.target.value,
                      })
                    }
                    placeholder="Add any special notes or requirements..."
                    className="mt-1"
                    rows={3}
                  />
                ) : (
                  <div className="mt-1 text-slate-700 min-h-[60px] p-3 bg-slate-50 rounded-md">
                    {currentAppointment.notes || "No notes added"}
                  </div>
                )}
              </div>

              {/* Timing Adjustment Section */}
              {showTimingAdjustment &&
                pendingTimingItems.length > 0 &&
                appointment && (
                  <AppointmentTimingAdjuster
                    appointment={appointment}
                    addedItems={pendingTimingItems}
                    onTimingUpdate={handleTimingUpdate}
                    onConflictResolution={handleConflictResolution}
                  />
                )}

              {/* Outstanding Balance Section */}
              <AppointmentOutstandingBalance
                unpaidItems={appointment?.unpaidItems || []}
                onCheckout={handleOutstandingBalanceCheckout}
              />

              {/* Additional Items Alert (for newly added items) */}
              {addedItems.length > 0 && (
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-blue-900">
                        New Items Added
                      </h4>
                      <p className="text-sm text-blue-700 mt-1">
                        {addedItems.length} new item
                        {addedItems.length > 1 ? "s" : ""} • Total: $
                        {addedItems
                          .reduce((sum, item) => sum + item.final_price, 0)
                          .toFixed(2)}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      onClick={handleShowCheckout}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Checkout
                    </Button>
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              {!isEditing && (
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleStatusChange("checked-in")}
                    disabled={
                      currentAppointment.status === "checked-in" || isProcessing
                    }
                    className={cn(
                      "bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-700 transition-all",
                      processingAction === "checked-in" && "animate-pulse"
                    )}
                  >
                    <CheckCircleIcon className="w-4 h-4 mr-1" />

                    {processingAction === "checked-in"
                      ? "Processing..."
                      : "Check In"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleStatusChange("no-show")}
                    disabled={
                      currentAppointment.status === "no-show" || isProcessing
                    }
                    className={cn(
                      "bg-red-50 hover:bg-red-100 border-red-200 text-red-700 transition-all",
                      processingAction === "no-show" && "animate-pulse"
                    )}
                  >
                    <XIcon className="w-4 h-4 mr-1" />

                    {processingAction === "no-show"
                      ? "Processing..."
                      : "Mark No-Show"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleReschedule}
                    disabled={isProcessing}
                    className="bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700"
                  >
                    <CalendarIcon className="w-4 h-4 mr-1" />
                    Reschedule
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Payment Options Modal */}
      {showPaymentOptions && selectedAddOn && (
        <Dialog
          open={showPaymentOptions}
          onOpenChange={() => setShowPaymentOptions(false)}
        >
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Payment Options</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-lg p-4">
                <h4 className="font-semibold text-slate-900">
                  {selectedAddOn.title}
                </h4>
                <p className="text-sm text-slate-600 mt-1">
                  {selectedAddOn.description}
                </p>
                <div className="text-lg font-bold text-slate-900 mt-2">
                  ${selectedAddOn.price.toFixed(2)}
                  {selectedAddOn.originalPrice && (
                    <span className="text-sm text-slate-500 line-through ml-2">
                      ${selectedAddOn.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Button
                  onClick={handlePayNow}
                  className="w-full bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700"
                >
                  Checkout
                </Button>
                <Button
                  onClick={handlePayLater}
                  variant="outline"
                  className="w-full"
                >
                  📋 Add to Booking (Pay Later)
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Checkout Modal */}
      {showCheckout && (
        <EnhancedCheckoutModal
          isOpen={showCheckout}
          onClose={() => setShowCheckout(false)}
          bookingId={appointment?.id}
          lineItems={
            addedItems.length > 0 ? addedItems : appointment?.unpaidItems || []
          }
          member={{
            id: appointment?.member.id || "",
            name: appointment?.member.name || "",
            email: appointment?.member.email,
            phone: appointment?.member.phone,
            creditBalance: 0,
            savedCards: [],
          }}
          onPaymentComplete={handleCheckoutComplete}
          title={
            addedItems.length > 0
              ? "Add-on Payment"
              : "Outstanding Balance Payment"
          }
          context="booking"
          canChargeToAccount={true}
          canApplyDiscounts={true}
          canUseManualEntry={false}
        />
      )}

      {/* Success Animation Overlay */}
      {showSuccessAnimation && <SuccessAnimation />}
    </>
  );
}
