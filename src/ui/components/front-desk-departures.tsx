import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CreditCardIcon,
  MoreVerticalIcon,
  CalendarIcon,
  EditIcon,
  PlusIcon,
  CheckCircleIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import AppointmentDetailModal from "@/ui/components/appointment-detail-modal";
import EnhancedCheckoutModal from "@/ui/components/enhanced-checkout-modal";
import ChangeTreatmentModal from "@/ui/components/change-treatment-modal";
import TipOnlyModal from "@/ui/components/tip-only-modal";
import { LineItem } from "@/ui/data/booking-data";
import { addTipTransaction } from "@/ui/data/tip-tracking-data";

interface Member {
  name: string;
  avatar: string;
  id: string;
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
  unpaidItems?: LineItem[];
  paidItems?: LineItem[];
  balanceDue?: number;
  prepaidAmount?: number;
  servicePrice?: number;
}

interface FrontDeskDeparturesProps {
  appointments: Appointment[];
  onMemberClick?: (memberId: string) => void;
  onAppointmentUpdate?: (appointment: Appointment) => void;
  onStatusChange?: (appointmentId: string, status: string) => void;
  onCheckout?: (appointmentId: string, paymentDetails: any) => void;
  className?: string;
}

const statusConfig = {
  "checked-in": {
    label: "Checked In",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dotColor: "bg-emerald-500",
  },
};

export default function FrontDeskDepartures({
  appointments,
  onMemberClick,
  onAppointmentUpdate,
  onStatusChange,
  onCheckout,
  className,
}: FrontDeskDeparturesProps) {
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutAppointment, setCheckoutAppointment] =
    useState<Appointment | null>(null);
  const [isChangeTreatmentOpen, setIsChangeTreatmentOpen] = useState(false);
  const [changeTreatmentAppointment, setChangeTreatmentAppointment] =
    useState<Appointment | null>(null);
  const [showTipModal, setShowTipModal] = useState(false);
  const [tipAppointment, setTipAppointment] = useState<Appointment | null>(
    null
  );

  // Filter for departures (checked in but not completed)
  const departures = appointments.filter((apt) => apt.status === "checked-in");

  const handleMemberClick = (memberId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    if (onMemberClick) {
      onMemberClick(memberId);
    }
  };

  const handleAppointmentClick = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedAppointment(null);
  };

  const handleChangeTreatmentClose = () => {
    setIsChangeTreatmentOpen(false);
    setChangeTreatmentAppointment(null);
  };

  const handleTreatmentChange = (
    updatedAppointment: Appointment,
    newService: any,
    newSlot?: any
  ) => {
    if (onAppointmentUpdate) {
      onAppointmentUpdate(updatedAppointment);
    }
    handleChangeTreatmentClose();
  };

  const handleAppointmentSave = (updatedAppointment: Appointment) => {
    console.log("Departures: Saving updated appointment:", updatedAppointment);
    if (onAppointmentUpdate) {
      onAppointmentUpdate(updatedAppointment);
    }
    handleModalClose();
  };

  const handleStatusChange = (appointmentId: string, status: string) => {
    if (onStatusChange) {
      onStatusChange(appointmentId, status);
    }
  };

  const handleCheckout = (appointment: Appointment) => {
    // Check if there's an outstanding balance
    const hasBalance = hasOutstandingBalance(appointment);

    if (!hasBalance) {
      // No outstanding balance - complete immediately
      if (onCheckout) {
        onCheckout(appointment.id, {
          paymentMethod: "none",
          paymentDetails: {},
          paidItems: [],
          totalPaid: 0,
          receiptOptions: {
            email: true,
            sms: false,
            print: false,
          },
        });
      }
    } else {
      // Outstanding balance - open checkout modal
      setCheckoutAppointment(appointment);
      setShowCheckout(true);
    }
  };

  const handleAddTip = (appointment: Appointment) => {
    setTipAppointment(appointment);
    setShowTipModal(true);
  };

  const handleActionsClick = (
    appointment: Appointment,
    action: string,
    event: React.MouseEvent
  ) => {
    event.stopPropagation();

    switch (action) {
      case "checkout":
        handleCheckout(appointment);
        break;
      case "details":
        handleAppointmentClick(appointment);
        break;
      case "change-treatment":
        setChangeTreatmentAppointment(appointment);
        setIsChangeTreatmentOpen(true);
        break;
      case "add-addon":
        setSelectedAppointment({ ...appointment, _changeMode: "addon" });
        setIsModalOpen(true);
        break;
      case "add-tip":
        handleAddTip(appointment);
        break;
    }
  };

  const hasOutstandingBalance = (appointment: Appointment) => {
    return appointment.unpaidItems && appointment.unpaidItems.length > 0;
  };

  const handlePaymentComplete = (paymentDetails: any) => {
    if (onCheckout && checkoutAppointment) {
      onCheckout(checkoutAppointment.id, paymentDetails);
    }
    setShowCheckout(false);
    setCheckoutAppointment(null);
  };

  const handleTipComplete = (tipDetails: any) => {
    if (tipAppointment) {
      // Track the tip transaction
      addTipTransaction({
        practitioner_name: tipDetails.tipPractitioner,
        booking_id: tipAppointment.id,
        member_id: tipAppointment.member.id,
        member_name: tipAppointment.member.name,
        service_name: tipAppointment.service,
        tip_amount: tipDetails.tipAmount,
        payment_method: tipDetails.paymentMethod,
        payment_details: tipDetails.paymentDetails,
        receipt_sent: tipDetails.receiptOptions,
      });

      // Notify parent component if needed
      if (onCheckout) {
        onCheckout(tipAppointment.id, {
          ...tipDetails,
          type: "tip_only",
        });
      }
    }
    setShowTipModal(false);
    setTipAppointment(null);
  };

  const hasTipEligibleServices = (appointment: Appointment) => {
    return (
      appointment.paidItems &&
      appointment.paidItems.some(
        (item) =>
          item.is_tip_eligible !== false &&
          item.practitioner &&
          (item.kind === "service" || item.kind === "add_on")
      )
    );
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Sticky Container */}
      <div className="sticky top-[calc(var(--app-header-height,64px)+16px)] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold theme-text-primary">
              Upcoming Departures
            </h3>
            <div className="text-sm text-slate-500 mt-1">
              Checked in, awaiting checkout
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-500">
              {departures.length} departures
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/60">
          <div className="space-y-3 p-4 max-h-[calc(100vh-200px)] overflow-y-auto">
            {departures.map((appointment, index) => (
              <div
                key={appointment.id}
                className={cn(
                  "p-4 border border-slate-200/60 rounded-xl transition-all duration-200 hover:bg-slate-50/50 hover:border-slate-300/60 cursor-pointer",
                  "animate-in slide-in-from-right fade-in"
                )}
                style={{
                  animationDelay: `${index * 50}ms`,
                  animationDuration: "400ms",
                  animationFillMode: "both",
                }}
                onClick={() => handleAppointmentClick(appointment)}
              >
                <div className="space-y-3">
                  {/* Time & Member Info */}
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={(e) =>
                        handleMemberClick(appointment.member.id, e)
                      }
                      className="relative group"
                    >
                      <img
                        src={appointment.member.avatar}
                        alt={appointment.member.name}
                        className="w-10 h-10 rounded-full border-2 border-white shadow-sm group-hover:shadow-md transition-shadow"
                      />
                    </button>

                    <div className="flex-1">
                      <button
                        onClick={(e) =>
                          handleMemberClick(appointment.member.id, e)
                        }
                        className="text-left hover:text-indigo-600 transition-colors w-full"
                      >
                        <div className="font-bold text-slate-900">
                          {appointment.member.name}
                        </div>
                        <div className="text-sm text-slate-600">
                          {appointment.service} • {appointment.practitioner}
                        </div>
                        {hasOutstandingBalance(appointment) && (
                          <div className="text-xs text-amber-600 font-medium mt-1">
                            Outstanding balance
                          </div>
                        )}
                      </button>
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-semibold text-slate-900">
                        {appointment.time}
                      </div>
                      <div className="text-xs text-slate-500">
                        {appointment.duration}min
                      </div>
                    </div>
                  </div>

                  {/* Status & Actions Row */}
                  <div className="flex items-center justify-between">
                    {/* Status Badge */}
                    <Badge
                      className={cn(
                        "px-3 py-1 text-xs font-medium border",
                        statusConfig["checked-in"].className
                      )}
                    >
                      <div
                        className={cn(
                          "w-2 h-2 rounded-full mr-2",
                          statusConfig["checked-in"].dotColor
                        )}
                      />

                      {statusConfig["checked-in"].label}
                    </Badge>

                    {/* Primary Checkout Button + Actions Dropdown */}
                    <div className="flex items-center space-x-2">
                      {/* Primary Checkout Button */}
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCheckout(appointment);
                        }}
                        className={cn(
                          "h-9 px-4 text-xs font-semibold transition-all duration-200",
                          hasOutstandingBalance(appointment)
                            ? "bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white shadow-sm"
                            : "bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-sm"
                        )}
                      >
                        <CheckCircleIcon className="w-3 h-3 mr-1.5" />

                        {hasOutstandingBalance(appointment)
                          ? "Check Out"
                          : "Complete"}
                      </Button>

                      {/* Secondary Actions Dropdown */}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-9 w-9 p-0 text-slate-600 hover:text-slate-900 border-slate-200 hover:border-slate-300"
                          >
                            <MoreVerticalIcon className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem
                            onClick={(e) =>
                              handleActionsClick(appointment, "add-addon", e)
                            }
                          >
                            <PlusIcon className="w-4 h-4 mr-2" />
                            Add add-on / product
                          </DropdownMenuItem>
                          {hasTipEligibleServices(appointment) && (
                            <DropdownMenuItem
                              onClick={(e) =>
                                handleActionsClick(appointment, "add-tip", e)
                              }
                            >
                              <CreditCardIcon className="w-4 h-4 mr-2" />
                              Add tip
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem
                            onClick={(e) =>
                              handleActionsClick(
                                appointment,
                                "change-treatment",
                                e
                              )
                            }
                          >
                            <CalendarIcon className="w-4 h-4 mr-2" />
                            Change treatment
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={(e) =>
                              handleActionsClick(appointment, "details", e)
                            }
                          >
                            <EditIcon className="w-4 h-4 mr-2" />
                            Open details
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {departures.length === 0 && (
              <div className="text-center py-8 text-slate-500">
                <div className="text-sm">No checked-in appointments</div>
                <div className="text-xs text-slate-400 mt-1">
                  Appointments will appear here after check-in
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Appointment Detail Modal */}
      <AppointmentDetailModal
        appointment={selectedAppointment}
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSave={handleAppointmentSave}
        onStatusChange={handleStatusChange}
      />

      {/* Enhanced Checkout Modal */}
      <EnhancedCheckoutModal
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        bookingId={checkoutAppointment?.id}
        lineItems={checkoutAppointment?.unpaidItems || []}
        member={
          checkoutAppointment
            ? {
                id: checkoutAppointment.member.id,
                name: checkoutAppointment.member.name,
                creditBalance: 50, // In real app, get from member data
              }
            : undefined
        }
        onPaymentComplete={handlePaymentComplete}
        title="Complete Payment & Check Out"
        context="booking"
        canChargeToAccount={true}
        canApplyDiscounts={true}
      />

      {/* Change Treatment Modal */}
      <ChangeTreatmentModal
        isOpen={isChangeTreatmentOpen}
        onClose={handleChangeTreatmentClose}
        appointment={changeTreatmentAppointment}
        onTreatmentChange={handleTreatmentChange}
      />

      {/* Tip Only Modal */}
      <TipOnlyModal
        isOpen={showTipModal}
        onClose={() => setShowTipModal(false)}
        bookingId={tipAppointment?.id}
        paidItems={tipAppointment?.paidItems || []}
        member={
          tipAppointment
            ? {
                id: tipAppointment.member.id,
                name: tipAppointment.member.name,
                creditBalance: 50, // In real app, get from member data
                savedCards: [
                  {
                    id: "card_001",
                    last4: "4242",
                    brand: "Visa",
                    exp_month: 12,
                    exp_year: 2025,
                  },
                ],
              }
            : undefined
        }
        onTipComplete={handleTipComplete}
        title={`Add Tip for ${tipAppointment?.member.name}`}
      />
    </div>
  );
}
