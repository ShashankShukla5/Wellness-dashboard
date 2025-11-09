import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CalendarIcon,
  ClockIcon,
  PlusIcon,
  XIcon,
  UserIcon,
  MapPinIcon,
  AlertCircleIcon,
} from "lucide-react";

interface ServiceEditSchedulingProps {
  service: any;
  onUpdate: (scheduling: any) => void;
}

export default function ServiceEditScheduling({
  service,
  onUpdate,
}: ServiceEditSchedulingProps) {
  const defaultScheduling = {
    type: "appointment", // appointment, class, event
    availability: "inherit", // inherit, custom
    recurring: {
      enabled: false,
      frequency: "weekly",
      days: [],
      startTime: "09:00",
      endTime: "17:00",
      startDate: "",
      endDate: "",
    },
    booking: {
      minNotice: 2, // hours
      maxNotice: 30, // days
      sameDayBooking: true,
      allowWaitlist: false,
      waitlistSize: 5,
    },
    blackoutDates: [],
    defaultInstructor: "",
    defaultRoom: "",
    buffer: {
      before: 15,
      after: 15,
    },
  };

  const [scheduling, setScheduling] = useState({
    ...defaultScheduling,
    ...service.scheduling,
    booking: {
      ...defaultScheduling.booking,
      ...(service.scheduling?.booking || {}),
    },
    recurring: {
      ...defaultScheduling.recurring,
      ...(service.scheduling?.recurring || {}),
    },
    buffer: {
      ...defaultScheduling.buffer,
      ...(service.scheduling?.buffer || {}),
    },
    blackoutDates: service.scheduling?.blackoutDates || [],
  });

  const [newBlackoutDate, setNewBlackoutDate] = useState("");
  const [newBlackoutReason, setNewBlackoutReason] = useState("");

  const weekDays = [
    { id: "monday", label: "Mon" },
    { id: "tuesday", label: "Tue" },
    { id: "wednesday", label: "Wed" },
    { id: "thursday", label: "Thu" },
    { id: "friday", label: "Fri" },
    { id: "saturday", label: "Sat" },
    { id: "sunday", label: "Sun" },
  ];

  const instructors = [
    { id: "inst_1", name: "Lisa Rodriguez" },
    { id: "inst_2", name: "John Smith" },
    { id: "inst_3", name: "Emma Wilson" },
    { id: "inst_4", name: "Sarah Mitchell" },
  ];

  const rooms = [
    { id: "room_1", name: "Treatment Room 1" },
    { id: "room_2", name: "Treatment Room 2" },
    { id: "room_3", name: "Studio A" },
    { id: "room_4", name: "Gym Floor" },
  ];

  const handleSchedulingChange = (field: string, value: any) => {
    const updatedScheduling = { ...scheduling, [field]: value };
    setScheduling(updatedScheduling);
    onUpdate(updatedScheduling);
  };

  const handleRecurringChange = (field: string, value: any) => {
    const updatedScheduling = {
      ...scheduling,
      recurring: { ...scheduling.recurring, [field]: value },
    };
    setScheduling(updatedScheduling);
    onUpdate(updatedScheduling);
  };

  const handleBookingChange = (field: string, value: any) => {
    const updatedScheduling = {
      ...scheduling,
      booking: { ...scheduling.booking, [field]: value },
    };
    setScheduling(updatedScheduling);
    onUpdate(updatedScheduling);
  };

  const handleBufferChange = (field: string, value: any) => {
    const updatedScheduling = {
      ...scheduling,
      buffer: { ...scheduling.buffer, [field]: value },
    };
    setScheduling(updatedScheduling);
    onUpdate(updatedScheduling);
  };

  const handleDayToggle = (dayId: string) => {
    const updatedDays = scheduling.recurring.days.includes(dayId)
      ? scheduling.recurring.days.filter((d: string) => d !== dayId)
      : [...scheduling.recurring.days, dayId];

    handleRecurringChange("days", updatedDays);
  };

  const handleAddBlackoutDate = () => {
    if (!newBlackoutDate) return;

    const blackoutDate = {
      id: Date.now().toString(),
      date: newBlackoutDate,
      reason: newBlackoutReason || "Unavailable",
    };

    const updatedScheduling = {
      ...scheduling,
      blackoutDates: [...scheduling.blackoutDates, blackoutDate],
    };

    setScheduling(updatedScheduling);
    onUpdate(updatedScheduling);
    setNewBlackoutDate("");
    setNewBlackoutReason("");
  };

  const handleRemoveBlackoutDate = (id: string) => {
    const updatedScheduling = {
      ...scheduling,
      blackoutDates: scheduling.blackoutDates.filter(
        (date: any) => date.id !== id
      ),
    };

    setScheduling(updatedScheduling);
    onUpdate(updatedScheduling);
  };

  const getServiceTypeScheduling = () => {
    switch (service.category) {
      case "spa":
        return "appointment";
      case "fitness":
        return scheduling.type === "class" ? "class" : "appointment";
      case "events":
        return "event";
      default:
        return "appointment";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center">
          <CalendarIcon className="w-5 h-5 mr-2" />
          Scheduling & Availability
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Service Type */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Scheduling Type
          </label>
          <Select
            value={getServiceTypeScheduling()}
            onValueChange={(value) => handleSchedulingChange("type", value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="appointment">
                Individual Appointments
              </SelectItem>
              <SelectItem value="class">Recurring Classes</SelectItem>
              <SelectItem value="event">Special Events</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Availability */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Availability
          </label>
          <Select
            value={scheduling.availability}
            onValueChange={(value) =>
              handleSchedulingChange("availability", value)
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="inherit">
                Inherit from staff schedule
              </SelectItem>
              <SelectItem value="custom">Custom schedule</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Recurring Schedule (for classes) */}
        {getServiceTypeScheduling() === "class" && (
          <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-slate-700">
                Recurring Schedule
              </h4>
              <Switch
                checked={scheduling.recurring.enabled}
                onCheckedChange={(checked) =>
                  handleRecurringChange("enabled", checked)
                }
              />
            </div>

            {scheduling.recurring.enabled && (
              <div className="space-y-4">
                {/* Days of Week */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Days of Week
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {weekDays.map((day) => (
                      <Button
                        key={day.id}
                        variant={
                          scheduling.recurring.days.includes(day.id)
                            ? "default"
                            : "outline"
                        }
                        size="sm"
                        onClick={() => handleDayToggle(day.id)}
                        className="w-12 h-8"
                      >
                        {day.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Time Range */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Start Time
                    </label>
                    <Input
                      type="time"
                      value={scheduling.recurring.startTime}
                      onChange={(e) =>
                        handleRecurringChange("startTime", e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      End Time
                    </label>
                    <Input
                      type="time"
                      value={scheduling.recurring.endTime}
                      onChange={(e) =>
                        handleRecurringChange("endTime", e.target.value)
                      }
                    />
                  </div>
                </div>

                {/* Date Range */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Start Date
                    </label>
                    <Input
                      type="date"
                      value={scheduling.recurring.startDate}
                      onChange={(e) =>
                        handleRecurringChange("startDate", e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      End Date (Optional)
                    </label>
                    <Input
                      type="date"
                      value={scheduling.recurring.endDate}
                      onChange={(e) =>
                        handleRecurringChange("endDate", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Booking Rules */}
        <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
          <h4 className="text-sm font-medium text-slate-700">Booking Rules</h4>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Min Notice (hours)
              </label>
              <Input
                type="number"
                value={scheduling.booking.minNotice}
                onChange={(e) =>
                  handleBookingChange("minNotice", parseInt(e.target.value))
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Max Notice (days)
              </label>
              <Input
                type="number"
                value={scheduling.booking.maxNotice}
                onChange={(e) =>
                  handleBookingChange("maxNotice", parseInt(e.target.value))
                }
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-slate-700">
              Allow same-day booking
            </label>
            <Switch
              checked={scheduling.booking.sameDayBooking}
              onCheckedChange={(checked) =>
                handleBookingChange("sameDayBooking", checked)
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-slate-700">
              Allow waitlist
            </label>
            <Switch
              checked={scheduling.booking.allowWaitlist}
              onCheckedChange={(checked) =>
                handleBookingChange("allowWaitlist", checked)
              }
            />
          </div>

          {scheduling.booking.allowWaitlist && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Waitlist Size
              </label>
              <Input
                type="number"
                value={scheduling.booking.waitlistSize}
                onChange={(e) =>
                  handleBookingChange("waitlistSize", parseInt(e.target.value))
                }
                className="w-24"
              />
            </div>
          )}
        </div>

        {/* Default Staff & Resources */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Default Instructor
            </label>
            <Select
              value={scheduling.defaultInstructor}
              onValueChange={(value) =>
                handleSchedulingChange("defaultInstructor", value)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select instructor" />
              </SelectTrigger>
              <SelectContent>
                {instructors.map((instructor) => (
                  <SelectItem key={instructor.id} value={instructor.id}>
                    <div className="flex items-center">
                      <UserIcon className="w-4 h-4 mr-2" />

                      {instructor.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Default Room
            </label>
            <Select
              value={scheduling.defaultRoom}
              onValueChange={(value) =>
                handleSchedulingChange("defaultRoom", value)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select room" />
              </SelectTrigger>
              <SelectContent>
                {rooms.map((room) => (
                  <SelectItem key={room.id} value={room.id}>
                    <div className="flex items-center">
                      <MapPinIcon className="w-4 h-4 mr-2" />

                      {room.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Buffer Times (for appointments) */}
        {getServiceTypeScheduling() === "appointment" && (
          <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
            <h4 className="text-sm font-medium text-slate-700">Buffer Times</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Before (minutes)
                </label>
                <Input
                  type="number"
                  value={scheduling.buffer.before}
                  onChange={(e) =>
                    handleBufferChange("before", parseInt(e.target.value))
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  After (minutes)
                </label>
                <Input
                  type="number"
                  value={scheduling.buffer.after}
                  onChange={(e) =>
                    handleBufferChange("after", parseInt(e.target.value))
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* Blackout Dates */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-slate-700">Blackout Dates</h4>

          <div className="flex space-x-2">
            <Input
              type="date"
              value={newBlackoutDate}
              onChange={(e) => setNewBlackoutDate(e.target.value)}
              placeholder="Select date"
            />

            <Input
              value={newBlackoutReason}
              onChange={(e) => setNewBlackoutReason(e.target.value)}
              placeholder="Reason (optional)"
              className="flex-1"
            />

            <Button onClick={handleAddBlackoutDate} disabled={!newBlackoutDate}>
              <PlusIcon className="w-4 h-4" />
            </Button>
          </div>

          {scheduling.blackoutDates.length > 0 && (
            <div className="space-y-2">
              {scheduling.blackoutDates.map((blackout: any) => (
                <div
                  key={blackout.id}
                  className="flex items-center justify-between p-2 bg-red-50 border border-red-200 rounded"
                >
                  <div className="flex items-center">
                    <AlertCircleIcon className="w-4 h-4 text-red-500 mr-2" />

                    <span className="text-sm font-medium">{blackout.date}</span>
                    {blackout.reason && (
                      <span className="text-sm text-slate-600 ml-2">
                        - {blackout.reason}
                      </span>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveBlackoutDate(blackout.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-100"
                  >
                    <XIcon className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Mini Calendar Preview */}
        <div className="p-4 bg-slate-50 rounded-lg">
          <h4 className="text-sm font-medium text-slate-700 mb-2">
            Schedule Preview
          </h4>
          <div className="text-sm text-slate-500">
            <p>
              •{" "}
              {getServiceTypeScheduling() === "class" ? "Class" : "Appointment"}{" "}
              scheduling
            </p>
            <p>• {scheduling.booking.minNotice}h minimum notice required</p>
            <p>
              •{" "}
              {scheduling.booking.allowWaitlist
                ? `Waitlist enabled (${scheduling.booking.waitlistSize} max)`
                : "No waitlist"}
            </p>
            {scheduling.blackoutDates.length > 0 && (
              <p>
                • {scheduling.blackoutDates.length} blackout date
                {scheduling.blackoutDates.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
