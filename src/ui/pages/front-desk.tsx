import FrontDeskMetricCard from "@/ui/components/front-desk-metric-card";
import FrontDeskQuickActions from "@/ui/components/front-desk-quick-actions";
import FrontDeskArrivals from "@/ui/components/front-desk-arrivals";
import FrontDeskDepartures from "@/ui/components/front-desk-departures";

import QuickBookingWidget from "@/ui/components/quick-booking-widget-new";
import GuidedBookingModal from "@/ui/components/guided-booking-modal";
import {
  todayMetrics,
  upcomingAppointments as initialAppointments,
  quickActions,
} from "@/ui/data/front-desk-data";
import { LineItem } from "@/ui/data/booking-data";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  calculateTimingAdjustment,
  generateTimingNotification,
  requiresTimingAdjustment,
  getTimingAddOns,
} from "@/ui/data/booking-timing-utils";

export default function FrontDesk() {
  const [isGuidedBookingOpen, setIsGuidedBookingOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [appointments, setAppointments] = useState(() => {
    // Use appointments from front-desk-data with proper unpaid items
    return initialAppointments;
  });
  const [metrics, setMetrics] = useState(todayMetrics);
  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // Removed navigate - using Link components instead
  const [isActionLoading, setIsActionLoading] = useState<string | null>(null);

  // Helper function to get current time rounded to next 15/30-min boundary
  const getRoundedTime = () => {
    const now = new Date();
    const minutes = now.getMinutes();
    const roundedMinutes = Math.ceil(minutes / 15) * 15;
    now.setMinutes(roundedMinutes, 0, 0);
    return now;
  };

  const handleActionClick = async (action: string) => {
    console.log(`Quick action triggered: ${action}`);
    setIsActionLoading(action);

    try {
      switch (action) {
        case "add_walkin":
          // Open guided booking modal in walk-in mode
          const roundedTime = getRoundedTime();
          const walkInMember = {
            id: "walk-in",
            firstName: "Walk-In",
            lastName: "Guest",
          };

          setSelectedMember(walkInMember);
          setIsGuidedBookingOpen(true);
          break;

        case "open_scheduler":
          // Navigate to scheduler with current context
          const today = new Date().toISOString().split("T")[0];
          await new Promise((resolve) => setTimeout(resolve, 300)); // Brief loading state
          navigate(`/front-desk/scheduler?date=${today}&view=day`);
          break;

        case "open_pos":
          // Navigate to POS
          await new Promise((resolve) => setTimeout(resolve, 300)); // Brief loading state
          // Using Link component instead;
          break;

        default:
          console.warn(`Unknown action: ${action}`);
          break;
      }
    } catch (error) {
      console.error(`Failed to execute action ${action}:`, error);
      setNotification({
        message: `Couldn't open ${action.replace("_", " ")}. Please try again.`,
        type: "error",
      });
      setTimeout(() => setNotification(null), 3000);
    } finally {
      // Clear loading state after navigation or modal open
      setTimeout(() => setIsActionLoading(null), 600);
    }
  };

  const handleSendReminder = (appointmentId: string) => {
    console.log(`Sending reminder for appointment: ${appointmentId}`);
    // Send reminder logic
  };

  const handleMemberClick = (memberId: string) => {
    console.log(`Opening member profile: ${memberId}`);
    // Navigate to member profile
  };

  const handleAppointmentUpdate = (updatedAppointment: any) => {
    console.log(
      `Updating appointment: ${updatedAppointment.id}`,
      updatedAppointment
    );

    // Find the original appointment to compare changes
    const originalAppointment = appointments.find(
      (apt) => apt.id === updatedAppointment.id
    );

    // Update appointment in state
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === updatedAppointment.id ? updatedAppointment : apt
      )
    );

    // Check for timing changes and new add-ons
    let notificationMessage = "";

    // Check if duration changed (timing adjustment)
    if (
      originalAppointment &&
      originalAppointment.duration !== updatedAppointment.duration
    ) {
      const timeDifference =
        updatedAppointment.duration - originalAppointment.duration;
      notificationMessage = `⏰ Appointment extended by ${timeDifference} minutes for ${updatedAppointment.member.name}`;
    }

    // Show success notification for add-ons
    if (
      updatedAppointment.unpaidItems &&
      updatedAppointment.unpaidItems.length > 0
    ) {
      const hasNewItems = updatedAppointment.unpaidItems.some(
        (item: any) =>
          !appointments
            .find((apt) => apt.id === updatedAppointment.id)
            ?.unpaidItems?.find((existing) => existing.id === item.id)
      );

      if (hasNewItems) {
        // Check if any new items have timing implications
        const newItems = updatedAppointment.unpaidItems.filter(
          (item: any) =>
            !appointments
              .find((apt) => apt.id === updatedAppointment.id)
              ?.unpaidItems?.find((existing) => existing.id === item.id)
        );

        const timingItems = getTimingAddOns(newItems);

        if (timingItems.length > 0) {
          const totalAddedTime = timingItems.reduce(
            (sum, item) => sum + (item.duration_minutes || 0),
            0
          );
          notificationMessage = `✅ Add-on added to ${updatedAppointment.member.name}'s booking (+${totalAddedTime} min)`;
        } else {
          notificationMessage = `✅ Add-on added to ${updatedAppointment.member.name}'s booking`;
        }
      }
    }

    if (notificationMessage) {
      setNotification({
        message: notificationMessage,
        type: "success",
      });
      setTimeout(() => setNotification(null), 4000);
    }
  };

  const handleAppointmentStatusChange = (
    appointmentId: string,
    status: string
  ) => {
    console.log(`Changing appointment ${appointmentId} status to: ${status}`);

    // Update appointment status in state
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === appointmentId ? { ...apt, status: status as any } : apt
      )
    );

    // Update metrics based on status change
    setMetrics((prev) => {
      const updatedMetrics = { ...prev };

      if (status === "checked-in") {
        updatedMetrics.checkedIn = {
          ...prev.checkedIn,
          value: prev.checkedIn.value + 1,
          percentage: Math.round(
            ((prev.checkedIn.value + 1) / prev.checkedIn.total) * 100
          ),
        };
      } else if (status === "no-show") {
        updatedMetrics.noShows = {
          ...prev.noShows,
          value: prev.noShows.value + 1,
          percentage: Math.round(
            ((prev.noShows.value + 1) / prev.bookingsDue.value) * 100
          ),
        };
      }

      return updatedMetrics;
    });

    // Show success message
    const appointment = appointments.find((apt) => apt.id === appointmentId);
    if (appointment) {
      const statusLabel =
        status === "checked-in"
          ? "Checked In"
          : status === "no-show"
            ? "No Show"
            : "Confirmed";
      setNotification({
        message: `✅ ${appointment.member.name} marked as ${statusLabel}`,
        type: "success",
      });

      // Clear notification after 3 seconds
      setTimeout(() => setNotification(null), 3000);
    }
  };

  const handleQuickBookingCreate = (booking: any) => {
    console.log("Quick booking created:", booking);
    // Handle quick booking creation
  };

  const handleOpenFullBooking = () => {
    // For demo purposes, use a sample member
    setSelectedMember({
      id: "M002",
      firstName: "Michael",
      lastName: "Chen",
      avatar: "https://github.com/yahyabedirhan.png",
    });
    setIsGuidedBookingOpen(true);
  };

  const handleGuidedBookingCreate = (booking: any) => {
    console.log("Guided booking created:", booking);
    setIsGuidedBookingOpen(false);
    setSelectedMember(null);
  };

  const handleCheckout = (appointmentId: string, paymentDetails: any) => {
    console.log(
      `Processing checkout for appointment ${appointmentId}:`,
      paymentDetails
    );

    const appointment = appointments.find((apt) => apt.id === appointmentId);
    if (!appointment) return;

    // Handle tip-only transactions
    if (paymentDetails.type === "tip_only") {
      setNotification({
        message: `✅ Tip of ${paymentDetails.tipAmount.toFixed(2)} added for ${paymentDetails.tipPractitioner}`,
        type: "success",
      });
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    // Handle zero-due completion (no payment needed)
    if (
      paymentDetails.paymentMethod === "none" &&
      paymentDetails.totalPaid === 0
    ) {
      // Mark appointment as completed
      setAppointments((prev) =>
        prev.map((apt) =>
          apt.id === appointmentId
            ? { ...apt, status: "completed" as any }
            : apt
        )
      );

      setNotification({
        message: `✅ Service completed for ${appointment.member.name}`,
        type: "success",
      });

      setTimeout(() => setNotification(null), 3000);
      return;
    }

    // Handle regular payment
    const paidItemIds = paymentDetails.paidItems || [];

    // Update appointments to mark items as paid and complete the appointment
    setAppointments((prev) =>
      prev.map((apt) => {
        if (apt.id === appointmentId) {
          let updatedApt = { ...apt };

          // Mark paid items
          if (apt.unpaidItems && paidItemIds.length > 0) {
            const updatedItems = apt.unpaidItems.map((item) =>
              paidItemIds.includes(item.id)
                ? { ...item, status: "paid" as const }
                : item
            );

            const remainingUnpaid = updatedItems.filter(
              (item) => item.status === "unpaid"
            );
            const newBalanceDue = remainingUnpaid.reduce(
              (sum, item) => sum + item.final_price,
              0
            );

            updatedApt = {
              ...updatedApt,
              unpaidItems:
                remainingUnpaid.length > 0 ? remainingUnpaid : undefined,
              balanceDue: newBalanceDue > 0 ? newBalanceDue : undefined,
            };
          }

          // If no unpaid items remain, mark as completed
          if (!updatedApt.unpaidItems || updatedApt.unpaidItems.length === 0) {
            updatedApt.status = "completed" as any;
          }

          return updatedApt;
        }
        return apt;
      })
    );

    // Show success notification
    const paidAmount = paymentDetails.totalPaid || 0;
    const tipAmount = paymentDetails.tipAmount || 0;
    const isCompleted =
      !appointment.unpaidItems ||
      appointment.unpaidItems.length === 0 ||
      appointment.unpaidItems.filter((item) => !paidItemIds.includes(item.id))
        .length === 0;

    let message = "";
    if (paidAmount > 0 && tipAmount > 0) {
      message = `✅ Payment completed for ${appointment.member.name} - ${paidAmount.toFixed(2)} + ${tipAmount.toFixed(2)} tip${isCompleted ? " • Service completed" : ""}`;
    } else if (paidAmount > 0) {
      message = `✅ Payment completed for ${appointment.member.name} - ${paidAmount.toFixed(2)}${isCompleted ? " • Service completed" : ""}`;
    } else {
      message = `✅ Service completed for ${appointment.member.name}`;
    }

    setNotification({
      message,
      type: "success",
    });

    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Success Notification */}
      {notification && (
        <div
          className={`fixed top-4 right-4 z-[99999] p-4 rounded-lg shadow-2xl border-2 animate-in slide-in-from-right fade-in backdrop-blur-sm ${
            notification.type === "success"
              ? "bg-emerald-50/95 border-emerald-300 text-emerald-800 shadow-emerald-200/50"
              : "bg-red-50/95 border-red-300 text-red-800 shadow-red-200/50"
          }`}
          style={{ zIndex: 99999 }}
        >
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">{notification.message}</span>
            <button
              onClick={() => setNotification(null)}
              className="text-slate-400 hover:text-slate-600"
            >
              ×
            </button>
          </div>
        </div>
      )}
      {/* Today's Snapshot */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold theme-text-primary tracking-tight">
              Today's Snapshot
            </h2>
            <p className="text-slate-600 mt-1">
              Key metrics for{" "}
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <div className="text-sm text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full">
            Live updates every 5 minutes
          </div>
        </div>

        {/* KPI Summary Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/60 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">
              KPI Summary
            </h3>
            <div className="text-sm text-slate-500">Real-time metrics</div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-slate-200">
            <div className="pr-6">
              <div className="text-sm font-medium text-slate-600 mb-1">
                Daily Target Progress
              </div>
              <div className="flex items-center space-x-2">
                <div className="text-2xl font-bold text-slate-900">
                  {metrics.dailyTarget.achieved}%
                </div>
                <div
                  className={`text-sm font-medium ${
                    metrics.dailyTarget.trend.isPositive
                      ? "text-emerald-600"
                      : "text-red-600"
                  }`}
                >
                  {metrics.dailyTarget.trend.isPositive ? "+" : ""}
                  {metrics.dailyTarget.trend.value}%
                </div>
              </div>
              <div className="text-xs text-slate-500 mt-1">
                ${metrics.dailyTarget.revenue.toLocaleString()} of $
                {metrics.dailyTarget.target.toLocaleString()}
              </div>
            </div>

            <div className="px-6">
              <div className="text-sm font-medium text-slate-600 mb-1">
                Checked In
              </div>
              <div className="flex items-center space-x-2">
                <div className="text-2xl font-bold text-slate-900">
                  {metrics.checkedIn.value}/{metrics.checkedIn.total}
                </div>
                <div
                  className={`text-sm font-medium ${
                    metrics.checkedIn.trend.isPositive
                      ? "text-emerald-600"
                      : "text-red-600"
                  }`}
                >
                  {metrics.checkedIn.trend.isPositive ? "+" : ""}
                  {metrics.checkedIn.trend.value}%
                </div>
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {metrics.checkedIn.percentage}% completion
              </div>
            </div>

            <div className="pl-6">
              <div className="text-sm font-medium text-slate-600 mb-1">
                No-Shows
              </div>
              <div className="flex items-center space-x-2">
                <div className="text-2xl font-bold text-slate-900">
                  {metrics.noShows.value}
                </div>
                <div
                  className={`text-sm font-medium ${
                    metrics.noShows.trend.isPositive
                      ? "text-red-600"
                      : "text-emerald-600"
                  }`}
                >
                  {metrics.noShows.trend.isPositive ? "+" : ""}
                  {metrics.noShows.trend.value}%
                </div>
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {metrics.noShows.percentage}% of bookings
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl border border-slate-200/60 p-6">
        <FrontDeskQuickActions
          actions={quickActions}
          onActionClick={handleActionClick}
          isActionLoading={isActionLoading}
        />
      </div>

      {/* Quick Booking - Compact Layout */}
      <QuickBookingWidget
        onBookingCreate={handleQuickBookingCreate}
        onOpenFullBooking={handleOpenFullBooking}
      />

      {/* Two-Column Layout: Arrivals & Departures */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Upcoming Appointments (Arrivals) - Left Column */}
        <div className="xl:col-span-7">
          <FrontDeskArrivals
            appointments={appointments}
            onSendReminder={handleSendReminder}
            onMemberClick={handleMemberClick}
            onAppointmentUpdate={handleAppointmentUpdate}
            onStatusChange={handleAppointmentStatusChange}
          />
        </div>

        {/* Upcoming Departures - Right Column (Sticky) */}
        <div className="xl:col-span-5">
          <FrontDeskDepartures
            appointments={appointments}
            onMemberClick={handleMemberClick}
            onAppointmentUpdate={handleAppointmentUpdate}
            onStatusChange={handleAppointmentStatusChange}
            onCheckout={handleCheckout}
          />
        </div>
      </div>

      {/* Guided Booking Modal */}
      {selectedMember && (
        <GuidedBookingModal
          isOpen={isGuidedBookingOpen}
          onClose={() => {
            setIsGuidedBookingOpen(false);
            setSelectedMember(null);
          }}
          member={selectedMember}
          onBookingCreate={handleGuidedBookingCreate}
        />
      )}
    </div>
  );
}
