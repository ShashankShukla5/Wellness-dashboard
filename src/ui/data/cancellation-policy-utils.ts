import { services } from "@/ui/data/services-data";

export interface CancellationPolicy {
  hoursBeforeService: number;
  chargePercentage: number;
  description: string;
}

export interface CancellationPolicyCheck {
  isWithinCancellationWindow: boolean;
  chargeAmount: number;
  chargePercentage: number;
  hoursUntilService: number;
  policy: CancellationPolicy;
  canOverride: boolean;
}

export interface CancellationOverride {
  reason: string;
  authorizedBy: string;
  timestamp: string;
  originalCharge: number;
  waived: boolean;
}

// Calculate hours between two dates
export const calculateHoursUntilService = (
  appointmentDate: string,
  appointmentTime: string
): number => {
  const now = new Date();
  const serviceDateTime = new Date(`${appointmentDate}T${appointmentTime}`);
  const diffMs = serviceDateTime.getTime() - now.getTime();
  return Math.max(0, diffMs / (1000 * 60 * 60));
};

// Get cancellation policy for a service
export const getCancellationPolicy = (
  serviceId: string
): CancellationPolicy | null => {
  const service = services.find((s) => s.id === serviceId);
  return service?.cancellationPolicy || null;
};

// Check if a service change violates cancellation policy
export const checkCancellationPolicy = (
  currentServiceId: string,
  appointmentDate: string,
  appointmentTime: string,
  currentServicePrice: number
): CancellationPolicyCheck | null => {
  const policy = getCancellationPolicy(currentServiceId);

  if (!policy) {
    return null;
  }

  const hoursUntilService = calculateHoursUntilService(
    appointmentDate,
    appointmentTime
  );

  const isWithinCancellationWindow =
    hoursUntilService < policy.hoursBeforeService;
  const chargeAmount = isWithinCancellationWindow
    ? (currentServicePrice * policy.chargePercentage) / 100
    : 0;

  return {
    isWithinCancellationWindow,
    chargeAmount,
    chargePercentage: policy.chargePercentage,
    hoursUntilService,
    policy,
    canOverride: true, // Management can always override
  };
};

// Calculate total cost for service change with cancellation charges
export const calculateServiceChangeTotal = (
  currentServiceId: string,
  newServicePrice: number,
  appointmentDate: string,
  appointmentTime: string,
  currentServicePrice: number,
  prepaidAmount: number = 0
): {
  cancellationCharge: number;
  newServiceCost: number;
  totalDue: number;
  breakdown: {
    cancellationFee: number;
    newService: number;
    prepaidCredit: number;
    netAmount: number;
  };
} => {
  const policyCheck = checkCancellationPolicy(
    currentServiceId,
    appointmentDate,
    appointmentTime,
    currentServicePrice
  );

  const cancellationCharge = policyCheck?.chargeAmount || 0;
  const newServiceCost = newServicePrice;
  const prepaidCredit = prepaidAmount;

  const netAmount = cancellationCharge + newServiceCost - prepaidCredit;
  const totalDue = Math.max(0, netAmount);

  return {
    cancellationCharge,
    newServiceCost,
    totalDue,
    breakdown: {
      cancellationFee: cancellationCharge,
      newService: newServiceCost,
      prepaidCredit: prepaidCredit,
      netAmount,
    },
  };
};

// Create cancellation override record
export const createCancellationOverride = (
  appointmentId: string,
  reason: string,
  authorizedBy: string,
  originalCharge: number
): CancellationOverride => {
  return {
    reason,
    authorizedBy,
    timestamp: new Date().toISOString(),
    originalCharge,
    waived: true,
  };
};

// Send management notification for override
export const sendManagementNotification = async (
  override: CancellationOverride,
  appointmentDetails: {
    id: string;
    memberName: string;
    serviceName: string;
    appointmentTime: string;
  }
): Promise<void> => {
  // In a real implementation, this would send an email/notification
  console.log("Management Notification:", {
    type: "CANCELLATION_POLICY_OVERRIDE",
    timestamp: override.timestamp,
    appointment: appointmentDetails,
    override: {
      authorizedBy: override.authorizedBy,
      reason: override.reason,
      originalCharge: override.originalCharge,
      waived: override.waived,
    },
    message: `Cancellation policy override authorized by ${override.authorizedBy} for appointment ${appointmentDetails.id}. Original charge of $${override.originalCharge} was waived. Reason: ${override.reason}`,
  });

  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 500));
};

// Format time remaining until service
export const formatTimeUntilService = (hours: number): string => {
  if (hours < 1) {
    const minutes = Math.floor(hours * 60);
    return `${minutes} minute${minutes !== 1 ? "s" : ""}`;
  } else if (hours < 24) {
    const wholeHours = Math.floor(hours);
    const minutes = Math.floor((hours - wholeHours) * 60);
    if (minutes === 0) {
      return `${wholeHours} hour${wholeHours !== 1 ? "s" : ""}`;
    }
    return `${wholeHours}h ${minutes}m`;
  } else {
    const days = Math.floor(hours / 24);
    const remainingHours = Math.floor(hours % 24);
    if (remainingHours === 0) {
      return `${days} day${days !== 1 ? "s" : ""}`;
    }
    return `${days}d ${remainingHours}h`;
  }
};

// Get policy description with time context
export const getPolicyDescription = (
  policy: CancellationPolicy,
  hoursUntilService: number
): string => {
  const timeRemaining = formatTimeUntilService(hoursUntilService);
  const policyWindow = formatTimeUntilService(policy.hoursBeforeService);

  if (hoursUntilService < policy.hoursBeforeService) {
    return `Service is in ${timeRemaining}. ${policy.description} applies.`;
  } else {
    return `Service is in ${timeRemaining}. No cancellation charge (${policyWindow} policy window).`;
  }
};
