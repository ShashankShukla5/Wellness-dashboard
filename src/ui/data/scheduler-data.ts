// Locations
export const locations = [
  {
    id: "loc_main",
    name: "Main Location",
    address: "123 Wellness Ave, Downtown",
    isActive: true,
  },
  {
    id: "loc_north",
    name: "North Branch",
    address: "456 Health St, North District",
    isActive: true,
  },
  {
    id: "loc_spa",
    name: "Spa Center",
    address: "789 Relaxation Blvd, Spa District",
    isActive: true,
  },
];

// Practitioners with location assignments
export const practitioners = [
  {
    id: "prac_001",
    name: "John Smith",
    avatar: "https://github.com/yusufhilmi.png",
    specialties: ["Personal Training", "Fitness"],
    locationId: "loc_main",
    isActive: true,
    workingHours: {
      start: "07:00",
      end: "19:00",
    },
    color: "#3B82F6", // Blue
  },
  {
    id: "prac_002",
    name: "Emma Wilson",
    avatar: "https://github.com/kdrnp.png",
    specialties: ["Yoga", "Pilates", "Meditation"],
    locationId: "loc_main",
    isActive: true,
    workingHours: {
      start: "08:00",
      end: "18:00",
    },
    color: "#10B981", // Green
  },
  {
    id: "prac_003",
    name: "Lisa Rodriguez",
    avatar: "https://github.com/yahyabedirhan.png",
    specialties: ["Massage", "Spa Treatments"],
    locationId: "loc_spa",
    isActive: true,
    workingHours: {
      start: "09:00",
      end: "17:00",
    },
    color: "#8B5CF6", // Purple
  },
  {
    id: "prac_004",
    name: "David Park",
    avatar: "https://github.com/denizbuyuktas.png",
    specialties: ["Pilates", "Rehabilitation"],
    locationId: "loc_north",
    isActive: true,
    workingHours: {
      start: "08:00",
      end: "16:00",
    },
    color: "#F59E0B", // Amber
  },
  {
    id: "prac_005",
    name: "Dr. Amanda Foster",
    avatar: "https://github.com/shoaibux1.png",
    specialties: ["Nutrition", "Wellness Consultation"],
    locationId: "loc_main",
    isActive: true,
    workingHours: {
      start: "10:00",
      end: "18:00",
    },
    color: "#EF4444", // Red
  },
];

// Treatment rooms with location assignments
export const rooms = [
  {
    id: "room_001",
    name: "Studio A",
    type: "Group Class",
    capacity: 20,
    locationId: "loc_main",
    isActive: true,
    equipment: ["Yoga Mats", "Sound System", "Mirrors"],
    color: "#06B6D4", // Cyan
  },
  {
    id: "room_002",
    name: "Private Room 1",
    type: "Individual Treatment",
    capacity: 2,
    locationId: "loc_main",
    isActive: true,
    equipment: ["Massage Table", "Sound System"],
    color: "#84CC16", // Lime
  },
  {
    id: "room_003",
    name: "Spa Suite 1",
    type: "Spa Treatment",
    capacity: 1,
    locationId: "loc_spa",
    isActive: true,
    equipment: ["Massage Table", "Aromatherapy", "Hot Stones"],
    color: "#EC4899", // Pink
  },
  {
    id: "room_004",
    name: "Fitness Studio",
    type: "Personal Training",
    capacity: 4,
    locationId: "loc_north",
    isActive: true,
    equipment: ["Free Weights", "Cardio Equipment", "Mirrors"],
    color: "#F97316", // Orange
  },
  {
    id: "room_005",
    name: "Consultation Room",
    type: "Consultation",
    capacity: 3,
    locationId: "loc_main",
    isActive: true,
    equipment: ["Desk", "Chairs", "Whiteboard"],
    color: "#6366F1", // Indigo
  },
  {
    id: "room_006",
    name: "Spa Suite 2",
    type: "Spa Treatment",
    capacity: 1,
    locationId: "loc_spa",
    isActive: true,
    equipment: ["Massage Table", "Aromatherapy", "Facial Equipment"],
    color: "#8B5CF6", // Purple
  },
];

// Services (matching services-data structure for scheduler)
export const services = [
  {
    id: "srv_001",
    name: "Deep Tissue Massage",
    duration: 60,
    price: 120,
    category: "spa",
    kind: "appointment", // Individual appointment
    requiresPractitioner: true,
    requiresRoom: true,
  },
  {
    id: "srv_002",
    name: "Hot Stone Therapy",
    duration: 90,
    price: 180,
    category: "spa",
    kind: "appointment", // Individual appointment
    requiresPractitioner: true,
    requiresRoom: true,
  },
  {
    id: "srv_003",
    name: "Personal Training",
    duration: 60,
    price: 85,
    category: "fitness",
    kind: "appointment", // Individual appointment
    requiresPractitioner: true,
    requiresRoom: true,
  },
  {
    id: "srv_004",
    name: "Yoga Flow Class",
    duration: 75,
    price: 25,
    category: "fitness",
    kind: "group_class", // Group class with predefined slots
    requiresPractitioner: true,
    requiresRoom: true,
  },
  {
    id: "srv_005",
    name: "HIIT Bootcamp",
    duration: 45,
    price: 30,
    category: "fitness",
    kind: "group_class", // Group class with predefined slots
    requiresPractitioner: true,
    requiresRoom: true,
  },
  {
    id: "srv_006",
    name: "Couples Spa Package",
    duration: 120,
    price: 350,
    category: "events",
    kind: "appointment", // Individual appointment
    requiresPractitioner: true,
    requiresRoom: true,
  },
  {
    id: "srv_007",
    name: "Corporate Wellness Day",
    duration: 480,
    price: 2500,
    category: "events",
    kind: "appointment", // Individual appointment
    requiresPractitioner: true,
    requiresRoom: true,
  },
  {
    id: "srv_008",
    name: "Pilates Reformer",
    duration: 50,
    price: 55,
    category: "fitness",
    kind: "group_class", // Group class with predefined slots
    requiresPractitioner: true,
    requiresRoom: true,
  },
  {
    id: "srv_009",
    name: "Facial Treatment",
    duration: 60,
    price: 95,
    category: "spa",
    kind: "appointment", // Individual appointment
    requiresPractitioner: true,
    requiresRoom: true,
  },
  {
    id: "srv_010",
    name: "Aqua Fitness",
    duration: 45,
    price: 20,
    category: "fitness",
    kind: "group_class", // Group class with predefined slots
    requiresPractitioner: true,
    requiresRoom: true,
  },
];

// Sample appointments for today
export const todayAppointments = [
  {
    id: "apt_001",
    memberId: "mem_001",
    memberName: "Richard Harris",
    memberAvatar: "https://github.com/yusufhilmi.png",
    memberEmail: "richard.harris@email.com",
    memberPhone: "(555) 123-4567",
    serviceId: "serv_002",
    serviceName: "Yoga Class",
    practitionerId: "prac_002",
    practitionerName: "Emma Wilson",
    roomId: "room_001",
    roomName: "Studio A",
    locationId: "loc_main",
    startTime: "09:00",
    endTime: "10:30",
    duration: 90,
    status: "confirmed",
    price: 25,
    notes: "First time yoga student",
  },
  {
    id: "apt_002",
    memberId: "mem_002",
    memberName: "Sarah Mitchell",
    memberAvatar: "https://github.com/kdrnp.png",
    memberEmail: "sarah.mitchell@email.com",
    memberPhone: "(555) 234-5678",
    serviceId: "serv_003",
    serviceName: "Deep Tissue Massage",
    practitionerId: "prac_003",
    practitionerName: "Lisa Rodriguez",
    roomId: "room_003",
    roomName: "Spa Suite 1",
    locationId: "loc_spa",
    startTime: "11:00",
    endTime: "12:15",
    duration: 75,
    status: "confirmed",
    price: 120,
    notes: "Focus on shoulders and back",
  },
  {
    id: "apt_003",
    memberId: "mem_003",
    memberName: "Michael Chen",
    memberAvatar: "https://github.com/yahyabedirhan.png",
    memberEmail: "michael.chen@email.com",
    memberPhone: "(555) 345-6789",
    serviceId: "serv_001",
    serviceName: "Personal Training",
    practitionerId: "prac_001",
    practitionerName: "John Smith",
    roomId: "room_004",
    roomName: "Fitness Studio",
    locationId: "loc_north",
    startTime: "13:00",
    endTime: "14:00",
    duration: 60,
    status: "confirmed",
    price: 85,
    notes: "Strength training focus",
  },
  {
    id: "apt_004",
    memberId: "mem_004",
    memberName: "Jennifer Adams",
    memberAvatar: "https://github.com/denizbuyuktas.png",
    memberEmail: "jennifer.adams@email.com",
    memberPhone: "(555) 456-7890",
    serviceId: "serv_004",
    serviceName: "Nutrition Consultation",
    practitionerId: "prac_005",
    practitionerName: "Dr. Amanda Foster",
    roomId: "room_005",
    roomName: "Consultation Room",
    locationId: "loc_main",
    startTime: "14:00",
    endTime: "14:45",
    duration: 45,
    status: "confirmed",
    price: 75,
    notes: "Weight management plan",
  },
  {
    id: "apt_005",
    memberId: "mem_005",
    memberName: "Robert Taylor",
    memberAvatar: "https://github.com/shoaibux1.png",
    memberEmail: "robert.taylor@email.com",
    memberPhone: "(555) 567-8901",
    serviceId: "serv_005",
    serviceName: "Pilates Session",
    practitionerId: "prac_004",
    practitionerName: "David Park",
    roomId: "room_004",
    roomName: "Fitness Studio",
    locationId: "loc_north",
    startTime: "15:00",
    endTime: "16:00",
    duration: 60,
    status: "confirmed",
    price: 65,
    notes: "Core strengthening",
  },
  {
    id: "apt_006",
    memberId: "mem_006",
    memberName: "Emily Johnson",
    memberAvatar: "https://github.com/yusufhilmi.png",
    memberEmail: "emily.johnson@email.com",
    memberPhone: "(555) 678-9012",
    serviceId: "serv_002",
    serviceName: "Yoga Class",
    practitionerId: "prac_002",
    practitionerName: "Emma Wilson",
    roomId: "room_001",
    roomName: "Studio A",
    locationId: "loc_main",
    startTime: "16:00",
    endTime: "17:30",
    duration: 90,
    status: "confirmed",
    price: 25,
    notes: "Advanced level",
  },
];

// Time slots for the scheduler (7 AM to 7 PM)
export const timeSlots = [
  "07:00",
  "07:30",
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
];

// View mode options
export const viewModes = [
  { id: "practitioner", label: "Practitioner", icon: "UserIcon" },
  { id: "room", label: "Room", icon: "BuildingIcon" },
];

// Status configuration
export const appointmentStatusConfig = {
  confirmed: {
    label: "Confirmed",
    color: "bg-green-100 text-green-800 border-green-200",
    dotColor: "bg-green-500",
  },
  pending: {
    label: "Pending",
    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
    dotColor: "bg-yellow-500",
  },
  cancelled: {
    label: "Cancelled",
    color: "bg-red-100 text-red-800 border-red-200",
    dotColor: "bg-red-500",
  },
  completed: {
    label: "Completed",
    color: "bg-blue-100 text-blue-800 border-blue-200",
    dotColor: "bg-blue-500",
  },
  "no-show": {
    label: "No Show",
    color: "bg-gray-100 text-gray-800 border-gray-200",
    dotColor: "bg-gray-500",
  },
};

// Helper functions
export const getAppointmentsByPractitioner = (practitionerId: string) => {
  return todayAppointments.filter(
    (apt) => apt.practitionerId === practitionerId
  );
};

export const getAppointmentsByRoom = (roomId: string) => {
  return todayAppointments.filter((apt) => apt.roomId === roomId);
};

export const getAppointmentsByLocation = (locationId: string) => {
  return todayAppointments.filter((apt) => apt.locationId === locationId);
};

export const getPractitionersByLocation = (locationId: string) => {
  return practitioners.filter(
    (prac) => prac.locationId === locationId && prac.isActive
  );
};

export const getRoomsByLocation = (locationId: string) => {
  return rooms.filter(
    (room) => room.locationId === locationId && room.isActive
  );
};

export const getLocationById = (locationId: string) => {
  return locations.find((loc) => loc.id === locationId);
};

export const getPractitionerById = (practitionerId: string) => {
  return practitioners.find((prac) => prac.id === practitionerId);
};

export const getRoomById = (roomId: string) => {
  return rooms.find((room) => room.id === roomId);
};

// Class sessions for group classes (matching services-data IDs)
export const classSessions = [
  // Yoga Flow Class sessions (srv_004)
  {
    id: "session_001",
    service_id: "srv_004", // Yoga Flow Class
    start: "09:00",
    end: "10:15", // 75 minutes
    date: new Date().toISOString().split("T")[0], // Today
    instructor_ids: ["prac_002"],
    room_id: "room_001",
    capacity: 20,
    booked_count: 12,
    locationId: "loc_main",
    bufferBeforeMinutes: 15, // Setup time
    bufferAfterMinutes: 10, // Cleanup time
  },
  {
    id: "session_002",
    service_id: "srv_004", // Yoga Flow Class
    start: "16:00",
    end: "17:15", // 75 minutes
    date: new Date().toISOString().split("T")[0], // Today
    instructor_ids: ["prac_002"],
    room_id: "room_001",
    capacity: 20,
    booked_count: 8,
    locationId: "loc_main",
    bufferBeforeMinutes: 15, // Setup time
    bufferAfterMinutes: 10, // Cleanup time
  },
  {
    id: "session_003",
    service_id: "srv_004", // Yoga Flow Class
    start: "10:00",
    end: "11:15", // 75 minutes
    date: new Date(Date.now() + 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0], // Tomorrow
    instructor_ids: ["prac_002"],
    room_id: "room_001",
    capacity: 20,
    booked_count: 5,
    locationId: "loc_main",
    bufferBeforeMinutes: 15, // Setup time
    bufferAfterMinutes: 10, // Cleanup time
  },
  {
    id: "session_009",
    service_id: "srv_004", // Yoga Flow Class
    start: "18:30",
    end: "19:45", // 75 minutes
    date: new Date(Date.now() + 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0], // Tomorrow
    instructor_ids: ["prac_002"],
    room_id: "room_001",
    capacity: 20,
    booked_count: 14,
    locationId: "loc_main",
    bufferBeforeMinutes: 15, // Setup time
    bufferAfterMinutes: 10, // Cleanup time
  },
  // HIIT Bootcamp sessions (srv_005)
  {
    id: "session_004",
    service_id: "srv_005", // HIIT Bootcamp
    start: "07:00",
    end: "07:45", // 45 minutes
    date: new Date().toISOString().split("T")[0], // Today
    instructor_ids: ["prac_001"],
    room_id: "room_004",
    capacity: 15,
    booked_count: 15, // Full
    locationId: "loc_north",
    bufferBeforeMinutes: 10, // Setup time
    bufferAfterMinutes: 15, // Cleanup time
  },
  {
    id: "session_005",
    service_id: "srv_005", // HIIT Bootcamp
    start: "18:00",
    end: "18:45", // 45 minutes
    date: new Date().toISOString().split("T")[0], // Today
    instructor_ids: ["prac_001"],
    room_id: "room_004",
    capacity: 15,
    booked_count: 9,
    locationId: "loc_north",
    bufferBeforeMinutes: 10, // Setup time
    bufferAfterMinutes: 15, // Cleanup time
  },
  {
    id: "session_006",
    service_id: "srv_005", // HIIT Bootcamp
    start: "08:00",
    end: "08:45", // 45 minutes
    date: new Date(Date.now() + 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0], // Tomorrow
    instructor_ids: ["prac_001"],
    room_id: "room_004",
    capacity: 15,
    booked_count: 3,
    locationId: "loc_north",
    bufferBeforeMinutes: 10, // Setup time
    bufferAfterMinutes: 15, // Cleanup time
  },
  {
    id: "session_010",
    service_id: "srv_005", // HIIT Bootcamp
    start: "19:00",
    end: "19:45", // 45 minutes
    date: new Date(Date.now() + 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0], // Tomorrow
    instructor_ids: ["prac_001"],
    room_id: "room_004",
    capacity: 15,
    booked_count: 7,
    locationId: "loc_north",
    bufferBeforeMinutes: 10, // Setup time
    bufferAfterMinutes: 15, // Cleanup time
  },
  // Pilates Reformer sessions (srv_008)
  {
    id: "session_007",
    service_id: "srv_008", // Pilates Reformer
    start: "10:00",
    end: "10:50", // 50 minutes
    date: new Date().toISOString().split("T")[0], // Today
    instructor_ids: ["prac_004"],
    room_id: "room_002",
    capacity: 6,
    booked_count: 4,
    locationId: "loc_main",
    bufferBeforeMinutes: 5, // Setup time
    bufferAfterMinutes: 10, // Cleanup time
  },
  {
    id: "session_008",
    service_id: "srv_008", // Pilates Reformer
    start: "15:00",
    end: "15:50", // 50 minutes
    date: new Date().toISOString().split("T")[0], // Today
    instructor_ids: ["prac_004"],
    room_id: "room_002",
    capacity: 6,
    booked_count: 6, // Full
    locationId: "loc_main",
    bufferBeforeMinutes: 5, // Setup time
    bufferAfterMinutes: 10, // Cleanup time
  },
  {
    id: "session_011",
    service_id: "srv_008", // Pilates Reformer
    start: "09:00",
    end: "09:50", // 50 minutes
    date: new Date(Date.now() + 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0], // Tomorrow
    instructor_ids: ["prac_004"],
    room_id: "room_002",
    capacity: 6,
    booked_count: 2,
    locationId: "loc_main",
    bufferBeforeMinutes: 5, // Setup time
    bufferAfterMinutes: 10, // Cleanup time
  },
  {
    id: "session_012",
    service_id: "srv_008", // Pilates Reformer
    start: "17:00",
    end: "17:50", // 50 minutes
    date: new Date(Date.now() + 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0], // Tomorrow
    instructor_ids: ["prac_004"],
    room_id: "room_002",
    capacity: 6,
    booked_count: 3,
    locationId: "loc_main",
    bufferBeforeMinutes: 5, // Setup time
    bufferAfterMinutes: 10, // Cleanup time
  },
  // Aqua Fitness sessions (srv_010)
  {
    id: "session_013",
    service_id: "srv_010", // Aqua Fitness
    start: "11:00",
    end: "11:45", // 45 minutes
    date: new Date().toISOString().split("T")[0], // Today
    instructor_ids: ["prac_005"],
    room_id: "room_005", // Pool area
    capacity: 16,
    booked_count: 8,
    locationId: "loc_main",
    bufferBeforeMinutes: 10, // Setup time
    bufferAfterMinutes: 10, // Cleanup time
  },
  {
    id: "session_014",
    service_id: "srv_010", // Aqua Fitness
    start: "14:00",
    end: "14:45", // 45 minutes
    date: new Date(Date.now() + 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0], // Tomorrow
    instructor_ids: ["prac_005"],
    room_id: "room_005", // Pool area
    capacity: 16,
    booked_count: 5,
    locationId: "loc_main",
    bufferBeforeMinutes: 10, // Setup time
    bufferAfterMinutes: 10, // Cleanup time
  },
];

// Helper functions for class sessions
export const getClassSessionsByService = (serviceId: string, date?: string) => {
  let sessions = classSessions.filter(
    (session) => session.service_id === serviceId
  );
  if (date) {
    sessions = sessions.filter((session) => session.date === date);
  }
  return sessions;
};

export const getAvailableClassSessions = (
  serviceId: string,
  date?: string,
  locationId?: string
) => {
  let sessions = getClassSessionsByService(serviceId, date);
  if (locationId && locationId !== "all") {
    sessions = sessions.filter((session) => session.locationId === locationId);
  }
  // Only return sessions with remaining capacity
  return sessions.filter((session) => session.capacity > session.booked_count);
};

export const getClassSessionById = (sessionId: string) => {
  return classSessions.find((session) => session.id === sessionId);
};

export const getRemainingCapacity = (session: any) => {
  return session.capacity - session.booked_count;
};

// Buffer time helper functions
export const getSessionBufferTimes = (session: any) => {
  const bufferBefore = session.bufferBeforeMinutes || 0;
  const bufferAfter = session.bufferAfterMinutes || 0;

  const [startHours, startMinutes] = session.start.split(":").map(Number);
  const [endHours, endMinutes] = session.end.split(":").map(Number);

  const startTime = new Date();
  startTime.setHours(startHours, startMinutes, 0, 0);

  const endTime = new Date();
  endTime.setHours(endHours, endMinutes, 0, 0);

  const bufferStartTime = new Date(startTime.getTime() - bufferBefore * 60000);
  const bufferEndTime = new Date(endTime.getTime() + bufferAfter * 60000);

  return {
    bufferStart: `${bufferStartTime.getHours().toString().padStart(2, "0")}:${bufferStartTime.getMinutes().toString().padStart(2, "0")}`,
    bufferEnd: `${bufferEndTime.getHours().toString().padStart(2, "0")}:${bufferEndTime.getMinutes().toString().padStart(2, "0")}`,
    classStart: session.start,
    classEnd: session.end,
    bufferBeforeMinutes: bufferBefore,
    bufferAfterMinutes: bufferAfter,
  };
};

// Check if a time range conflicts with any class buffer
export const checkBufferConflict = (
  proposedStart: string,
  proposedEnd: string,
  practitionerId?: string,
  roomId?: string,
  date?: string
) => {
  const targetDate = date || new Date().toISOString().split("T")[0];
  const sessionsToCheck = classSessions.filter(
    (session) => session.date === targetDate
  );

  for (const session of sessionsToCheck) {
    // Check if this session affects the same resources
    const affectsResources =
      (practitionerId && session.instructor_ids.includes(practitionerId)) ||
      (roomId && session.room_id === roomId);

    if (affectsResources) {
      const bufferTimes = getSessionBufferTimes(session);

      // Check for overlap with buffer times
      if (
        timeRangesOverlap(
          proposedStart,
          proposedEnd,
          bufferTimes.bufferStart,
          bufferTimes.bufferEnd
        )
      ) {
        return {
          hasConflict: true,
          conflictType: "buffer",
          sessionId: session.id,
          serviceName:
            services.find((s) => s.id === session.service_id)?.name ||
            "Unknown Class",
          bufferType: timeRangesOverlap(
            proposedStart,
            proposedEnd,
            bufferTimes.bufferStart,
            bufferTimes.classStart
          )
            ? "setup"
            : "cleanup",
        };
      }
    }
  }

  return { hasConflict: false };
};

// Helper function to check if two time ranges overlap
const timeRangesOverlap = (
  start1: string,
  end1: string,
  start2: string,
  end2: string
) => {
  const [s1h, s1m] = start1.split(":").map(Number);
  const [e1h, e1m] = end1.split(":").map(Number);
  const [s2h, s2m] = start2.split(":").map(Number);
  const [e2h, e2m] = end2.split(":").map(Number);

  const start1Minutes = s1h * 60 + s1m;
  const end1Minutes = e1h * 60 + e1m;
  const start2Minutes = s2h * 60 + s2m;
  const end2Minutes = e2h * 60 + e2m;

  return start1Minutes < end2Minutes && end1Minutes > start2Minutes;
};

// Get all buffer periods for a specific date and resource
export const getBufferPeriods = (
  date?: string,
  practitionerId?: string,
  roomId?: string
) => {
  const targetDate = date || new Date().toISOString().split("T")[0];
  const sessionsToCheck = classSessions.filter((session) => {
    const matchesDate = session.date === targetDate;
    const matchesResources =
      (practitionerId && session.instructor_ids.includes(practitionerId)) ||
      (roomId && session.room_id === roomId);

    return matchesDate && (matchesResources || (!practitionerId && !roomId));
  });

  return sessionsToCheck.map((session) => {
    const bufferTimes = getSessionBufferTimes(session);
    const service = services.find((s) => s.id === session.service_id);

    return {
      sessionId: session.id,
      serviceName: service?.name || "Unknown Class",
      ...bufferTimes,
      practitionerIds: session.instructor_ids,
      roomId: session.room_id,
    };
  });
};

// Calculate appointment position and height for timeline
export const calculateAppointmentPosition = (
  startTime: string,
  duration: number
) => {
  const [hours, minutes] = startTime.split(":").map(Number);
  const startMinutes = hours * 60 + minutes;
  const startOfDay = 7 * 60; // 7 AM in minutes

  const top = ((startMinutes - startOfDay) / 30) * 40; // 40px per 30-minute slot
  const height = (duration / 30) * 40;

  return { top, height };
};

// Calculate buffer position and height for timeline
export const calculateBufferPosition = (
  bufferStart: string,
  bufferEnd: string
) => {
  const [startHours, startMinutes] = bufferStart.split(":").map(Number);
  const [endHours, endMinutes] = bufferEnd.split(":").map(Number);

  const startMinutesTotal = startHours * 60 + startMinutes;
  const endMinutesTotal = endHours * 60 + endMinutes;
  const duration = endMinutesTotal - startMinutesTotal;

  const startOfDay = 7 * 60; // 7 AM in minutes
  const top = ((startMinutesTotal - startOfDay) / 30) * 40; // 40px per 30-minute slot
  const height = (duration / 30) * 40;

  return { top, height };
};
