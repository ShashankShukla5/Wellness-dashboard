import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CalendarIcon,
  ClockIcon,
  UserIcon,
  ListIcon,
  CalendarDaysIcon,
  HeartHandshakeIcon,
  DumbbellIcon,
  PartyPopperIcon,
  UsersIcon,
} from "lucide-react";
import ClassSlotPicker from "@/ui/components/class-slot-picker";
import { services } from "@/ui/data/services-data";
import { checkBufferConflict } from "@/ui/data/scheduler-data";

interface BookingAvailabilityStepProps {
  selectedService: (typeof services)[0];
  selectedDate: string;
  selectedTime: string;
  selectedPractitioner: string;
  viewMode: "list" | "calendar";
  onDateChange: (date: string) => void;
  onTimeSelect: (time: string) => void;
  onPractitionerChange: (practitioner: string) => void;
  onViewModeChange: (mode: "list" | "calendar") => void;
  onBack: () => void;
  onSlotSelect?: (session: any) => void;
}

type ViewMode = "list" | "calendar";

// Mock availability data for individual appointments
const generateAvailability = (
  serviceId: string,
  date: string,
  practitionerPreference: string = "any"
) => {
  const service = services.find((s) => s.id === serviceId);
  if (!service) return [];

  const slots = [];
  const startHour = 9;
  const endHour = 20;

  // Get available practitioners for this service
  const availablePractitioners = getAvailablePractitioners(service.category);

  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const time = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
      let isAvailable = Math.random() > 0.3; // 70% availability

      // Select practitioner based on preference
      let practitioner = service.practitioner;
      if (
        practitionerPreference !== "any" &&
        availablePractitioners.includes(practitionerPreference)
      ) {
        practitioner = practitionerPreference;
      } else if (practitionerPreference === "any") {
        // Randomly assign from available practitioners
        practitioner =
          availablePractitioners[
            Math.floor(Math.random() * availablePractitioners.length)
          ];
      }

      // Check for buffer conflicts
      if (isAvailable) {
        const endTime = calculateEndTime(time, service.duration);
        const conflict = checkBufferConflict(
          time,
          endTime,
          getPractitionerIdByName(practitioner),
          undefined, // We don't have room mapping in this mock
          date
        );

        if (conflict.hasConflict) {
          isAvailable = false;
        }
      }

      slots.push({
        time,
        available: isAvailable,
        practitioner,
        duration: service.duration,
        price: service.discountPrice || service.price,
      });
    }
  }

  return slots;
};

// Helper function to calculate end time
const calculateEndTime = (startTime: string, durationMinutes: number) => {
  const [hours, minutes] = startTime.split(":").map(Number);
  const totalMinutes = hours * 60 + minutes + durationMinutes;
  const endHours = Math.floor(totalMinutes / 60);
  const endMins = totalMinutes % 60;
  return `${endHours.toString().padStart(2, "0")}:${endMins.toString().padStart(2, "0")}`;
};

// Mock function to get practitioner ID by name (in real app, this would be from data)
const getPractitionerIdByName = (name: string) => {
  const practitionerMap: { [key: string]: string } = {
    "John Smith": "prac_001",
    "Emma Wilson": "prac_002",
    "Lisa Rodriguez": "prac_003",
    "David Park": "prac_004",
    "Dr. Amanda Foster": "prac_005",
  };
  return practitionerMap[name] || "prac_001";
};

// Get available practitioners by category
const getAvailablePractitioners = (category: string) => {
  const practitionersByCategory = {
    spa: [
      "Lisa Rodriguez",
      "Emma Wilson",
      "Dr. Amanda Foster",
      "Sarah Mitchell",
    ],

    fitness: ["John Smith", "David Park", "Mike Johnson", "Jessica Chen"],
    events: ["Amanda Foster", "Michael Torres", "Sarah Wilson", "David Kim"],
  };

  return (
    practitionersByCategory[
      category as keyof typeof practitionersByCategory
    ] || ["Staff Member"]
  );
};

// Get unique practitioners for a service category
const getUniquePractitioners = (category: string) => {
  if (category === "all") {
    // Return all practitioners from all categories
    const allPractitioners = new Set<string>();
    Object.values({
      spa: [
        "Lisa Rodriguez",
        "Emma Wilson",
        "Dr. Amanda Foster",
        "Sarah Mitchell",
      ],

      fitness: ["John Smith", "David Park", "Mike Johnson", "Jessica Chen"],
      events: ["Amanda Foster", "Michael Torres", "Sarah Wilson", "David Kim"],
    }).forEach((practitioners) => {
      practitioners.forEach((p) => allPractitioners.add(p));
    });
    return Array.from(allPractitioners).sort();
  }

  return getAvailablePractitioners(category);
};

const getDepartmentIcon = (category: string) => {
  switch (category) {
    case "spa":
      return <HeartHandshakeIcon className="w-4 h-4" />;

    case "fitness":
      return <DumbbellIcon className="w-4 h-4" />;

    case "events":
      return <PartyPopperIcon className="w-4 h-4" />;

    default:
      return <CalendarIcon className="w-4 h-4" />;
  }
};

const getDepartmentColor = (category: string) => {
  switch (category) {
    case "spa":
      return "text-pink-600 bg-pink-50 border-pink-200";
    case "fitness":
      return "text-blue-600 bg-blue-50 border-blue-200";
    case "events":
      return "text-purple-600 bg-purple-50 border-purple-200";
    default:
      return "text-slate-600 bg-slate-50 border-slate-200";
  }
};

const getAvailableDates = () => {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 14; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    dates.push({
      value: date.toISOString().split("T")[0],
      label: date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
      fullLabel: date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      }),
    });
  }
  return dates;
};

export default function BookingAvailabilityStep({
  selectedService,
  selectedDate,
  selectedTime,
  selectedPractitioner,
  viewMode,
  onDateChange,
  onTimeSelect,
  onPractitionerChange,
  onViewModeChange,
  onBack,
  onSlotSelect,
}: BookingAvailabilityStepProps) {
  const [availability, setAvailability] = useState<any[]>([]);

  // Generate availability for individual appointments
  useEffect(() => {
    if (
      selectedService &&
      selectedService.kind === "appointment" &&
      selectedDate
    ) {
      const slots = generateAvailability(
        selectedService.id,
        selectedDate,
        selectedPractitioner
      ).filter((slot) => slot.available); // Only show available slots
      setAvailability(slots);
    }
  }, [selectedService, selectedDate, selectedPractitioner]);

  // Handle slot selection for group classes
  const handleSlotSelect = (session: any) => {
    if (onSlotSelect) {
      onSlotSelect(session);
    }
  };

  // If it's a group class, show the slot picker
  if (selectedService.kind === "group_class") {
    return (
      <div className="space-y-6">
        {/* Selected Service Summary */}
        <Card className="bg-indigo-50 border-indigo-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div
                  className={`p-2 rounded ${getDepartmentColor(selectedService.category)}`}
                >
                  {getDepartmentIcon(selectedService.category)}
                </div>
                <div>
                  <h3 className="font-medium text-slate-900 flex items-center space-x-2">
                    <span>{selectedService.title}</span>
                    <Badge className="bg-indigo-600 text-white">
                      Group Class
                    </Badge>
                  </h3>
                  <p className="text-sm text-slate-600">
                    {selectedService.duration}min • {selectedService.category}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onBack}
                  className="text-indigo-600 border-indigo-300 hover:bg-indigo-50"
                >
                  Change Service
                </Button>
                <div className="text-right">
                  <div className="font-semibold text-slate-900">
                    ${selectedService.discountPrice || selectedService.price}
                  </div>
                  {selectedService.discountPrice && (
                    <div className="text-sm text-slate-500 line-through">
                      ${selectedService.price}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Class Slot Picker */}
        <ClassSlotPicker
          service={selectedService}
          selectedDate={selectedDate}
          onSlotSelect={handleSlotSelect}
          onDateChange={onDateChange}
        />
      </div>
    );
  }

  // Individual appointment booking flow
  return (
    <div className="space-y-6">
      {/* Selected Service Summary */}
      <Card className="bg-indigo-50 border-indigo-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div
                className={`p-2 rounded ${getDepartmentColor(selectedService.category)}`}
              >
                {getDepartmentIcon(selectedService.category)}
              </div>
              <div>
                <h3 className="font-medium text-slate-900">
                  {selectedService.title}
                </h3>
                <p className="text-sm text-slate-600">
                  {selectedService.duration}min • {selectedService.category}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={onBack}
                className="text-indigo-600 border-indigo-300 hover:bg-indigo-50"
              >
                Change Service
              </Button>
              <div className="text-right">
                <div className="font-semibold text-slate-900">
                  ${selectedService.discountPrice || selectedService.price}
                </div>
                {selectedService.discountPrice && (
                  <div className="text-sm text-slate-500 line-through">
                    ${selectedService.price}
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Practitioner Selection */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-slate-700">
          Select Practitioner
        </Label>
        <Select
          value={selectedPractitioner}
          onValueChange={onPractitionerChange}
        >
          <SelectTrigger>
            <UserIcon className="w-4 h-4 mr-2" />

            <SelectValue placeholder="Any Available" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">
              Any Available{" "}
              {selectedService.category === "spa"
                ? "Therapist"
                : selectedService.category === "fitness"
                  ? "Instructor"
                  : "Staff"}
            </SelectItem>
            {getUniquePractitioners(selectedService.category).map(
              (practitioner) => (
                <SelectItem key={practitioner} value={practitioner}>
                  {practitioner}
                </SelectItem>
              )
            )}
          </SelectContent>
        </Select>
      </div>

      {/* Date Selection */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-slate-700">
          Select Date
        </Label>
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {getAvailableDates().map((date) => (
            <Button
              key={date.value}
              variant={selectedDate === date.value ? "default" : "outline"}
              size="sm"
              onClick={() => onDateChange(date.value)}
              className="whitespace-nowrap"
            >
              {date.label}
            </Button>
          ))}
        </div>
      </div>

      {/* View Toggle Section */}
      {selectedDate && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">View</h3>
              <p className="text-sm text-slate-600 mt-1">
                Choose how to view available time slots
              </p>
            </div>
            {/* View Toggle Button */}
            <div className="flex items-center bg-slate-100 border-2 border-slate-200 rounded-xl p-1.5 shadow-lg">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onViewModeChange("list")}
                className={`h-10 px-5 text-sm font-semibold transition-all duration-200 rounded-lg flex items-center space-x-2 ${
                  viewMode === "list"
                    ? "bg-indigo-600 text-white shadow-md hover:bg-indigo-700 transform scale-105"
                    : "text-slate-700 hover:text-slate-900 hover:bg-white/80"
                }`}
              >
                <ListIcon className="w-4 h-4" />

                <span>List View</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onViewModeChange("calendar")}
                className={`h-10 px-5 text-sm font-semibold transition-all duration-200 rounded-lg flex items-center space-x-2 ${
                  viewMode === "calendar"
                    ? "bg-indigo-600 text-white shadow-md hover:bg-indigo-700 transform scale-105"
                    : "text-slate-700 hover:text-slate-900 hover:bg-white/80"
                }`}
              >
                <CalendarDaysIcon className="w-4 h-4" />

                <span>Calendar View</span>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Available Times Section */}
      {selectedDate && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Available Times
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              {
                getAvailableDates().find((d) => d.value === selectedDate)
                  ?.fullLabel
              }
            </p>
          </div>

          {/* View Mode Indicator */}
          <div className="flex items-center space-x-2 text-sm text-slate-600 bg-slate-50 rounded-lg px-3 py-2">
            {viewMode === "list" ? (
              <>
                <ListIcon className="w-4 h-4 text-indigo-600" />

                <span>Showing available time slots in chronological order</span>
              </>
            ) : (
              <>
                <CalendarDaysIcon className="w-4 h-4 text-indigo-600" />

                <span>
                  Showing available time slots in calendar grid format
                </span>
              </>
            )}
          </div>
        </div>
      )}

      {/* Availability Display */}
      {selectedDate && (
        <div className="max-h-96 overflow-y-auto">
          {viewMode === "list" ? (
            <div className="space-y-3">
              {/* Morning Section */}
              {availability.filter(
                (slot) =>
                  slot.available && parseInt(slot.time.split(":")[0]) < 12
              ).length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-slate-700 mb-3 px-1 border-l-2 border-indigo-200 pl-3">
                    Morning (9:00 AM - 12:00 PM)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {availability
                      .filter(
                        (slot) =>
                          slot.available &&
                          parseInt(slot.time.split(":")[0]) < 12
                      )
                      .map((slot, index) => (
                        <Card
                          key={index}
                          className="cursor-pointer transition-all hover:shadow-md hover:border-indigo-300 hover:bg-indigo-50/50 border-slate-200"
                          onClick={() => onTimeSelect(slot.time)}
                          title={
                            slot.available ? "" : "Blocked by class buffer"
                          }
                        >
                          <CardContent className="p-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="text-center min-w-[60px]">
                                  <div className="text-base font-semibold text-slate-900">
                                    {slot.time}
                                  </div>
                                  <div className="text-xs text-slate-500">
                                    {slot.duration}min
                                  </div>
                                </div>
                                <div>
                                  <div className="font-medium text-slate-900 text-sm">
                                    {slot.practitioner}
                                  </div>
                                  <div className="text-xs text-green-600 flex items-center">
                                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></div>
                                    Available
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-semibold text-slate-900">
                                  ${slot.price}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>
              )}

              {/* Afternoon Section */}
              {availability.filter(
                (slot) =>
                  slot.available &&
                  parseInt(slot.time.split(":")[0]) >= 12 &&
                  parseInt(slot.time.split(":")[0]) < 17
              ).length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-slate-700 mb-3 px-1 border-l-2 border-blue-200 pl-3">
                    Afternoon (12:00 PM - 5:00 PM)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {availability
                      .filter(
                        (slot) =>
                          slot.available &&
                          parseInt(slot.time.split(":")[0]) >= 12 &&
                          parseInt(slot.time.split(":")[0]) < 17
                      )
                      .map((slot, index) => (
                        <Card
                          key={index}
                          className="cursor-pointer transition-all hover:shadow-md hover:border-indigo-300 hover:bg-indigo-50/50 border-slate-200"
                          onClick={() => onTimeSelect(slot.time)}
                        >
                          <CardContent className="p-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="text-center min-w-[60px]">
                                  <div className="text-base font-semibold text-slate-900">
                                    {slot.time}
                                  </div>
                                  <div className="text-xs text-slate-500">
                                    {slot.duration}min
                                  </div>
                                </div>
                                <div>
                                  <div className="font-medium text-slate-900 text-sm">
                                    {slot.practitioner}
                                  </div>
                                  <div className="text-xs text-green-600 flex items-center">
                                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></div>
                                    Available
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-semibold text-slate-900">
                                  ${slot.price}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>
              )}

              {/* Evening Section */}
              {availability.filter(
                (slot) =>
                  slot.available && parseInt(slot.time.split(":")[0]) >= 17
              ).length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-slate-700 mb-3 px-1 border-l-2 border-purple-200 pl-3">
                    Evening (5:00 PM - 8:00 PM)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {availability
                      .filter(
                        (slot) =>
                          slot.available &&
                          parseInt(slot.time.split(":")[0]) >= 17
                      )
                      .map((slot, index) => (
                        <Card
                          key={index}
                          className="cursor-pointer transition-all hover:shadow-md hover:border-indigo-300 hover:bg-indigo-50/50 border-slate-200"
                          onClick={() => onTimeSelect(slot.time)}
                        >
                          <CardContent className="p-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="text-center min-w-[60px]">
                                  <div className="text-base font-semibold text-slate-900">
                                    {slot.time}
                                  </div>
                                  <div className="text-xs text-slate-500">
                                    {slot.duration}min
                                  </div>
                                </div>
                                <div>
                                  <div className="font-medium text-slate-900 text-sm">
                                    {slot.practitioner}
                                  </div>
                                  <div className="text-xs text-green-600 flex items-center">
                                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></div>
                                    Available
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-semibold text-slate-900">
                                  ${slot.price}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            // Calendar view for individual appointments
            <div className="space-y-4">
              <div className="bg-white border border-slate-200/60 rounded-lg overflow-hidden shadow-sm">
                <div className="bg-slate-50/80 border-b border-slate-200/60 px-4 py-3">
                  <div className="grid grid-cols-4 gap-4 text-sm font-medium text-slate-700 text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <span>Morning</span>
                      <span className="text-xs text-slate-500">(9-12)</span>
                    </div>
                    <div className="flex items-center justify-center space-x-1">
                      <span>Afternoon</span>
                      <span className="text-xs text-slate-500">(12-5)</span>
                    </div>
                    <div className="flex items-center justify-center space-x-1">
                      <span>Evening</span>
                      <span className="text-xs text-slate-500">(5-8)</span>
                    </div>
                    <div className="flex items-center justify-center space-x-1">
                      <span>Late</span>
                      <span className="text-xs text-slate-500">(8-10)</span>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <div className="grid grid-cols-4 gap-3">
                    {/* Morning Slots */}
                    <div className="space-y-2">
                      {[
                        { time: "09:00", label: "9:00 AM" },
                        { time: "09:30", label: "9:30 AM" },
                        { time: "10:00", label: "10:00 AM" },
                        { time: "10:30", label: "10:30 AM" },
                        { time: "11:00", label: "11:00 AM" },
                        { time: "11:30", label: "11:30 AM" },
                      ].map((timeSlot) => {
                        const slot = availability.find(
                          (s) => s.time === timeSlot.time
                        );
                        const isAvailable = slot?.available || false;

                        return (
                          <Button
                            key={timeSlot.time}
                            variant={isAvailable ? "outline" : "ghost"}
                            size="sm"
                            disabled={!isAvailable}
                            onClick={() =>
                              isAvailable && onTimeSelect(timeSlot.time)
                            }
                            className={`w-full h-14 flex flex-col justify-center p-2 text-left transition-all border rounded-md ${
                              isAvailable
                                ? "hover:bg-indigo-50 hover:border-indigo-300 border-slate-200/60 hover:shadow-sm bg-white"
                                : "opacity-40 cursor-not-allowed bg-slate-50/50 text-slate-400 border-slate-200/40"
                            }`}
                          >
                            <div className="text-xs font-medium">
                              {timeSlot.label}
                            </div>
                            {isAvailable && slot && (
                              <div className="text-xs text-slate-500 truncate">
                                {slot.practitioner}
                              </div>
                            )}
                            {!isAvailable && (
                              <div className="text-xs text-slate-400">
                                Unavailable
                              </div>
                            )}
                          </Button>
                        );
                      })}
                    </div>

                    {/* Afternoon, Evening, and Late slots would follow the same pattern */}
                    {/* ... (similar structure for other time periods) */}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {selectedDate &&
        availability.filter((slot) => slot.available).length === 0 && (
          <div className="text-center py-12">
            <CalendarIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />

            <h3 className="text-lg font-medium text-slate-900 mb-2">
              No availability
            </h3>
            <p className="text-slate-600">
              Please select a different date or try a different practitioner
            </p>
          </div>
        )}
    </div>
  );
}
