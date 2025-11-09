import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  UserIcon,
  MapPinIcon,
  FilterIcon,
  ListIcon,
  CalendarDaysIcon,
} from "lucide-react";
import { services } from "@/ui/data/services-data";

interface BookingAvailabilityCalendarProps {
  selectedService?: (typeof services)[0];
  onTimeSlotSelect: (slot: any) => void;
  onDateChange?: (date: string) => void;
}

// Mock practitioners data
const practitioners = [
  {
    id: "prac_001",
    name: "Lisa Rodriguez",
    specialties: ["spa"],
    color: "#ec4899",
  },
  {
    id: "prac_002",
    name: "John Smith",
    specialties: ["fitness"],
    color: "#3b82f6",
  },
  {
    id: "prac_003",
    name: "Emma Wilson",
    specialties: ["spa", "fitness"],
    color: "#8b5cf6",
  },
  {
    id: "prac_004",
    name: "Mike Johnson",
    specialties: ["fitness"],
    color: "#10b981",
  },
  {
    id: "prac_005",
    name: "Sarah Mitchell",
    specialties: ["fitness"],
    color: "#f59e0b",
  },
];

// Mock rooms data
const rooms = [
  { id: "room_001", name: "Treatment Room 1", type: "spa" },
  { id: "room_002", name: "Treatment Room 2", type: "spa" },
  { id: "room_003", name: "Gym Floor", type: "fitness" },
  { id: "room_004", name: "Studio A", type: "fitness" },
  { id: "room_005", name: "Pool Area", type: "fitness" },
];

// Generate mock availability data
const generateCalendarAvailability = (date: string, serviceId?: string) => {
  const slots = [];
  const startHour = 9;
  const endHour = 18;

  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const time = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;

      // Generate availability for each practitioner
      practitioners.forEach((practitioner) => {
        const isAvailable = Math.random() > 0.4; // 60% availability
        const service = serviceId
          ? services.find((s) => s.id === serviceId)
          : null;

        if (isAvailable) {
          slots.push({
            time,
            practitioner: practitioner.name,
            practitionerId: practitioner.id,
            practitionerColor: practitioner.color,
            duration: service?.duration || 60,
            price: service?.discountPrice || service?.price || 85,
            room:
              rooms.find(
                (r) =>
                  r.type === (service?.category === "spa" ? "spa" : "fitness")
              )?.name || "TBD",
            available: true,
          });
        }
      });
    }
  }

  return slots;
};

const getWeekDates = (startDate: Date) => {
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    dates.push(date);
  }
  return dates;
};

const timeSlots = Array.from({ length: 18 }, (_, i) => {
  const hour = Math.floor(i / 2) + 9;
  const minute = (i % 2) * 30;
  return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
});

export default function BookingAvailabilityCalendar({
  selectedService,
  onTimeSlotSelect,
  onDateChange,
}: BookingAvailabilityCalendarProps) {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [selectedPractitioner, setSelectedPractitioner] = useState("all");
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [availability, setAvailability] = useState<any[]>([]);

  const weekDates = getWeekDates(currentWeek);

  useEffect(() => {
    const slots = generateCalendarAvailability(
      selectedDate,
      selectedService?.id
    );
    setAvailability(slots);
  }, [selectedDate, selectedService]);

  const handlePreviousWeek = () => {
    const newWeek = new Date(currentWeek);
    newWeek.setDate(currentWeek.getDate() - 7);
    setCurrentWeek(newWeek);
  };

  const handleNextWeek = () => {
    const newWeek = new Date(currentWeek);
    newWeek.setDate(currentWeek.getDate() + 7);
    setCurrentWeek(newWeek);
  };

  const handleDateSelect = (date: Date) => {
    const dateString = date.toISOString().split("T")[0];
    setSelectedDate(dateString);
    onDateChange?.(dateString);
  };

  const handleTimeSlotClick = (slot: any, date: Date) => {
    const dateString = date.toISOString().split("T")[0];
    onTimeSlotSelect({
      ...slot,
      date: dateString,
      dateLabel: date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      }),
    });
  };

  const getAvailabilityForDateTime = (date: Date, time: string) => {
    const dateString = date.toISOString().split("T")[0];
    if (dateString !== selectedDate) return [];

    return availability.filter(
      (slot) =>
        slot.time === time &&
        (selectedPractitioner === "all" ||
          slot.practitionerId === selectedPractitioner)
    );
  };

  const filteredPractitioners = selectedService
    ? practitioners.filter(
        (p) =>
          p.specialties.includes(selectedService.category) ||
          p.specialties.includes("all")
      )
    : practitioners;

  return (
    <Card className="border-slate-200/60 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <CalendarIcon className="w-5 h-5 text-indigo-600" />

            <span>Availability Calendar</span>
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Select
              value={selectedPractitioner}
              onValueChange={setSelectedPractitioner}
            >
              <SelectTrigger className="w-48">
                <FilterIcon className="w-4 h-4 mr-2" />

                <SelectValue placeholder="All Practitioners" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Practitioners</SelectItem>
                {filteredPractitioners.map((practitioner) => (
                  <SelectItem key={practitioner.id} value={practitioner.id}>
                    {practitioner.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setViewMode("list")}
                className={`h-9 px-4 text-sm font-medium transition-all rounded-md flex items-center space-x-2 ${
                  viewMode === "list"
                    ? "bg-indigo-600 text-white shadow-sm hover:bg-indigo-700"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <ListIcon className="w-4 h-4" />

                <span>List</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setViewMode("calendar")}
                className={`h-9 px-4 text-sm font-medium transition-all rounded-md flex items-center space-x-2 ${
                  viewMode === "calendar"
                    ? "bg-indigo-600 text-white shadow-sm hover:bg-indigo-700"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <CalendarDaysIcon className="w-4 h-4" />

                <span>Calendar</span>
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Week Navigation */}
        <div className="flex items-center justify-between mb-6">
          <Button variant="outline" size="sm" onClick={handlePreviousWeek}>
            <ChevronLeftIcon className="w-4 h-4" />
          </Button>
          <div className="text-lg font-medium text-slate-900">
            {currentWeek.toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </div>
          <Button variant="outline" size="sm" onClick={handleNextWeek}>
            <ChevronRightIcon className="w-4 h-4" />
          </Button>
        </div>

        {viewMode === "list" ? (
          /* List View */
          <div className="space-y-4">
            {/* View Mode Indicator */}
            <div className="flex items-center space-x-2 text-sm text-slate-600 bg-slate-50 rounded-lg px-3 py-2">
              <ListIcon className="w-4 h-4 text-indigo-600" />

              <span>Showing available time slots in chronological order</span>
            </div>

            {/* Time Slots List */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {timeSlots.map((time) => {
                const slots = getAvailabilityForDateTime(
                  new Date(selectedDate),
                  time
                );
                if (slots.length === 0) return null;

                return (
                  <div key={time} className="space-y-2">
                    <div className="text-sm font-medium text-slate-700 flex items-center space-x-2">
                      <ClockIcon className="w-4 h-4" />

                      <span>
                        {new Date(`2000-01-01T${time}`).toLocaleTimeString(
                          "en-US",
                          {
                            hour: "numeric",
                            minute: "2-digit",
                            hour12: true,
                          }
                        )}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {slots.map((slot, index) => (
                        <Card
                          key={index}
                          className="cursor-pointer transition-all hover:shadow-md hover:border-indigo-300"
                          onClick={() =>
                            handleTimeSlotClick(slot, new Date(selectedDate))
                          }
                        >
                          <CardContent className="p-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <div
                                  className="w-3 h-3 rounded-full"
                                  style={{
                                    backgroundColor: slot.practitionerColor,
                                  }}
                                ></div>
                                <div>
                                  <div className="font-medium text-sm text-slate-900">
                                    {slot.practitioner}
                                  </div>
                                  <div className="text-xs text-slate-600 flex items-center space-x-2">
                                    <span className="flex items-center space-x-1">
                                      <ClockIcon className="w-3 h-3" />

                                      <span>{slot.duration}min</span>
                                    </span>
                                    <span className="flex items-center space-x-1">
                                      <MapPinIcon className="w-3 h-3" />

                                      <span>{slot.room}</span>
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="font-medium text-slate-900">
                                ${slot.price}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Calendar View - Improved Time Slot Grid */
          <div className="space-y-4">
            {/* Date Selection */}
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-medium text-slate-700">
                Select Date:
              </div>
              <div className="flex space-x-2">
                {weekDates.slice(0, 5).map((date, index) => (
                  <button
                    key={index}
                    onClick={() => handleDateSelect(date)}
                    className={`px-3 py-2 rounded-lg text-center transition-colors text-sm ${
                      date.toISOString().split("T")[0] === selectedDate
                        ? "bg-indigo-600 text-white shadow-sm"
                        : "hover:bg-slate-50 border border-slate-200 text-slate-700"
                    }`}
                  >
                    <div className="font-medium">
                      {date.toLocaleDateString("en-US", { weekday: "short" })}
                    </div>
                    <div className="text-xs opacity-75">{date.getDate()}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Calendar Grid View */}
            <div className="space-y-4">
              {/* View Mode Indicator */}
              <div className="flex items-center space-x-2 text-sm text-slate-600 bg-slate-50 rounded-lg px-3 py-2">
                <CalendarDaysIcon className="w-4 h-4 text-indigo-600" />

                <span>
                  Showing available time slots in calendar grid format
                </span>
              </div>

              {/* Calendar Grid - Scheduler Style */}
              <div className="bg-white border border-slate-200/60 rounded-lg overflow-hidden shadow-sm">
                {/* Time Header */}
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

                {/* Time Slots Grid */}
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
                        const slots = getAvailabilityForDateTime(
                          new Date(selectedDate),
                          timeSlot.time
                        );
                        const isAvailable = slots.length > 0;
                        const slot = slots[0];

                        return (
                          <Button
                            key={timeSlot.time}
                            variant={isAvailable ? "outline" : "ghost"}
                            size="sm"
                            disabled={!isAvailable}
                            onClick={() =>
                              isAvailable &&
                              handleTimeSlotClick(slot, new Date(selectedDate))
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
                            {isAvailable && slot ? (
                              <div className="text-xs text-slate-500 truncate">
                                {slot.practitioner}
                              </div>
                            ) : (
                              <div className="text-xs text-slate-400">
                                Unavailable
                              </div>
                            )}
                          </Button>
                        );
                      })}
                    </div>

                    {/* Afternoon Slots */}
                    <div className="space-y-2">
                      {[
                        { time: "12:00", label: "12:00 PM" },
                        { time: "12:30", label: "12:30 PM" },
                        { time: "13:00", label: "1:00 PM" },
                        { time: "13:30", label: "1:30 PM" },
                        { time: "14:00", label: "2:00 PM" },
                        { time: "14:30", label: "2:30 PM" },
                      ].map((timeSlot) => {
                        const slots = getAvailabilityForDateTime(
                          new Date(selectedDate),
                          timeSlot.time
                        );
                        const isAvailable = slots.length > 0;
                        const slot = slots[0];

                        return (
                          <Button
                            key={timeSlot.time}
                            variant={isAvailable ? "outline" : "ghost"}
                            size="sm"
                            disabled={!isAvailable}
                            onClick={() =>
                              isAvailable &&
                              handleTimeSlotClick(slot, new Date(selectedDate))
                            }
                            className={`w-full h-14 flex flex-col justify-center p-2 text-left transition-all ${
                              isAvailable
                                ? "hover:bg-indigo-50 hover:border-indigo-300 border-slate-200/60 hover:shadow-sm"
                                : "opacity-40 cursor-not-allowed bg-slate-50/50 text-slate-400"
                            }`}
                          >
                            <div className="text-xs font-medium">
                              {timeSlot.label}
                            </div>
                            {isAvailable && slot ? (
                              <div className="text-xs text-slate-500 truncate">
                                {slot.practitioner}
                              </div>
                            ) : (
                              <div className="text-xs text-slate-400">
                                Unavailable
                              </div>
                            )}
                          </Button>
                        );
                      })}
                    </div>

                    {/* Evening Slots */}
                    <div className="space-y-2">
                      {[
                        { time: "15:00", label: "3:00 PM" },
                        { time: "15:30", label: "3:30 PM" },
                        { time: "16:00", label: "4:00 PM" },
                        { time: "16:30", label: "4:30 PM" },
                        { time: "17:00", label: "5:00 PM" },
                        { time: "17:30", label: "5:30 PM" },
                      ].map((timeSlot) => {
                        const slots = getAvailabilityForDateTime(
                          new Date(selectedDate),
                          timeSlot.time
                        );
                        const isAvailable = slots.length > 0;
                        const slot = slots[0];

                        return (
                          <Button
                            key={timeSlot.time}
                            variant={isAvailable ? "outline" : "ghost"}
                            size="sm"
                            disabled={!isAvailable}
                            onClick={() =>
                              isAvailable &&
                              handleTimeSlotClick(slot, new Date(selectedDate))
                            }
                            className={`w-full h-14 flex flex-col justify-center p-2 text-left transition-all ${
                              isAvailable
                                ? "hover:bg-indigo-50 hover:border-indigo-300 border-slate-200/60 hover:shadow-sm"
                                : "opacity-40 cursor-not-allowed bg-slate-50/50 text-slate-400"
                            }`}
                          >
                            <div className="text-xs font-medium">
                              {timeSlot.label}
                            </div>
                            {isAvailable && slot ? (
                              <div className="text-xs text-slate-500 truncate">
                                {slot.practitioner}
                              </div>
                            ) : (
                              <div className="text-xs text-slate-400">
                                Unavailable
                              </div>
                            )}
                          </Button>
                        );
                      })}
                    </div>

                    {/* Late Slots */}
                    <div className="space-y-2">
                      {[
                        { time: "18:00", label: "6:00 PM" },
                        { time: "18:30", label: "6:30 PM" },
                        { time: "19:00", label: "7:00 PM" },
                        { time: "19:30", label: "7:30 PM" },
                      ].map((timeSlot) => {
                        const slots = getAvailabilityForDateTime(
                          new Date(selectedDate),
                          timeSlot.time
                        );
                        const isAvailable = slots.length > 0;
                        const slot = slots[0];

                        return (
                          <Button
                            key={timeSlot.time}
                            variant={isAvailable ? "outline" : "ghost"}
                            size="sm"
                            disabled={!isAvailable}
                            onClick={() =>
                              isAvailable &&
                              handleTimeSlotClick(slot, new Date(selectedDate))
                            }
                            className={`w-full h-14 flex flex-col justify-center p-2 text-left transition-all ${
                              isAvailable
                                ? "hover:bg-indigo-50 hover:border-indigo-300 border-slate-200/60 hover:shadow-sm"
                                : "opacity-40 cursor-not-allowed bg-slate-50/50 text-slate-400"
                            }`}
                          >
                            <div className="text-xs font-medium">
                              {timeSlot.label}
                            </div>
                            {isAvailable && slot ? (
                              <div className="text-xs text-slate-500 truncate">
                                {slot.practitioner}
                              </div>
                            ) : (
                              <div className="text-xs text-slate-400">
                                Unavailable
                              </div>
                            )}
                          </Button>
                        );
                      })}
                      {/* Empty slots for alignment */}
                      <div className="h-12"></div>
                      <div className="h-12"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="mt-6 pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-600">
              Showing availability for{" "}
              {selectedService ? selectedService.title : "all services"}
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                <span className="text-xs text-slate-600">Available</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
                <span className="text-xs text-slate-600">Unavailable</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
