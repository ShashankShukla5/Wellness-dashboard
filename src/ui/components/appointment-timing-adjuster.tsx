import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ClockIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  CalendarIcon,
  ArrowRightIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface LineItem {
  id: string;
  name: string;
  duration_minutes?: number;
  kind: "service" | "add_on" | "product";
  final_price: number;
}

interface Appointment {
  id: string;
  time: string;
  duration: number;
  service: string;
  practitioner: string;
  member: {
    name: string;
  };
}

interface TimingAdjustment {
  originalDuration: number;
  newDuration: number;
  originalEndTime: string;
  newEndTime: string;
  addedMinutes: number;
  conflictingAppointments?: string[];
  canExtend: boolean;
  requiresReschedule: boolean;
}

interface AppointmentTimingAdjusterProps {
  appointment: Appointment;
  addedItems: LineItem[];
  onTimingUpdate: (updatedAppointment: Appointment) => void;
  onConflictResolution?: (action: "reschedule" | "override" | "cancel") => void;
  className?: string;
}

export default function AppointmentTimingAdjuster({
  appointment,
  addedItems,
  onTimingUpdate,
  onConflictResolution,
  className,
}: AppointmentTimingAdjusterProps) {
  const [timingAdjustment, setTimingAdjustment] =
    useState<TimingAdjustment | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showConflictWarning, setShowConflictWarning] = useState(false);

  // Calculate timing adjustments when items are added
  useEffect(() => {
    if (addedItems.length === 0) {
      setTimingAdjustment(null);
      return;
    }

    // Calculate additional duration from add-ons
    const additionalMinutes = addedItems
      .filter((item) => item.kind === "add_on" && item.duration_minutes)
      .reduce((total, item) => total + (item.duration_minutes || 0), 0);

    if (additionalMinutes === 0) {
      setTimingAdjustment(null);
      return;
    }

    const originalDuration = appointment.duration;
    const newDuration = originalDuration + additionalMinutes;

    // Parse original appointment time
    const [timeStr, period] = appointment.time.split(" ");
    const [hours, minutes] = timeStr.split(":").map(Number);
    const startTime = new Date();
    startTime.setHours(
      period === "PM" && hours !== 12
        ? hours + 12
        : hours === 12 && period === "AM"
          ? 0
          : hours,
      minutes,
      0,
      0
    );

    // Calculate original and new end times
    const originalEndTime = new Date(
      startTime.getTime() + originalDuration * 60000
    );
    const newEndTime = new Date(startTime.getTime() + newDuration * 60000);

    // Format times for display
    const formatTime = (date: Date) => {
      return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
    };

    // Mock conflict detection (in real app, this would check practitioner schedule)
    const hasConflicts = Math.random() < 0.3; // 30% chance of conflicts for demo
    const conflictingAppointments = hasConflicts
      ? [
          `${formatTime(new Date(newEndTime.getTime() + 15 * 60000))} - Deep Tissue Massage`,
        ]
      : [];

    const adjustment: TimingAdjustment = {
      originalDuration,
      newDuration,
      originalEndTime: formatTime(originalEndTime),
      newEndTime: formatTime(newEndTime),
      addedMinutes: additionalMinutes,
      conflictingAppointments,
      canExtend: !hasConflicts,
      requiresReschedule: hasConflicts,
    };

    setTimingAdjustment(adjustment);
    setShowConflictWarning(hasConflicts);
  }, [addedItems, appointment]);

  const handleApplyTimingUpdate = async () => {
    if (!timingAdjustment) return;

    setIsProcessing(true);

    try {
      // Simulate processing time
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Update appointment with new duration
      const updatedAppointment = {
        ...appointment,
        duration: timingAdjustment.newDuration,
      };

      onTimingUpdate(updatedAppointment);

      // Clear the adjustment after successful update
      setTimingAdjustment(null);
      setShowConflictWarning(false);
    } catch (error) {
      console.error("Failed to update appointment timing:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleConflictAction = (
    action: "reschedule" | "override" | "cancel"
  ) => {
    if (onConflictResolution) {
      onConflictResolution(action);
    }
    setShowConflictWarning(false);
  };

  if (!timingAdjustment) {
    return null;
  }

  return (
    <div className={cn("space-y-4", className)}>
      {/* Timing Adjustment Summary */}
      <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <ClockIcon className="w-5 h-5 text-blue-600 mt-0.5" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-blue-900 mb-2">
              Appointment Timing Update Required
            </h4>
            <p className="text-sm text-blue-700 mb-3">
              The add-ons you've selected include services with additional time
              requirements. Your appointment duration will be extended.
            </p>

            {/* Duration Change Summary */}
            <div className="bg-white rounded-lg p-3 border border-blue-200 mb-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-slate-600 mb-1">Current Duration</div>
                  <div className="font-semibold text-slate-900">
                    {timingAdjustment.originalDuration} minutes
                  </div>
                  <div className="text-xs text-slate-500">
                    Ends at {timingAdjustment.originalEndTime}
                  </div>
                </div>
                <div>
                  <div className="text-slate-600 mb-1">New Duration</div>
                  <div className="font-semibold text-slate-900">
                    {timingAdjustment.newDuration} minutes
                    <Badge variant="secondary" className="ml-2 text-xs">
                      +{timingAdjustment.addedMinutes} min
                    </Badge>
                  </div>
                  <div className="text-xs text-slate-500">
                    Ends at {timingAdjustment.newEndTime}
                  </div>
                </div>
              </div>

              {/* Visual Timeline */}
              <div className="mt-3 pt-3 border-t border-slate-200">
                <div className="flex items-center space-x-2 text-xs text-slate-600">
                  <span>{appointment.time}</span>
                  <ArrowRightIcon className="w-3 h-3" />

                  <span className="line-through">
                    {timingAdjustment.originalEndTime}
                  </span>
                  <ArrowRightIcon className="w-3 h-3 text-blue-600" />

                  <span className="font-semibold text-blue-700">
                    {timingAdjustment.newEndTime}
                  </span>
                </div>
              </div>
            </div>

            {/* Added Services Breakdown */}
            <div className="space-y-2">
              <div className="text-sm font-medium text-blue-900">
                Services with Additional Time:
              </div>
              {addedItems
                .filter(
                  (item) => item.kind === "add_on" && item.duration_minutes
                )
                .map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between text-sm bg-white rounded px-3 py-2 border border-blue-200"
                  >
                    <span className="text-slate-900">{item.name}</span>
                    <Badge variant="outline" className="text-xs">
                      +{item.duration_minutes} min
                    </Badge>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Conflict Warning */}
      {showConflictWarning && timingAdjustment.requiresReschedule && (
        <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
          <div className="flex items-start space-x-3">
            <AlertTriangleIcon className="w-5 h-5 text-amber-600 mt-0.5" />

            <div className="flex-1">
              <h4 className="font-semibold text-amber-900 mb-2">
                Schedule Conflict Detected
              </h4>
              <p className="text-sm text-amber-700 mb-3">
                The extended appointment time conflicts with the practitioner's
                next booking:
              </p>

              {timingAdjustment.conflictingAppointments?.map(
                (conflict, index) => (
                  <div
                    key={index}
                    className="bg-white rounded px-3 py-2 border border-amber-200 text-sm text-slate-900 mb-2"
                  >
                    <CalendarIcon className="w-4 h-4 inline mr-2 text-amber-600" />

                    {conflict}
                  </div>
                )
              )}

              <div className="flex flex-wrap gap-2 mt-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleConflictAction("reschedule")}
                  className="bg-white border-amber-300 text-amber-700 hover:bg-amber-50"
                >
                  <CalendarIcon className="w-4 h-4 mr-1" />
                  Reschedule Next Appointment
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleConflictAction("override")}
                  className="bg-white border-amber-300 text-amber-700 hover:bg-amber-50"
                >
                  Override (Manager Approval)
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleConflictAction("cancel")}
                  className="bg-white border-amber-300 text-amber-700 hover:bg-amber-50"
                >
                  Cancel Add-ons
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      {timingAdjustment.canExtend && (
        <div className="flex justify-end space-x-2">
          <Button
            variant="outline"
            onClick={() => setTimingAdjustment(null)}
            disabled={isProcessing}
          >
            Cancel
          </Button>
          <Button
            onClick={handleApplyTimingUpdate}
            disabled={isProcessing}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {isProcessing ? (
              <>
                <ClockIcon className="w-4 h-4 mr-2 animate-spin" />
                Updating...
              </>
            ) : (
              <>
                <CheckCircleIcon className="w-4 h-4 mr-2" />
                Update Appointment Time
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
