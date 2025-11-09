import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertCircleIcon,
  CheckCircleIcon,
  MoreVerticalIcon,
  CalendarIcon,
  EditIcon,
  PlusIcon,
  XIcon,
  EyeOffIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import AppointmentDetailModal from "@/ui/components/appointment-detail-modal";
import ChangeTreatmentModal from "@/ui/components/change-treatment-modal";
import { LineItem } from "@/ui/data/booking-data";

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
  balanceDue?: number;
  prepaidAmount?: number;
  servicePrice?: number;
}

interface FrontDeskArrivalsProps {
  appointments: Appointment[];
  onSendReminder?: (appointmentId: string) => void;
  onMemberClick?: (memberId: string) => void;
  onAppointmentUpdate?: (appointment: Appointment) => void;
  onStatusChange?: (appointmentId: string, status: string) => void;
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

export default function FrontDeskArrivals({
  appointments,
  onSendReminder,
  onMemberClick,
  onAppointmentUpdate,
  onStatusChange,
  className,
}: FrontDeskArrivalsProps) {
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isChangeTreatmentOpen, setIsChangeTreatmentOpen] = useState(false);
  const [changeTreatmentAppointment, setChangeTreatmentAppointment] =
    useState<Appointment | null>(null);

  // Filter for arrivals (not checked in yet)
  const arrivals = appointments.filter(
    (apt) =>
      apt.status === "scheduled" ||
      apt.status === "confirmed" ||
      apt.status === "not-confirmed"
  );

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
    console.log("Arrivals: Saving updated appointment:", updatedAppointment);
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

  const handleActionsClick = (
    appointment: Appointment,
    action: string,
    event: React.MouseEvent
  ) => {
    event.stopPropagation();

    switch (action) {
      case "check-in":
        handleStatusChange(appointment.id, "checked-in");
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
      case "cancel":
        handleStatusChange(appointment.id, "cancelled");
        break;
      case "no-show":
        handleStatusChange(appointment.id, "no-show");
        break;
    }
  };

  const hasOutstandingBalance = (appointment: Appointment) => {
    return appointment.unpaidItems && appointment.unpaidItems.length > 0;
  };

  // Count appointments with unpaid items
  const appointmentsWithUnpaidItems = arrivals.filter(
    (apt) => apt.unpaidItems && apt.unpaidItems.length > 0
  );

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold theme-text-primary">
            Upcoming Appointments
          </h3>
          {appointmentsWithUnpaidItems.length > 0 && (
            <div className="flex items-center space-x-2 mt-1">
              <AlertCircleIcon className="w-4 h-4 text-amber-600" />

              <span className="text-sm text-amber-700 font-medium">
                {appointmentsWithUnpaidItems.length} appointment
                {appointmentsWithUnpaidItems.length > 1 ? "s" : ""} with unpaid
                items
              </span>
            </div>
          )}
        </div>
        <div className="text-right">
          <div className="text-sm text-slate-500">
            {arrivals.length} arrivals today
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/60">
        <div className="space-y-3 p-4">
          {arrivals.map((appointment, index) => (
            <div
              key={appointment.id}
              className={cn(
                "p-4 border border-slate-200/60 rounded-xl transition-all duration-200 hover:bg-slate-50/50 hover:border-slate-300/60 cursor-pointer",
                "animate-in slide-in-from-left fade-in",
                appointment.isRisky && "bg-slate-50/30 border-slate-200/60"
              )}
              style={{
                animationDelay: `${index * 50}ms`,
                animationDuration: "400ms",
                animationFillMode: "both",
              }}
              onClick={() => handleAppointmentClick(appointment)}
            >
              <div className="grid grid-cols-12 gap-4 items-center">
                {/* Time & Duration Column */}
                <div className="col-span-2">
                  <div className="text-[.75rem] font-semibold text-slate-900">
                    {appointment.time}
                  </div>
                  <div className="text-[.625rem] text-slate-500">
                    {appointment.duration}min
                  </div>
                </div>

                {/* Member Info Column */}
                <div className="col-span-7 flex items-center space-x-3">
                  <button
                    onClick={(e) => handleMemberClick(appointment.member.id, e)}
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
                      <div className="text-sm font-bold text-slate-900">
                        {appointment.member.name}
                      </div>
                      <div className="text-[.75rem] text-slate-600">
                        {appointment.service} • {appointment.practitioner}
                      </div>
                      {hasOutstandingBalance(appointment) && (
                        <div className="text-xs text-amber-600 font-medium mt-1">
                          Outstanding balance
                        </div>
                      )}
                    </button>
                  </div>
                </div>

                {/* Status & Actions Column */}
                <div className="col-span-3 flex flex-col gap-3 items-center justify-end space-x-2">
                  {/* Status Badge */}
                  <Badge
                    className={cn(
                      "px-3 w-30 py-1 text-xs font-medium border",
                      statusConfig[appointment.status].className
                    )}
                  >
                    <div
                      className={cn(
                        "w-2 h-2 rounded-full mr-2 flex-shrink-0",
                        statusConfig[appointment.status].dotColor
                      )}
                    />

                    {statusConfig[appointment.status].label}
                  </Badge>

                  {/* Actions Dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-9 w-30 px-3 text-xs font-medium bg-white hover:bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-900"
                      >
                        Actions
                        <MoreVerticalIcon className="w-3 h-3 ml-1" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem
                        onClick={(e) =>
                          handleActionsClick(appointment, "check-in", e)
                        }
                      >
                        <CheckCircleIcon className="w-4 h-4 mr-2" />
                        Check in
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={(e) =>
                          handleActionsClick(appointment, "details", e)
                        }
                      >
                        <EditIcon className="w-4 h-4 mr-2" />
                        Open details
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={(e) =>
                          handleActionsClick(appointment, "change-treatment", e)
                        }
                      >
                        <CalendarIcon className="w-4 h-4 mr-2" />
                        Change treatment
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={(e) =>
                          handleActionsClick(appointment, "add-addon", e)
                        }
                      >
                        <PlusIcon className="w-4 h-4 mr-2" />
                        Add add-on / product
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={(e) =>
                          handleActionsClick(appointment, "cancel", e)
                        }
                        className="text-red-600"
                      >
                        <XIcon className="w-4 h-4 mr-2" />
                        Cancel appointment
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={(e) =>
                          handleActionsClick(appointment, "no-show", e)
                        }
                        className="text-red-600"
                      >
                        <EyeOffIcon className="w-4 h-4 mr-2" />
                        Mark no-show
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          ))}

          {arrivals.length === 0 && (
            <div className="text-center py-8 text-slate-500">
              <div className="text-sm">No upcoming appointments</div>
            </div>
          )}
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

      {/* Change Treatment Modal */}
      <ChangeTreatmentModal
        isOpen={isChangeTreatmentOpen}
        onClose={handleChangeTreatmentClose}
        appointment={changeTreatmentAppointment}
        onTreatmentChange={handleTreatmentChange}
      />
    </div>
  );
}
