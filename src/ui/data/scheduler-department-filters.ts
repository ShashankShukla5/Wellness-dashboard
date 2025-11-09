import {
  practitioners,
  rooms,
  services,
  todayAppointments,
  classSessions,
} from "@/ui/data/scheduler-data";

// Department categories mapping
export const departmentCategories = {
  spa: ["spa"],
  fitness: ["fitness", "wellness"], // Fitness now includes wellness services
};

// Get services by department
export const getServicesByDepartment = (departmentId: string) => {
  const categories =
    departmentCategories[departmentId as keyof typeof departmentCategories];
  if (!categories) return services;

  return services.filter((service) => categories.includes(service.category));
};

// Get practitioners by department (based on their specialties)
export const getPractitionersByDepartment = (departmentId: string) => {
  const departmentServices = getServicesByDepartment(departmentId);
  const departmentServiceNames = departmentServices.map((s) =>
    s.name.toLowerCase()
  );

  return practitioners.filter((practitioner) => {
    // Check if practitioner has specialties that match department services
    return practitioner.specialties.some((specialty) => {
      const specialtyLower = specialty.toLowerCase();

      // Direct category matching
      if (departmentId === "spa") {
        return (
          specialtyLower.includes("massage") ||
          specialtyLower.includes("spa") ||
          specialtyLower.includes("facial") ||
          specialtyLower.includes("aromatherapy")
        );
      }

      if (departmentId === "fitness") {
        return (
          specialtyLower.includes("training") ||
          specialtyLower.includes("fitness") ||
          specialtyLower.includes("yoga") ||
          specialtyLower.includes("pilates") ||
          specialtyLower.includes("hiit") ||
          specialtyLower.includes("spin") ||
          specialtyLower.includes("nutrition") ||
          specialtyLower.includes("wellness") ||
          specialtyLower.includes("consultation") ||
          specialtyLower.includes("meditation")
        );
      }

      return false;
    });
  });
};

// Get rooms by department (based on room type and equipment)
export const getRoomsByDepartment = (departmentId: string) => {
  return rooms.filter((room) => {
    const roomType = room.type.toLowerCase();
    const equipment = room.equipment.map((e) => e.toLowerCase()).join(" ");

    if (departmentId === "spa") {
      return (
        roomType.includes("spa") ||
        roomType.includes("treatment") ||
        equipment.includes("massage") ||
        equipment.includes("aromatherapy") ||
        equipment.includes("facial")
      );
    }

    if (departmentId === "fitness") {
      return (
        roomType.includes("fitness") ||
        roomType.includes("training") ||
        roomType.includes("class") ||
        roomType.includes("consultation") || // Added consultation rooms to fitness
        equipment.includes("weights") ||
        equipment.includes("cardio") ||
        equipment.includes("yoga") ||
        equipment.includes("mirrors") ||
        equipment.includes("desk") || // Added consultation equipment to fitness
        equipment.includes("whiteboard")
      );
    }

    return false;
  });
};

// Get appointments by department
export const getAppointmentsByDepartment = (departmentId: string) => {
  const departmentServices = getServicesByDepartment(departmentId);
  const departmentServiceIds = departmentServices.map((s) => s.id);

  return todayAppointments.filter((appointment) =>
    departmentServiceIds.includes(appointment.serviceId)
  );
};

// Get class sessions by department
export const getClassSessionsByDepartment = (departmentId: string) => {
  const departmentServices = getServicesByDepartment(departmentId);
  const departmentServiceIds = departmentServices.map((s) => s.id);

  return classSessions.filter((session) =>
    departmentServiceIds.includes(session.service_id)
  );
};

// Get appointment counts by department for today
export const getAppointmentCountsByDepartment = () => {
  const counts: { [key: string]: number } = {};

  Object.keys(departmentCategories).forEach((departmentId) => {
    counts[departmentId] = getAppointmentsByDepartment(departmentId).length;
  });

  return counts;
};

// Filter practitioners by department and location
export const getFilteredPractitionersByDepartmentAndLocation = (
  departmentId: string,
  locationId: string
) => {
  let filteredPractitioners = getPractitionersByDepartment(departmentId);

  if (locationId !== "all") {
    filteredPractitioners = filteredPractitioners.filter(
      (p) => p.locationId === locationId && p.isActive
    );
  } else {
    filteredPractitioners = filteredPractitioners.filter((p) => p.isActive);
  }

  return filteredPractitioners;
};

// Filter rooms by department and location
export const getFilteredRoomsByDepartmentAndLocation = (
  departmentId: string,
  locationId: string
) => {
  let filteredRooms = getRoomsByDepartment(departmentId);

  if (locationId !== "all") {
    filteredRooms = filteredRooms.filter(
      (r) => r.locationId === locationId && r.isActive
    );
  } else {
    filteredRooms = filteredRooms.filter((r) => r.isActive);
  }

  return filteredRooms;
};

// Get appointments for column filtered by department
export const getAppointmentsForColumnByDepartment = (
  columnId: string,
  viewMode: "practitioner" | "room",
  departmentId: string
) => {
  const departmentAppointments = getAppointmentsByDepartment(departmentId);

  if (viewMode === "practitioner") {
    return departmentAppointments.filter(
      (apt) => apt.practitionerId === columnId
    );
  } else {
    return departmentAppointments.filter((apt) => apt.roomId === columnId);
  }
};

// Get class sessions for column filtered by department
export const getClassSessionsForColumnByDepartment = (
  columnId: string,
  viewMode: "practitioner" | "room",
  departmentId: string,
  selectedDate: Date,
  selectedLocation: string
) => {
  const today = selectedDate.toISOString().split("T")[0];
  const departmentSessions = getClassSessionsByDepartment(departmentId);

  let filteredSessions = departmentSessions.filter(
    (session) => session.date === today
  );

  if (viewMode === "practitioner") {
    filteredSessions = filteredSessions.filter((session) =>
      session.instructor_ids.includes(columnId)
    );
  } else {
    filteredSessions = filteredSessions.filter(
      (session) => session.room_id === columnId
    );
  }

  if (selectedLocation !== "all") {
    filteredSessions = filteredSessions.filter(
      (session) => session.locationId === selectedLocation
    );
  }

  return filteredSessions;
};

// Get department summary for today
export const getDepartmentSummary = (departmentId: string) => {
  const appointments = getAppointmentsByDepartment(departmentId);
  const confirmedAppointments = appointments.filter(
    (apt) => apt.status === "confirmed"
  );
  const totalRevenue = appointments.reduce((sum, apt) => sum + apt.price, 0);

  return {
    totalAppointments: appointments.length,
    confirmedAppointments: confirmedAppointments.length,
    totalRevenue,
    departmentServices: getServicesByDepartment(departmentId).length,
    departmentPractitioners: getPractitionersByDepartment(departmentId).length,
    departmentRooms: getRoomsByDepartment(departmentId).length,
  };
};
