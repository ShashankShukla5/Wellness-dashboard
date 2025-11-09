export interface AppAccessMode {
  id: "member-only" | "free-to-access";
  name: string;
  description: string;
  features: {
    selfSignup: boolean;
    guestBrowsing: boolean;
    guestBooking: boolean;
    publicCatalog: boolean;
    requireLoginForBooking: boolean;
    requireLoginForSchedules: boolean;
    requireLoginForPrices: boolean;
    anonymousAPIAccess: boolean;
  };
  onboarding: {
    initialScreen: "sign-in" | "catalog" | "welcome";
    guestFlowEnabled: boolean;
    accountCreationPrompts: string[];
  };
  security: {
    serverSideAuth: boolean;
    protectedEndpoints: string[];
    publicEndpoints: string[];
  };
  userExperience: {
    deepLinkBehavior:
      | "redirect-to-signin"
      | "allow-with-prompt"
      | "full-access";
    blockedActionMessage: string;
    checkoutRequirement: "login-required" | "optional-login" | "guest-allowed";
  };
}

export const accessModes: AppAccessMode[] = [
  {
    id: "member-only",
    name: "Member-Only",
    description:
      "No self sign-up. App opens to Sign in. Only existing members (or admin-invited users) can enter.",
    features: {
      selfSignup: false,
      guestBrowsing: false,
      guestBooking: false,
      publicCatalog: false,
      requireLoginForBooking: true,
      requireLoginForSchedules: true,
      requireLoginForPrices: true,
      anonymousAPIAccess: false,
    },
    onboarding: {
      initialScreen: "sign-in",
      guestFlowEnabled: false,
      accountCreationPrompts: [],
    },
    security: {
      serverSideAuth: true,
      protectedEndpoints: [
        "/api/catalog",
        "/api/calendar",
        "/api/services",
        "/api/classes",
        "/api/booking",
        "/api/checkout",
        "/api/schedules",
        "/api/prices",
      ],

      publicEndpoints: ["/api/auth/signin", "/api/auth/forgot-password"],
    },
    userExperience: {
      deepLinkBehavior: "redirect-to-signin",
      blockedActionMessage: "Sign in required to access this feature",
      checkoutRequirement: "login-required",
    },
  },
  {
    id: "free-to-access",
    name: "Free-to-Access",
    description:
      "App opens to the public catalog (services, classes/events, schedule preview). Users can browse and book as a guest.",
    features: {
      selfSignup: true,
      guestBrowsing: true,
      guestBooking: true,
      publicCatalog: true,
      requireLoginForBooking: false,
      requireLoginForSchedules: false,
      requireLoginForPrices: false,
      anonymousAPIAccess: true,
    },
    onboarding: {
      initialScreen: "catalog",
      guestFlowEnabled: true,
      accountCreationPrompts: [
        "Create account at start of booking",
        "Sign in option at checkout",
        "Account creation after successful booking",
      ],
    },
    security: {
      serverSideAuth: false,
      protectedEndpoints: [
        "/api/member/profile",
        "/api/member/membership",
        "/api/member/credits",
        "/api/member/history",
        "/api/member/cards",
      ],

      publicEndpoints: [
        "/api/catalog",
        "/api/calendar",
        "/api/services",
        "/api/classes",
        "/api/booking/guest",
        "/api/checkout/guest",
        "/api/schedules",
        "/api/prices",
        "/api/auth/signin",
        "/api/auth/signup",
        "/api/auth/forgot-password",
      ],
    },
    userExperience: {
      deepLinkBehavior: "allow-with-prompt",
      blockedActionMessage: "Sign in to access member-only features",
      checkoutRequirement: "optional-login",
    },
  },
];

export const commonRequirements = {
  checkout: {
    unifiedTender: true,
    paymentMethods: [
      "Card on File",
      "New Card",
      "Terminal/PDQ",
      "Cash",
      "Charge to Account",
    ],

    features: ["tips", "discounts", "credits"],
  },
  calendar: {
    usesSameService: true,
    respectsBuffers: true,
    respectsCapacity: true,
  },
  deepLinks: {
    consistentBehavior: true,
    pushNotificationSupport: true,
    shareLinkSupport: true,
  },
};

export const defaultAccessMode: AppAccessMode["id"] = "member-only";

// Helper functions
export const getAccessMode = (
  modeId: AppAccessMode["id"]
): AppAccessMode | undefined => {
  return accessModes.find((mode) => mode.id === modeId);
};

export const getAccessModeFeatures = (modeId: AppAccessMode["id"]) => {
  const mode = getAccessMode(modeId);
  return mode?.features || accessModes[0].features;
};

export const getSecurityConfig = (modeId: AppAccessMode["id"]) => {
  const mode = getAccessMode(modeId);
  return mode?.security || accessModes[0].security;
};

export const getUserExperienceConfig = (modeId: AppAccessMode["id"]) => {
  const mode = getAccessMode(modeId);
  return mode?.userExperience || accessModes[0].userExperience;
};
