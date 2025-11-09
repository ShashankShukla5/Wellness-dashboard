interface LineItem {
  id: string;
  name: string;
  duration_minutes?: number;
  kind: "service" | "add_on" | "product";
  final_price: number;
  practitioner?: string;
}

interface Appointment {
  id: string;
  time: string;
  duration: number;
  service: string;
  practitioner: string;
  member: {
    name: string;
    id: string;
  };
  room?: string;
}

interface TimingAdjustment {
  originalDuration: number;
  newDuration: number;
  originalEndTime: Date;
  newEndTime: Date;
  addedMinutes: number;
  hasConflicts: boolean;
  conflictingAppointments: string[];
  canAutoExtend: boolean;
  requiresApproval: boolean;
}

interface PractitionerSchedule {
  practitionerId: string;
  appointments: {
    id: string;
    startTime: Date;
    endTime: Date;
    service: string;
    memberName: string;
  }[];
  availability: {
    startTime: Date;
    endTime: Date;
  }[];
}

/**
 * Parse appointment time string to Date object
 */
export function parseAppointmentTime(timeStr: string, baseDate?: Date): Date {
  const [time, period] = timeStr.split(" ");
  const [hours, minutes] = time.split(":").map(Number);

  const date = baseDate || new Date();
  let hour24 = hours;

  if (period === "PM" && hours !== 12) {
    hour24 = hours + 12;
  } else if (period === "AM" && hours === 12) {
    hour24 = 0;
  }

  date.setHours(hour24, minutes, 0, 0);
  return date;
}

/**
 * Format Date object to appointment time string
 */
export function formatAppointmentTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

/**
 * Calculate additional duration from add-on items
 */
export function calculateAdditionalDuration(addedItems: LineItem[]): number {
  return addedItems
    .filter((item) => item.kind === "add_on" && item.duration_minutes)
    .reduce((total, item) => total + (item.duration_minutes || 0), 0);
}

/**
 * Calculate timing adjustment for appointment with add-ons
 */
export function calculateTimingAdjustment(
  appointment: Appointment,
  addedItems: LineItem[],
  practitionerSchedule?: PractitionerSchedule
): TimingAdjustment | null {
  const additionalMinutes = calculateAdditionalDuration(addedItems);

  if (additionalMinutes === 0) {
    return null;
  }

  const originalDuration = appointment.duration;
  const newDuration = originalDuration + additionalMinutes;

  // Parse appointment start time
  const startTime = parseAppointmentTime(appointment.time);
  const originalEndTime = new Date(
    startTime.getTime() + originalDuration * 60000
  );
  const newEndTime = new Date(startTime.getTime() + newDuration * 60000);

  // Check for conflicts with practitioner schedule
  let hasConflicts = false;
  let conflictingAppointments: string[] = [];
  let canAutoExtend = true;
  let requiresApproval = false;

  if (practitionerSchedule) {
    // Check for overlapping appointments
    const conflicts = practitionerSchedule.appointments.filter(
      (apt) =>
        apt.id !== appointment.id &&
        apt.startTime < newEndTime &&
        apt.endTime > originalEndTime
    );

    if (conflicts.length > 0) {
      hasConflicts = true;
      canAutoExtend = false;
      requiresApproval = true;
      conflictingAppointments = conflicts.map(
        (apt) =>
          `${formatAppointmentTime(apt.startTime)} - ${apt.service} (${apt.memberName})`
      );
    }

    // Check if extension goes beyond practitioner availability
    const availabilitySlot = practitionerSchedule.availability.find(
      (slot) => slot.startTime <= startTime && slot.endTime >= originalEndTime
    );

    if (availabilitySlot && newEndTime > availabilitySlot.endTime) {
      hasConflicts = true;
      canAutoExtend = false;
      requiresApproval = true;
      conflictingAppointments.push(
        `Extends beyond practitioner availability (ends at ${formatAppointmentTime(availabilitySlot.endTime)})`
      );
    }
  }

  // If extension is more than 30 minutes, require approval
  if (additionalMinutes > 30) {
    requiresApproval = true;
  }

  return {
    originalDuration,
    newDuration,
    originalEndTime,
    newEndTime,
    addedMinutes: additionalMinutes,
    hasConflicts,
    conflictingAppointments,
    canAutoExtend,
    requiresApproval,
  };
}

/**
 * Update appointment with new timing
 */
export function updateAppointmentTiming(
  appointment: Appointment,
  timingAdjustment: TimingAdjustment
): Appointment {
  return {
    ...appointment,
    duration: timingAdjustment.newDuration,
  };
}

/**
 * Generate timing adjustment notification message
 */
export function generateTimingNotification(
  appointment: Appointment,
  timingAdjustment: TimingAdjustment,
  addedItems: LineItem[]
): string {
  const addOnNames = addedItems
    .filter((item) => item.kind === "add_on" && item.duration_minutes)
    .map((item) => item.name)
    .join(", ");

  const baseMessage = `Appointment extended by ${timingAdjustment.addedMinutes} minutes due to add-on services: ${addOnNames}`;

  if (timingAdjustment.hasConflicts) {
    return `${baseMessage}. ⚠️ Schedule conflicts detected - approval required.`;
  }

  if (timingAdjustment.requiresApproval) {
    return `${baseMessage}. Manager approval required for extension.`;
  }

  return `${baseMessage}. New end time: ${formatAppointmentTime(timingAdjustment.newEndTime)}.`;
}

/**
 * Check if add-on items require timing adjustment
 */
export function requiresTimingAdjustment(addedItems: LineItem[]): boolean {
  return addedItems.some(
    (item) =>
      item.kind === "add_on" &&
      item.duration_minutes &&
      item.duration_minutes > 0
  );
}

/**
 * Get timing-related add-ons from line items
 */
export function getTimingAddOns(addedItems: LineItem[]): LineItem[] {
  return addedItems.filter(
    (item) =>
      item.kind === "add_on" &&
      item.duration_minutes &&
      item.duration_minutes > 0
  );
}

/**
 * Mock practitioner schedule for demo purposes
 */
export function getMockPractitionerSchedule(
  practitionerId: string
): PractitionerSchedule {
  const today = new Date();

  return {
    practitionerId,
    appointments: [
      {
        id: "apt_next",
        startTime: new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate(),
          15,
          30
        ), // 3:30 PM
        endTime: new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate(),
          16,
          30
        ), // 4:30 PM
        service: "Swedish Massage",
        memberName: "Emma Wilson",
      },
      {
        id: "apt_later",
        startTime: new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate(),
          17,
          0
        ), // 5:00 PM
        endTime: new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate(),
          18,
          0
        ), // 6:00 PM
        service: "Facial Treatment",
        memberName: "David Johnson",
      },
    ],

    availability: [
      {
        startTime: new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate(),
          9,
          0
        ), // 9:00 AM
        endTime: new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate(),
          18,
          0
        ), // 6:00 PM
      },
    ],
  };
}

/**
 * Validate timing adjustment before applying
 */
export function validateTimingAdjustment(
  appointment: Appointment,
  timingAdjustment: TimingAdjustment,
  userRole: string = "staff"
): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Check if user has permission for conflicted extensions
  if (timingAdjustment.hasConflicts && userRole !== "manager") {
    errors.push(
      "Manager approval required for appointments with schedule conflicts"
    );
  }

  // Check maximum extension limits
  if (timingAdjustment.addedMinutes > 120) {
    errors.push("Cannot extend appointment by more than 2 hours");
  }

  // Check if new duration exceeds reasonable limits
  if (timingAdjustment.newDuration > 240) {
    errors.push("Total appointment duration cannot exceed 4 hours");
  }

  // Check business hours (assuming 6 AM - 10 PM)
  const endHour = timingAdjustment.newEndTime.getHours();
  if (endHour >= 22 || endHour < 6) {
    errors.push(
      "Appointment cannot extend beyond business hours (6 AM - 10 PM)"
    );
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Generate conflict resolution options
 */
export function getConflictResolutionOptions(
  timingAdjustment: TimingAdjustment,
  userRole: string = "staff"
): Array<{
  id: string;
  label: string;
  description: string;
  requiresApproval: boolean;
  available: boolean;
}> {
  return [
    {
      id: "reschedule_next",
      label: "Reschedule Next Appointment",
      description: "Move the conflicting appointment to a later time slot",
      requiresApproval: false,
      available: true,
    },
    {
      id: "override_conflict",
      label: "Override Conflict",
      description:
        "Proceed with extension despite conflicts (requires manager approval)",
      requiresApproval: true,
      available: userRole === "manager",
    },
    {
      id: "split_addon",
      label: "Split Add-on Service",
      description: "Schedule add-on as a separate appointment",
      requiresApproval: false,
      available: true,
    },
    {
      id: "cancel_addon",
      label: "Cancel Add-on",
      description: "Remove the timing-related add-on from this booking",
      requiresApproval: false,
      available: true,
    },
  ];
}
