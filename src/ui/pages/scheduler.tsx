import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  UserIcon,
  BuildingIcon,
  CalendarIcon,
  ClockIcon,
  MapPinIcon,
  PlusIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CheckIcon,
  XIcon,
} from "lucide-react";
import {
  locations,
  practitioners,
  rooms,
  todayAppointments,
  timeSlots,
  viewModes,
  appointmentStatusConfig,
  getPractitionersByLocation,
  getRoomsByLocation,
  getAppointmentsByPractitioner,
  getAppointmentsByRoom,
  calculateAppointmentPosition,
  calculateBufferPosition,
  services,
  classSessions,
  getClassSessionsByService,
  getSessionBufferTimes,
  getBufferPeriods,
  checkBufferConflict,
} from "@/ui/data/scheduler-data";
import AppointmentDetailModal from "@/ui/components/appointment-detail-modal";
import GuidedBookingModal from "@/ui/components/guided-booking-modal";
import SchedulerGroupClassCard from "@/ui/components/scheduler-group-class-card";
import SchedulerBufferBlock from "@/ui/components/scheduler-buffer-block";
import SchedulerDepartmentToggle from "@/ui/components/scheduler-department-toggle";
import {
  getFilteredPractitionersByDepartmentAndLocation,
  getFilteredRoomsByDepartmentAndLocation,
  getAppointmentsForColumnByDepartment,
  getClassSessionsForColumnByDepartment,
  getAppointmentCountsByDepartment,
  getDepartmentSummary,
} from "@/ui/data/scheduler-department-filters";

export default function Scheduler() {
  const [selectedLocation, setSelectedLocation] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"practitioner" | "room">(
    "practitioner"
  );
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedService, setSelectedService] = useState<string>("all");
  const [selectedStaff, setSelectedStaff] = useState<string>("all");
  const [selectedDepartment, setSelectedDepartment] = useState<string>("spa");
  const [selectedAppointment, setSelectedAppointment] = useState<any | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<{
    time: string;
    columnId: string;
    columnType: "practitioner" | "room";
  } | null>(null);
  const [showBookingSuccess, setShowBookingSuccess] = useState(false);

  // Filter data based on selected department and location
  const filteredPractitioners = useMemo(() => {
    return getFilteredPractitionersByDepartmentAndLocation(
      selectedDepartment,
      selectedLocation
    );
  }, [selectedDepartment, selectedLocation]);

  const filteredRooms = useMemo(() => {
    return getFilteredRoomsByDepartmentAndLocation(
      selectedDepartment,
      selectedLocation
    );
  }, [selectedDepartment, selectedLocation]);

  // Get appointment counts by department for the toggle
  const appointmentCounts = useMemo(() => {
    return getAppointmentCountsByDepartment();
  }, []);

  // Get department summary for today's summary section
  const departmentSummary = useMemo(() => {
    return getDepartmentSummary(selectedDepartment);
  }, [selectedDepartment]);

  // Get appointments for current view filtered by department
  const getAppointmentsForColumn = (columnId: string) => {
    return getAppointmentsForColumnByDepartment(
      columnId,
      viewMode,
      selectedDepartment
    );
  };

  // Get group class sessions for current view filtered by department
  const getClassSessionsForColumn = (columnId: string) => {
    return getClassSessionsForColumnByDepartment(
      columnId,
      viewMode,
      selectedDepartment,
      selectedDate,
      selectedLocation
    );
  };

  // Get buffer periods for current view
  const getBufferPeriodsForColumn = (columnId: string) => {
    const today = selectedDate.toISOString().split("T")[0];
    const practitionerId = viewMode === "practitioner" ? columnId : undefined;
    const roomId = viewMode === "room" ? columnId : undefined;

    return getBufferPeriods(today, practitionerId, roomId);
  };

  // Check if a time slot is blocked by buffer
  const isTimeSlotBlocked = (time: string, columnId: string) => {
    const endTime = calculateEndTime(time, 30); // Check for 30-minute slot
    const practitionerId = viewMode === "practitioner" ? columnId : undefined;
    const roomId = viewMode === "room" ? columnId : undefined;
    const date = selectedDate.toISOString().split("T")[0];

    const conflict = checkBufferConflict(
      time,
      endTime,
      practitionerId,
      roomId,
      date
    );
    return conflict.hasConflict;
  };

  // Handle group class session click
  const handleSessionClick = (session: any) => {
    // Convert session to appointment format for the modal
    const service = services.find((s) => s.id === session.service_id);
    const modalAppointment = {
      id: session.id,
      time: session.start,
      service: service?.name || "Group Class",
      member: {
        name: "Group Class Session",
        avatar: "",
        id: "group_class",
        email: "",
        phone: "",
      },
      status: "confirmed",
      practitioner: "Instructor",
      duration: service?.duration || 60,
      isRisky: false,
      room: session.room_id,
      price: service?.price || 0,
      notes: `Group class with ${session.booked_count}/${session.capacity} enrolled`,
      sessionData: session, // Include session data for group class handling
    };
    setSelectedAppointment(modalAppointment);
    setIsModalOpen(true);
  };

  // Get columns based on view mode
  const columns =
    viewMode === "practitioner" ? filteredPractitioners : filteredRooms;

  // Format date for display
  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Navigate dates
  const navigateDate = (direction: "prev" | "next") => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + (direction === "next" ? 1 : -1));
    setSelectedDate(newDate);
  };

  // Handle appointment click
  const handleAppointmentClick = (appointment: any) => {
    // Convert scheduler appointment to modal format
    const modalAppointment = {
      id: appointment.id,
      time: appointment.startTime,
      service: appointment.serviceName,
      member: {
        name: appointment.memberName,
        avatar: appointment.memberAvatar,
        id: appointment.memberId,
        email: appointment.memberEmail,
        phone: appointment.memberPhone,
      },
      status: appointment.status,
      practitioner: appointment.practitionerName,
      duration: appointment.duration,
      isRisky: false,
      room: appointment.roomName,
      price: appointment.price,
      notes: appointment.notes,
    };
    setSelectedAppointment(modalAppointment);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedAppointment(null);
  };

  const handleAppointmentSave = (updatedAppointment: any) => {
    console.log("Appointment updated:", updatedAppointment);
    // Handle appointment update logic here
    handleModalClose();
  };

  const handleStatusChange = (appointmentId: string, status: string) => {
    console.log("Status changed:", appointmentId, status);
    // Handle status change logic here
  };

  // Handle time slot click for new booking
  const handleTimeSlotClick = (time: string, columnId: string) => {
    // Check for buffer conflicts before allowing booking
    const endTime = calculateEndTime(time, 60); // Default 60 minutes
    const practitionerId = viewMode === "practitioner" ? columnId : undefined;
    const roomId = viewMode === "room" ? columnId : undefined;
    const date = selectedDate.toISOString().split("T")[0];

    const conflict = checkBufferConflict(
      time,
      endTime,
      practitionerId,
      roomId,
      date
    );

    if (conflict.hasConflict) {
      // Show inline error message
      alert(
        `Time blocked by ${conflict.serviceName} ${conflict.bufferType} buffer`
      );
      return;
    }

    const prefillData = generatePrefillData(time, columnId, viewMode);
    setSelectedTimeSlot(prefillData);
    setIsBookingModalOpen(true);
  };

  // Helper function to calculate end time
  const calculateEndTime = (startTime: string, durationMinutes: number) => {
    const [hours, minutes] = startTime.split(":").map(Number);
    const totalMinutes = hours * 60 + minutes + durationMinutes;
    const endHours = Math.floor(totalMinutes / 60);
    const endMins = totalMinutes % 60;
    return `${endHours.toString().padStart(2, "0")}:${endMins
      .toString()
      .padStart(2, "0")}`;
  };

  // Handle New Booking button click
  const handleNewBookingClick = () => {
    const prefillData = generatePrefillData();
    setSelectedTimeSlot(prefillData);
    setIsBookingModalOpen(true);
  };

  // Generate prefill data based on scheduler context
  const generatePrefillData = (
    time?: string,
    columnId?: string,
    columnType?: "practitioner" | "room"
  ) => {
    const currentDate = selectedDate.toISOString().split("T")[0];

    // If specific time slot clicked, use that
    if (time && columnId && columnType) {
      return {
        time,
        columnId,
        columnType,
        date: currentDate,
        practitioner:
          columnType === "practitioner"
            ? columns.find((c) => c.id === columnId)?.name
            : selectedStaff !== "all"
            ? filteredPractitioners.find((p) => p.id === selectedStaff)?.name
            : undefined,
        room:
          columnType === "room"
            ? columns.find((c) => c.id === columnId)?.name
            : undefined,
        location:
          selectedLocation !== "all"
            ? locations.find((l) => l.id === selectedLocation)?.name
            : undefined,
      };
    }

    // For header New Booking button, provide smart defaults
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    // Round to next 30-minute boundary
    let nextHour = currentHour;
    let nextMinute = currentMinute <= 30 ? 30 : 0;
    if (nextMinute === 0) {
      nextHour += 1;
    }

    // Ensure within business hours (9 AM - 8 PM)
    if (nextHour < 9) {
      nextHour = 9;
      nextMinute = 0;
    } else if (nextHour >= 20) {
      // If after hours, default to 9 AM next day
      nextHour = 9;
      nextMinute = 0;
      const nextDay = new Date(selectedDate);
      nextDay.setDate(nextDay.getDate() + 1);
      return {
        time: `${nextHour.toString().padStart(2, "0")}:${nextMinute
          .toString()
          .padStart(2, "0")}`,
        date: nextDay.toISOString().split("T")[0],
        practitioner:
          selectedStaff !== "all"
            ? filteredPractitioners.find((p) => p.id === selectedStaff)?.name
            : undefined,
        location:
          selectedLocation !== "all"
            ? locations.find((l) => l.id === selectedLocation)?.name
            : undefined,
      };
    }

    return {
      time: `${nextHour.toString().padStart(2, "0")}:${nextMinute
        .toString()
        .padStart(2, "0")}`,
      date: currentDate,
      practitioner:
        selectedStaff !== "all"
          ? filteredPractitioners.find((p) => p.id === selectedStaff)?.name
          : undefined,
      location:
        selectedLocation !== "all"
          ? locations.find((l) => l.id === selectedLocation)?.name
          : undefined,
    };
  };

  // Handle booking creation with success animation and optimistic update
  const handleBookingCreate = (booking: any) => {
    console.log("New booking created:", booking);

    // Optimistic update - add booking to calendar immediately
    // In a real app, this would update your appointments state/cache

    // Show success toast notification
    setShowBookingSuccess(true);

    // Hide success animation and close modal
    setTimeout(() => {
      setShowBookingSuccess(false);
      setIsBookingModalOpen(false);
      setSelectedTimeSlot(null);
    }, 1500);

    // Here you would typically:
    // 1. Update appointments state to show the new booking on the calendar
    // 2. Refresh data from server if needed
    // 3. Send confirmation email/SMS
  };

  // No pre-selected member - let the modal handle member selection
  const getMockMember = () => undefined;

  // Get appointment component
  const AppointmentCard = ({ appointment }: { appointment: any }) => {
    const position = calculateAppointmentPosition(
      appointment.startTime,
      appointment.duration
    );
    const statusConfig = appointmentStatusConfig[appointment.status];

    return (
      <div
        className="absolute left-1 right-1 rounded-lg border shadow-sm bg-white hover:shadow-md transition-shadow cursor-pointer z-10"
        style={{
          top: `${position.top}px`,
          height: `${Math.max(position.height, 60)}px`,
        }}
        onClick={() => handleAppointmentClick(appointment)}
      >
        <div className="p-2 h-full flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <div
                className={`w-2 h-2 rounded-full ${statusConfig.dotColor}`}
              ></div>
              <span className="text-xs font-medium text-slate-900 truncate">
                {appointment.memberName}
              </span>
            </div>
            <div className="text-xs text-slate-600 truncate mb-1">
              {appointment.serviceName}
            </div>
            <div className="text-xs text-slate-500">
              {appointment.startTime} - {appointment.endTime}
            </div>
          </div>
          {appointment.notes && (
            <div className="text-xs text-slate-400 truncate">
              {appointment.notes}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="bg-white rounded-lg border border-slate-200/60 p-6">
        {/* Department Toggle */}
        <div className="mb-6 pb-6 border-b border-slate-200/60">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-1">
                Department Calendar
              </h3>
              <p className="text-sm text-slate-600">
                Switch between departments to view their specific schedules
              </p>
            </div>
            <SchedulerDepartmentToggle
              selectedDepartment={selectedDepartment}
              onDepartmentChange={setSelectedDepartment}
              appointmentCounts={appointmentCounts}
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          {/* Location Filter */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <MapPinIcon className="w-4 h-4 text-slate-500" />

              <span className="text-sm font-medium text-slate-700">
                Location:
              </span>
            </div>
            <Select
              value={selectedLocation}
              onValueChange={setSelectedLocation}
            >
              <SelectTrigger className="w-48 border-slate-200 focus:border-indigo-500">
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {locations.map((location) => (
                  <SelectItem key={location.id} value={location.id}>
                    {location.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-slate-700">View by:</span>
            <div className="flex bg-slate-100 rounded-lg p-1">
              {viewModes.map((mode) => (
                <button
                  key={mode.id}
                  onClick={() =>
                    setViewMode(mode.id as "practitioner" | "room")
                  }
                  className={`flex items-center space-x-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                    viewMode === mode.id
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {mode.id === "practitioner" ? (
                    <UserIcon className="w-4 h-4" />
                  ) : (
                    <BuildingIcon className="w-4 h-4" />
                  )}
                  <span>{mode.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Secondary Filters */}
        <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-slate-200/60">
          {/* Date Navigation */}
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateDate("prev")}
              className="border-slate-200 hover:bg-slate-50"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </Button>
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-slate-50 rounded-lg">
              <CalendarIcon className="w-4 h-4 text-slate-500" />

              <span className="text-sm font-medium text-slate-900">
                {formatDate(selectedDate)}
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateDate("next")}
              className="border-slate-200 hover:bg-slate-50"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </Button>
          </div>

          {/* Service Filter */}
          <Select value={selectedService} onValueChange={setSelectedService}>
            <SelectTrigger className="w-40 border-slate-200 focus:border-indigo-500">
              <SelectValue placeholder="All services" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All services</SelectItem>
              {services.map((service) => (
                <SelectItem key={service.id} value={service.id}>
                  {service.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Staff Filter (only show in room view) */}
          {viewMode === "room" && (
            <Select value={selectedStaff} onValueChange={setSelectedStaff}>
              <SelectTrigger className="w-40 border-slate-200 focus:border-indigo-500">
                <SelectValue placeholder="All staff" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All staff</SelectItem>
                {filteredPractitioners.map((practitioner) => (
                  <SelectItem key={practitioner.id} value={practitioner.id}>
                    {practitioner.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {/* New Booking Button */}
          <Button
            onClick={handleNewBookingClick}
            className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 ml-auto"
          >
            <PlusIcon className="w-4 h-4 mr-2" />
            New Booking
          </Button>
        </div>
      </div>

      {/* Schedule Grid */}
      <div
        className="bg-white rounded-lg border border-slate-200/60 overflow-hidden w-full"
        style={{ willChange: "scroll-position", transform: "translateZ(0)" }}
      >
        <div className="flex w-full">
          {/* Time Column */}
          <div className="w-20 bg-slate-50 border-r border-slate-200/60 flex-shrink-0">
            <div className="h-16 border-b border-slate-200/60 flex items-center justify-center">
              <ClockIcon className="w-4 h-4 text-slate-400" />
            </div>
            <div className="relative">
              {timeSlots.map((time, index) => (
                <div
                  key={time}
                  className="h-10 border-b border-slate-200 flex items-center justify-center text-xs text-slate-600 font-medium"
                >
                  {index % 2 === 0 ? time : ""}
                </div>
              ))}
            </div>
          </div>

          {/* Schedule Columns */}
          <div className="flex-1 overflow-x-auto w-full">
            <div className="flex w-full">
              {columns.map((column) => (
                <div
                  key={column.id}
                  className="flex-1 min-w-64 border-r border-slate-200/60"
                >
                  {/* Column Header */}
                  <div className="h-16 border-b border-slate-200/60 p-4 bg-slate-50">
                    <div className="flex items-center space-x-3">
                      {viewMode === "practitioner" ? (
                        <>
                          <img
                            src={column.avatar}
                            alt={column.name}
                            className="w-8 h-8 rounded-full"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-slate-900 truncate">
                              {column.name}
                            </div>
                            <div className="text-xs text-slate-600 truncate">
                              {column.specialties?.join(", ")}
                            </div>
                          </div>
                          <div
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ backgroundColor: column.color }}
                          />
                        </>
                      ) : (
                        <>
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: column.color + "20" }}
                          >
                            <BuildingIcon
                              className="w-4 h-4"
                              style={{ color: column.color }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-slate-900 truncate">
                              {column.name}
                            </div>
                            <div className="text-xs text-slate-600 truncate">
                              {column.type} • Cap: {column.capacity}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Column Content */}
                  <div className="relative bg-white">
                    {timeSlots.map((time) => {
                      const hasAppointment = getAppointmentsForColumn(
                        column.id
                      ).some((apt) => apt.startTime === time);
                      const isBlocked = isTimeSlotBlocked(time, column.id);

                      return (
                        <div
                          key={time}
                          className={`h-10 border-b border-slate-200 transition-all duration-200 relative group ${
                            hasAppointment || isBlocked
                              ? "cursor-default"
                              : "hover:bg-indigo-50/60 cursor-pointer hover:border-indigo-200/50"
                          } ${isBlocked ? "bg-red-50/30" : ""}`}
                          onClick={() => {
                            if (!hasAppointment && !isBlocked) {
                              handleTimeSlotClick(time, column.id);
                            }
                          }}
                        >
                          {!hasAppointment && !isBlocked && (
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <div className="flex items-center space-x-1 text-xs text-indigo-600 font-medium bg-white/90 px-2 py-1 rounded-md shadow-sm border border-indigo-200">
                                <PlusIcon className="w-3 h-3" />
                                <span>Book {time}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {/* Appointments */}
                    {getAppointmentsForColumn(column.id).map((appointment) => (
                      <AppointmentCard
                        key={appointment.id}
                        appointment={appointment}
                      />
                    ))}

                    {/* Group Class Sessions & Buffers */}
                    {getClassSessionsForColumn(column.id).map((session) => {
                      const service = services.find(
                        (s) => s.id === session.service_id
                      );
                      const bufferPeriods = getBufferPeriodsForColumn(
                        column.id
                      ).filter((bp) => bp.sessionId === session.id);
                      const bufferPeriod = bufferPeriods[0];

                      return (
                        <div key={session.id} className="relative">
                          {bufferPeriod?.bufferBeforeMinutes > 0 && (
                            <SchedulerBufferBlock
                              key={`${session.id}-setup`}
                              bufferType="setup"
                              serviceName={service?.name || "Group Class"}
                              startTime={bufferPeriod.bufferStart}
                              endTime={bufferPeriod.classStart}
                              top={
                                calculateBufferPosition(
                                  bufferPeriod.bufferStart,
                                  bufferPeriod.classStart
                                ).top
                              }
                              height={
                                calculateBufferPosition(
                                  bufferPeriod.bufferStart,
                                  bufferPeriod.classStart
                                ).height
                              }
                            />
                          )}
                          <SchedulerGroupClassCard
                            session={session}
                            serviceName={service?.name || "Group Class"}
                            onClick={() => handleSessionClick(session)}
                          />
                          {bufferPeriod?.bufferAfterMinutes > 0 && (
                            <SchedulerBufferBlock
                              key={`${session.id}-cleanup`}
                              bufferType="cleanup"
                              serviceName={service?.name || "Group Class"}
                              startTime={bufferPeriod.classEnd}
                              endTime={bufferPeriod.bufferEnd}
                              top={
                                calculateBufferPosition(
                                  bufferPeriod.classEnd,
                                  bufferPeriod.bufferEnd
                                ).top
                              }
                              height={
                                calculateBufferPosition(
                                  bufferPeriod.classEnd,
                                  bufferPeriod.bufferEnd
                                ).height
                              }
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Today's Summary */}
      <div className="bg-white rounded-lg border border-slate-200/60 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900">
            {selectedDepartment.charAt(0).toUpperCase() +
              selectedDepartment.slice(1)}{" "}
            Summary
          </h3>
          <Badge variant="outline" className="text-slate-600">
            {departmentSummary.totalAppointments} appointments
          </Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-indigo-600 mb-1">
              {departmentSummary.totalAppointments}
            </div>
            <div className="text-sm text-slate-600">Total Appointments</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {departmentSummary.confirmedAppointments}
            </div>
            <div className="text-sm text-slate-600">Confirmed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              ${departmentSummary.totalRevenue.toLocaleString()}
            </div>
            <div className="text-sm text-slate-600">Revenue</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">
              {Math.round(
                (departmentSummary.totalAppointments / (columns.length * 8)) *
                  100
              )}
              %
            </div>
            <div className="text-sm text-slate-600">Utilization</div>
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

      {/* Booking Modal */}
      <GuidedBookingModal
        isOpen={isBookingModalOpen}
        onClose={() => {
          setIsBookingModalOpen(false);
          setSelectedTimeSlot(null);
        }}
        member={getMockMember()}
        onBookingCreate={handleBookingCreate}
        preSelectedDate={
          selectedTimeSlot?.date || selectedDate.toISOString().split("T")[0]
        }
        preSelectedTime={selectedTimeSlot?.time}
      />

      {/* Booking Success Toast Notification */}
      {showBookingSuccess && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-right duration-300">
          <div className="bg-white border border-green-200 rounded-xl p-4 shadow-lg max-w-sm flex items-start space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center flex-shrink-0">
              <CheckIcon className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-slate-900 text-sm">
                Booking Created Successfully!
              </h4>
              <p className="text-xs text-slate-600 mt-1">
                Appointment scheduled and added to calendar
              </p>
            </div>
            <button
              onClick={() => setShowBookingSuccess(false)}
              className="text-slate-400 hover:text-slate-600 flex-shrink-0"
            >
              <XIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
