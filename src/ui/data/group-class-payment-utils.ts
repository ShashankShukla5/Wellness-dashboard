import { services } from "@/ui/data/services-data";

export interface GroupClassPaymentPolicy {
  requiresUpfrontPayment: boolean;
  allowsPayLater: boolean;
  allowsFreeBooking: boolean;
  policyMessage: string;
}

/**
 * Get payment policy for a service based on its type
 */
export function getServicePaymentPolicy(
  serviceId: string
): GroupClassPaymentPolicy {
  const service = services.find((s) => s.id === serviceId);

  if (!service) {
    return {
      requiresUpfrontPayment: true,
      allowsPayLater: false,
      allowsFreeBooking: false,
      policyMessage: "Service not found",
    };
  }

  if (service.kind === "group_class") {
    return {
      requiresUpfrontPayment: true,
      allowsPayLater: false,
      allowsFreeBooking: false,
      policyMessage:
        "Group classes require full payment at booking to secure your spot and ensure proper class capacity management.",
    };
  }

  // Individual appointments have more flexible payment options
  return {
    requiresUpfrontPayment: false,
    allowsPayLater: true,
    allowsFreeBooking: true,
    policyMessage:
      "Individual appointments can be booked with flexible payment options.",
  };
}

/**
 * Check if a service requires upfront payment
 */
export function requiresUpfrontPayment(serviceId: string): boolean {
  const policy = getServicePaymentPolicy(serviceId);
  return policy.requiresUpfrontPayment;
}

/**
 * Check if a service allows "pay later" option
 */
export function allowsPayLater(serviceId: string): boolean {
  const policy = getServicePaymentPolicy(serviceId);
  return policy.allowsPayLater;
}

/**
 * Check if a service can be booked for free (no payment required)
 */
export function allowsFreeBooking(serviceId: string): boolean {
  const policy = getServicePaymentPolicy(serviceId);
  return policy.allowsFreeBooking;
}

/**
 * Validate if a booking can proceed based on payment policy
 */
export function validateBookingPayment(
  serviceId: string,
  totalAmount: number,
  hasPaymentMethod: boolean
): {
  canProceed: boolean;
  requiresPayment: boolean;
  errorMessage?: string;
} {
  const service = services.find((s) => s.id === serviceId);

  if (!service) {
    return {
      canProceed: false,
      requiresPayment: false,
      errorMessage: "Service not found",
    };
  }

  const policy = getServicePaymentPolicy(serviceId);

  // Group classes must have payment if there's an amount due
  if (service.kind === "group_class") {
    if (totalAmount > 0 && !hasPaymentMethod) {
      return {
        canProceed: false,
        requiresPayment: true,
        errorMessage:
          "Group classes require upfront payment. Please select a payment method.",
      };
    }

    // Group classes cannot be booked for free (should always have a price)
    if (totalAmount === 0) {
      return {
        canProceed: false,
        requiresPayment: true,
        errorMessage: "Group classes must have a price and require payment.",
      };
    }
  }

  // Individual appointments are more flexible
  if (service.kind === "appointment") {
    // Can proceed with or without payment
    return {
      canProceed: true,
      requiresPayment: totalAmount > 0,
    };
  }

  return {
    canProceed: true,
    requiresPayment: totalAmount > 0,
  };
}

/**
 * Get available payment methods for a service type
 */
export function getAvailablePaymentMethods(serviceId: string): string[] {
  const service = services.find((s) => s.id === serviceId);

  if (!service) return [];

  const allMethods = [
    "card_on_file",
    "new_card",
    "terminal_integrated",
    "terminal_pdq",
    "cash",
    "account",
  ];

  // Group classes don't allow account charging or pay-later options
  if (service.kind === "group_class") {
    return allMethods.filter((method) => method !== "account");
  }

  return allMethods;
}

/**
 * Get payment button text based on service type and amount
 */
export function getPaymentButtonText(
  serviceId: string,
  totalAmount: number,
  isSubmitting: boolean = false
): string {
  if (isSubmitting) {
    return "Processing Payment...";
  }

  const service = services.find((s) => s.id === serviceId);

  if (!service) return "Complete Booking";

  if (service.kind === "group_class") {
    return totalAmount > 0 ? "Pay & Reserve Spot" : "Reserve Spot";
  }

  if (totalAmount > 0) {
    return "Proceed to Payment";
  }

  return "Confirm Booking";
}
