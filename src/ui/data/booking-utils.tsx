import {
  HeartHandshakeIcon,
  DumbbellIcon,
  PartyPopperIcon,
  CalendarIcon,
} from "lucide-react";
import { services } from "@/ui/data/services-data";

// Mock availability data
export const generateAvailability = (
  serviceId: string,
  date: string,
  practitionerPreference: string = "any"
) => {
  const service = services.find((s) => s.id === serviceId);
  if (!service) return [];

  const slots = [];
  const startHour = 9;
  const endHour = 20; // Extended to 8 PM

  // Get available practitioners for this service
  const availablePractitioners = getAvailablePractitioners(service.category);

  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const time = `${hour.toString().padStart(2, "0")}:${minute
        .toString()
        .padStart(2, "0")}`;
      const isAvailable = Math.random() > 0.3; // 70% availability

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

// Get available practitioners by category
export const getAvailablePractitioners = (category: string) => {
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
export const getUniquePractitioners = (category: string) => {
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

// Helper function to get staff ID by practitioner name
export const getStaffIdByName = (practitionerName: string): string => {
  // This would typically be a lookup from a staff database
  // For demo purposes, we'll map common names to staff IDs
  const staffMapping: Record<string, string> = {
    "Lisa Rodriguez": "staff_001",
    "Emma Wilson": "staff_002",
    "John Smith": "staff_003",
    "David Park": "staff_004",
    "Sarah Mitchell": "staff_005",
    "Amanda Foster": "staff_006",
  };
  return staffMapping[practitionerName] || "staff_001"; // Default to first staff member
};

export const getDepartmentIcon = (category: string) => {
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

export const getDepartmentColor = (category: string) => {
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

export const getAvailableDates = () => {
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
