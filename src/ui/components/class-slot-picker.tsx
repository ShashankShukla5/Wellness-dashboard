import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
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
  UserIcon,
  MapPinIcon,
  UsersIcon,
  ChevronRightIcon,
} from "lucide-react";
import {
  getAvailableClassSessions,
  getClassSessionsByService,
  getRemainingCapacity,
  getPractitionerById,
  getRoomById,
  getLocationById,
} from "@/ui/data/scheduler-data";
import { services } from "@/ui/data/services-data";

interface ClassSlotPickerProps {
  service: {
    id: string;
    title: string;
    duration: number;
    price: number;
    discountPrice?: number;
    category: string;
    kind: string;
  };
  selectedDate: string;
  selectedLocation?: string;
  onSlotSelect: (session: any) => void;
  onDateChange?: (date: string) => void;
}

// Generate available dates for the next 14 days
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

export default function ClassSlotPicker({
  service,
  selectedDate,
  selectedLocation = "all",
  onSlotSelect,
  onDateChange,
}: ClassSlotPickerProps) {
  const [availableSessions, setAvailableSessions] = useState<any[]>([]);
  const [allSessions, setAllSessions] = useState<any[]>([]);
  const [showFullSessions, setShowFullSessions] = useState(false);

  // Load sessions when service, date, or location changes
  useEffect(() => {
    const available = getAvailableClassSessions(
      service.id,
      selectedDate,
      selectedLocation
    );
    const all = getClassSessionsByService(service.id, selectedDate);

    // Filter by location for all sessions too
    const filteredAll =
      selectedLocation && selectedLocation !== "all"
        ? all.filter((session) => session.locationId === selectedLocation)
        : all;

    setAvailableSessions(available);
    setAllSessions(filteredAll);
  }, [service.id, selectedDate, selectedLocation]);

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getStatusBadge = (session: any) => {
    const remaining = getRemainingCapacity(session);
    if (remaining === 0) {
      return (
        <Badge
          variant="secondary"
          className="bg-red-100 text-red-700 border-red-200"
        >
          Full
        </Badge>
      );
    } else if (remaining <= 3) {
      return (
        <Badge
          variant="secondary"
          className="bg-amber-100 text-amber-700 border-amber-200"
        >
          {remaining} spots left
        </Badge>
      );
    } else {
      return (
        <Badge
          variant="secondary"
          className="bg-green-100 text-green-700 border-green-200"
        >
          {remaining} spots available
        </Badge>
      );
    }
  };

  const sessionsToShow = showFullSessions ? allSessions : availableSessions;

  return (
    <div className="space-y-6">
      {/* Service Header */}
      <Card className="bg-indigo-50 border-indigo-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded bg-indigo-100 text-indigo-600">
                <UsersIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium text-slate-900 flex items-center space-x-2">
                  <span>{service.title}</span>
                  <Badge className="bg-indigo-600 text-white">
                    Group Class
                  </Badge>
                </h3>
                <p className="text-sm text-slate-600">
                  {service.duration}min • {service.category}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-slate-900">
                ${service.discountPrice || service.price}
              </div>
              {service.discountPrice && (
                <div className="text-sm text-slate-500 line-through">
                  ${service.price}
                </div>
              )}
              <div className="text-sm text-slate-600">per person</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Date Selection */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-slate-700">
          Select Date
        </label>
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {getAvailableDates().map((date) => (
            <Button
              key={date.value}
              variant={selectedDate === date.value ? "default" : "outline"}
              size="sm"
              onClick={() => onDateChange?.(date.value)}
              className="whitespace-nowrap"
            >
              {date.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Sessions List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Available Times
            </h3>
            <p className="text-sm text-slate-600">
              {
                getAvailableDates().find((d) => d.value === selectedDate)
                  ?.fullLabel
              }
            </p>
          </div>
          {allSessions.length > availableSessions.length && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFullSessions(!showFullSessions)}
              className="text-xs"
            >
              {showFullSessions ? "Hide Full Classes" : "Show Full Classes"}
            </Button>
          )}
        </div>

        {sessionsToShow.length > 0 ? (
          <div className="space-y-3">
            {sessionsToShow.map((session) => {
              const remaining = getRemainingCapacity(session);
              const isFull = remaining === 0;
              const practitioner = getPractitionerById(
                session.instructor_ids[0]
              );
              const room = getRoomById(session.room_id);
              const location = getLocationById(session.locationId);

              return (
                <Card
                  key={session.id}
                  className={`cursor-pointer transition-all ${
                    isFull
                      ? "opacity-60 cursor-not-allowed bg-slate-50"
                      : "hover:shadow-md hover:border-indigo-300 hover:bg-indigo-50/50"
                  }`}
                  onClick={() => !isFull && onSlotSelect(session)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        {/* Time Display */}
                        <div className="text-center min-w-[80px]">
                          <div className="text-lg font-semibold text-slate-900">
                            {formatTime(session.start)}
                          </div>
                          <div className="text-xs text-slate-500">
                            to {formatTime(session.end)}
                          </div>
                        </div>

                        {/* Session Details */}
                        <div className="flex-1">
                          <div className="flex items-center space-x-4 mb-2">
                            <div className="flex items-center space-x-1 text-sm text-slate-600">
                              <UserIcon className="w-4 h-4" />

                              <span>{practitioner?.name || "Instructor"}</span>
                            </div>
                            <div className="flex items-center space-x-1 text-sm text-slate-600">
                              <MapPinIcon className="w-4 h-4" />

                              <span>{room?.name || "Studio"}</span>
                            </div>
                            {location && selectedLocation === "all" && (
                              <div className="flex items-center space-x-1 text-sm text-slate-600">
                                <span>•</span>
                                <span>{location.name}</span>
                              </div>
                            )}
                          </div>

                          {/* Capacity Info */}
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center space-x-1 text-sm text-slate-600">
                              <UsersIcon className="w-4 h-4" />

                              <span>
                                {session.booked_count}/{session.capacity}{" "}
                                enrolled
                              </span>
                            </div>
                            {getStatusBadge(session)}
                          </div>
                        </div>
                      </div>

                      {/* Action */}
                      <div className="flex items-center space-x-3">
                        <div className="text-right">
                          <div className="font-semibold text-slate-900">
                            ${service.discountPrice || service.price}
                          </div>
                        </div>
                        {!isFull && (
                          <ChevronRightIcon className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <CalendarIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />

            <h3 className="text-lg font-medium text-slate-900 mb-2">
              No upcoming times
            </h3>
            <p className="text-slate-600 mb-4">
              No {service.title} sessions are available for this date.
            </p>
            <div className="flex flex-col items-center space-y-2">
              <p className="text-sm text-slate-500">Try:</p>
              <div className="flex flex-wrap justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const tomorrow = new Date();
                    tomorrow.setDate(tomorrow.getDate() + 1);
                    onDateChange?.(tomorrow.toISOString().split("T")[0]);
                  }}
                >
                  Tomorrow
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const nextWeek = new Date();
                    nextWeek.setDate(nextWeek.getDate() + 7);
                    onDateChange?.(nextWeek.toISOString().split("T")[0]);
                  }}
                >
                  Next Week
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
