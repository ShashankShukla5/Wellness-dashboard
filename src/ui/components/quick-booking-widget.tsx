import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  SearchIcon,
  ZapIcon,
  HeartHandshakeIcon,
  DumbbellIcon,
  PartyPopperIcon,
  PlusIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EyeIcon,
} from "lucide-react";
import { services } from "@/ui/data/services-data";
import { commissionUtils, currentUser } from "@/ui/data/commission-data";

interface QuickBookingWidgetProps {
  onBookingCreate: (booking: any) => void;
  onOpenFullBooking: () => void;
}

// Popular services for quick access (without specific therapists)
const popularServices = services
  .filter((service) => service.isPopular && service.status === "active")
  .map((service) => ({
    ...service,
    // Remove specific practitioner to avoid therapist conflicts
    practitioner: "Available Staff",
    // Group similar services
    displayTitle: service.title,
  }));

// Generate comprehensive time slots for the day
const getAllTimeSlots = () => {
  const slots = [];
  const startHour = 8; // 8 AM
  const endHour = 18; // 6 PM

  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const timeString = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
      const displayTime = new Date();
      displayTime.setHours(hour, minute);

      // Simulate availability (some slots might be booked)
      const isAvailable = Math.random() > 0.3; // 70% availability rate
      const isPopular = Math.random() > 0.7; // 30% are popular times

      slots.push({
        value: timeString,
        label: displayTime.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }),
        isAvailable,
        isPopular,
        practitioner: isAvailable
          ? ["Lisa Rodriguez", "John Smith", "Emma Wilson", "David Park"][
              Math.floor(Math.random() * 4)
            ]
          : null,
      });
    }
  }

  return slots;
};

// Get quick time slots (next available slots)
const getQuickTimeSlots = () => {
  const allSlots = getAllTimeSlots();
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  return allSlots
    .filter((slot) => {
      const [hour, minute] = slot.value.split(":").map(Number);
      const slotTime = hour * 60 + minute;
      const currentTime = currentHour * 60 + currentMinute;

      return slotTime > currentTime && slot.isAvailable;
    })
    .slice(0, 8);
};

const getDepartmentIcon = (category: string) => {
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

// Helper function to get appropriate staff ID for service category
const getStaffIdByService = (category: string): string => {
  // This would typically be a lookup from a staff database based on availability
  // For demo purposes, we'll assign staff based on service category
  const staffByCategory: Record<string, string> = {
    spa: "staff_001", // Lisa Rodriguez
    fitness: "staff_003", // John Smith
    events: "staff_006", // Amanda Foster
  };
  return staffByCategory[category] || "staff_001"; // Default to spa therapist
};

const getDepartmentColor = (category: string) => {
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

export default function QuickBookingWidget({
  onBookingCreate,
  onOpenFullBooking,
}: QuickBookingWidgetProps) {
  const [memberSearch, setMemberSearch] = useState("");
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [selectedService, setSelectedService] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serviceSearch, setServiceSearch] = useState("");
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);
  const [showTimeSlots, setShowTimeSlots] = useState(false);
  const [timeSlotPage, setTimeSlotPage] = useState(0);
  const [viewMode, setViewMode] = useState<"quick" | "all">("quick");

  const SLOTS_PER_PAGE = 6;
  const allTimeSlots = getAllTimeSlots();
  const quickTimeSlots = getQuickTimeSlots();

  const currentSlots =
    viewMode === "quick"
      ? quickTimeSlots
      : allTimeSlots.filter((slot) => slot.isAvailable);
  const totalPages = Math.ceil(currentSlots.length / SLOTS_PER_PAGE);
  const currentPageSlots = currentSlots.slice(
    timeSlotPage * SLOTS_PER_PAGE,
    (timeSlotPage + 1) * SLOTS_PER_PAGE
  );

  // Mock member search results
  const mockMembers = [
    {
      id: "M001",
      name: "Richard Harris",
      avatar: "https://github.com/yusufhilmi.png",
    },
    {
      id: "M002",
      name: "Michael Chen",
      avatar: "https://github.com/yahyabedirhan.png",
    },
    {
      id: "M003",
      name: "Sarah Mitchell",
      avatar: "https://github.com/kdrnp.png",
    },
    {
      id: "M004",
      name: "Jennifer Adams",
      avatar: "https://github.com/denizbuyuktas.png",
    },
  ];

  const filteredMembers = memberSearch
    ? mockMembers.filter(
        (member) =>
          member.name.toLowerCase().includes(memberSearch.toLowerCase()) ||
          member.id.toLowerCase().includes(memberSearch.toLowerCase())
      )
    : [];

  // Filter services based on search
  const filteredServices = serviceSearch
    ? popularServices.filter(
        (service) =>
          service.title.toLowerCase().includes(serviceSearch.toLowerCase()) ||
          service.category
            .toLowerCase()
            .includes(serviceSearch.toLowerCase()) ||
          service.tags?.some((tag) =>
            tag.toLowerCase().includes(serviceSearch.toLowerCase())
          )
      )
    : popularServices;

  const selectedServiceDetails = selectedService
    ? filteredServices.find((s) => s.id === selectedService)
    : null;

  const handleQuickBook = async () => {
    if (!selectedMember || !selectedService || !selectedTime) return;

    setIsSubmitting(true);

    const service = filteredServices.find((s) => s.id === selectedService);
    const today = new Date().toISOString().split("T")[0];

    const booking = {
      id: `booking_${Date.now()}`,
      memberId: selectedMember.id,
      memberName: selectedMember.name,
      serviceId: selectedService,
      serviceName: service?.title,
      practitioner: "Available Staff", // Will be assigned based on availability
      date: today,
      time: selectedTime,
      duration: service?.duration,
      price: service?.discountPrice || service?.price,
      category: service?.category,
      notes: "Quick booking from front desk",
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    // Create commission transactions for the service
    const commissionTransactions = [];

    // Commission for the service provider (using a default staff ID for quick booking)
    const serviceCommissions = commissionUtils.createCommissionTransaction({
      bookingId: booking.id,
      staffId: getStaffIdByService(service?.category || "spa"), // Get appropriate staff for service type
      customerId: selectedMember.id,
      customerName: selectedMember.name,
      serviceId: selectedService,
      serviceName: service?.title || "",
      amount: service?.discountPrice || service?.price || 0,
      transactionType: "service",
    });
    commissionTransactions.push(...serviceCommissions);

    // Commission for the front desk staff who created the booking
    const frontDeskCommissions = commissionUtils.createCommissionTransaction({
      bookingId: booking.id,
      staffId: currentUser.id, // Front desk staff who created the booking
      customerId: selectedMember.id,
      customerName: selectedMember.name,
      serviceId: selectedService,
      serviceName: service?.title || "",
      amount: service?.discountPrice || service?.price || 0,
      transactionType: "service",
    });
    // Only add front desk commission if they have different commission rules
    if (currentUser.role === "front_desk") {
      commissionTransactions.push(...frontDeskCommissions);
    }

    // Add commission data to booking
    booking.commissionTransactions = commissionTransactions;

    // Log commission transactions for tracking
    if (commissionTransactions.length > 0) {
      console.log(
        "Quick booking commission transactions created:",
        commissionTransactions
      );
      // In a real app, these would be saved to the database
    }

    setTimeout(() => {
      setShowSuccessAnimation(true);
      setTimeout(() => {
        onBookingCreate(booking);
        setIsSubmitting(false);
        setShowSuccessAnimation(false);
        // Reset form
        setMemberSearch("");
        setSelectedMember(null);
        setSelectedService("");
        setSelectedTime("");
        setServiceSearch("");
        setShowTimeSlots(false);
      }, 2000);
    }, 1000);
  };

  const canQuickBook = selectedMember && selectedService && selectedTime;

  // Auto-show time slots when service and member are selected
  React.useEffect(() => {
    if (selectedService && selectedMember && !showTimeSlots) {
      // Small delay for better UX
      const timer = setTimeout(() => setShowTimeSlots(true), 300);
      return () => clearTimeout(timer);
    }
  }, [selectedService, selectedMember, showTimeSlots]);

  // Reset pagination when view mode changes
  React.useEffect(() => {
    setTimeSlotPage(0);
  }, [viewMode]);

  const handleTimeSlotNavigation = (direction: "prev" | "next") => {
    if (direction === "prev" && timeSlotPage > 0) {
      setTimeSlotPage(timeSlotPage - 1);
    } else if (direction === "next" && timeSlotPage < totalPages - 1) {
      setTimeSlotPage(timeSlotPage + 1);
    }
  };

  const handleViewModeToggle = () => {
    setViewMode(viewMode === "quick" ? "all" : "quick");
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <ZapIcon className="w-5 h-5 text-indigo-600" />

        <span className="text-lg font-semibold text-slate-900">
          Quick Booking
        </span>
      </div>

      <div className="space-y-4">
        {/* Horizontal Layout for XL screens */}
        <div className="hidden xl:block">
          <div className="grid grid-cols-12 gap-4 items-start">
            {/* Member Search - 3 cols */}
            <div className="col-span-3">
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                Member
              </label>
              {selectedMember ? (
                <div className="flex items-center justify-between p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                      <UserIcon className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900 text-sm">
                        {selectedMember.name}
                      </div>
                      <div className="text-xs text-slate-600">
                        {selectedMember.id}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedMember(null)}
                    className="h-6 w-6 p-0"
                  >
                    ×
                  </Button>
                </div>
              ) : (
                <div className="relative">
                  <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

                  <Input
                    placeholder="Search member by name or ID..."
                    value={memberSearch}
                    onChange={(e) => setMemberSearch(e.target.value)}
                    className="pl-10"
                  />

                  {filteredMembers.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-40 overflow-y-auto">
                      {filteredMembers.map((member) => (
                        <button
                          key={member.id}
                          onClick={() => {
                            setSelectedMember(member);
                            setMemberSearch("");
                          }}
                          className="w-full flex items-center space-x-3 p-3 hover:bg-slate-50 text-left"
                        >
                          <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center">
                            <UserIcon className="w-3 h-3 text-slate-600" />
                          </div>
                          <div>
                            <div className="font-medium text-sm text-slate-900">
                              {member.name}
                            </div>
                            <div className="text-xs text-slate-600">
                              {member.id}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Service Search - 3 cols */}
            <div className="col-span-3">
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                Service
              </label>
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

                <Input
                  placeholder="Search services..."
                  value={serviceSearch}
                  onChange={(e) => setServiceSearch(e.target.value)}
                  className="pl-10 text-sm"
                />
              </div>
            </div>

            {/* Popular Services - 4 cols */}
            <div className="col-span-4">
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                Popular Services
              </label>
              <div className="flex flex-wrap gap-2">
                {filteredServices.slice(0, 6).map((service) => (
                  <button
                    key={service.id}
                    className={`px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
                      selectedService === service.id
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                    onClick={() => setSelectedService(service.id)}
                  >
                    <div className="flex items-center space-x-2">
                      <div
                        className={`p-1 rounded ${selectedService === service.id ? "bg-white/20" : getDepartmentColor(service.category)}`}
                      >
                        {getDepartmentIcon(service.category)}
                      </div>
                      <span>{service.title}</span>
                      <span className="text-xs opacity-75">
                        ${service.discountPrice || service.price}
                      </span>
                    </div>
                  </button>
                ))}

                {filteredServices.length === 0 && serviceSearch && (
                  <div className="text-center py-4 text-slate-500 text-sm">
                    No services found for "{serviceSearch}"
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons - 2 cols */}
            <div className="col-span-2 flex flex-col space-y-2">
              <Button
                onClick={handleQuickBook}
                disabled={!canQuickBook || isSubmitting}
                className="bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 h-10"
              >
                {isSubmitting ? (
                  "Booking..."
                ) : (
                  <>
                    <ZapIcon className="w-4 h-4 mr-1" />
                    Quick Book
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                onClick={onOpenFullBooking}
                className="h-10"
              >
                <PlusIcon className="w-4 h-4 mr-1" />
                Full Booking
              </Button>
            </div>
          </div>
        </div>

        {/* Responsive Layout for MD and below */}
        <div className="xl:hidden space-y-4">
          {/* Member Search */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Member</label>
            {selectedMember ? (
              <div className="flex items-center justify-between p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                    <UserIcon className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div>
                    <div className="font-medium text-slate-900 text-sm">
                      {selectedMember.name}
                    </div>
                    <div className="text-xs text-slate-600">
                      {selectedMember.id}
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedMember(null)}
                  className="h-6 w-6 p-0"
                >
                  ×
                </Button>
              </div>
            ) : (
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

                <Input
                  placeholder="Search member by name or ID..."
                  value={memberSearch}
                  onChange={(e) => setMemberSearch(e.target.value)}
                  className="pl-10"
                />

                {filteredMembers.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-40 overflow-y-auto">
                    {filteredMembers.map((member) => (
                      <button
                        key={member.id}
                        onClick={() => {
                          setSelectedMember(member);
                          setMemberSearch("");
                        }}
                        className="w-full flex items-center space-x-3 p-3 hover:bg-slate-50 text-left"
                      >
                        <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center">
                          <UserIcon className="w-3 h-3 text-slate-600" />
                        </div>
                        <div>
                          <div className="font-medium text-sm text-slate-900">
                            {member.name}
                          </div>
                          <div className="text-xs text-slate-600">
                            {member.id}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Service Search and Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Popular Services
            </label>

            {/* Service Search */}
            <div className="relative mb-3">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

              <Input
                placeholder="Search services..."
                value={serviceSearch}
                onChange={(e) => setServiceSearch(e.target.value)}
                className="pl-10 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-48 overflow-y-auto">
              {filteredServices.slice(0, 6).map((service) => (
                <Card
                  key={service.id}
                  className={`cursor-pointer transition-all ${
                    selectedService === service.id
                      ? `ring-2 ring-indigo-500 ${getDepartmentColor(service.category)}`
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                  onClick={() => setSelectedService(service.id)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div
                          className={`p-1 rounded ${getDepartmentColor(service.category)}`}
                        >
                          {getDepartmentIcon(service.category)}
                        </div>
                        <div>
                          <div className="font-medium text-sm text-slate-900">
                            {service.title}
                          </div>
                          <div className="text-xs text-slate-600">
                            {service.duration}min • {service.category}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="font-medium text-sm text-slate-900">
                          ${service.discountPrice || service.price}
                        </div>
                        {selectedService === service.id && (
                          <CheckIcon className="w-4 h-4 text-indigo-600" />
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {filteredServices.length === 0 && serviceSearch && (
                <div className="text-center py-4 text-slate-500 text-sm">
                  No services found for "{serviceSearch}"
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2 pt-2">
            <Button
              onClick={handleQuickBook}
              disabled={!canQuickBook || isSubmitting}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800"
            >
              {isSubmitting ? (
                "Booking..."
              ) : (
                <>
                  <ZapIcon className="w-4 h-4 mr-1" />
                  Quick Book
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={onOpenFullBooking}
              className="flex-1"
            >
              <PlusIcon className="w-4 h-4 mr-1" />
              Full Booking
            </Button>
          </div>
        </div>

        {/* Show Time Slots Button */}
        {selectedService && selectedMember && !showTimeSlots && (
          <div className="space-y-2">
            <Button
              onClick={() => setShowTimeSlots(true)}
              variant="outline"
              className="w-full justify-center border-indigo-200 hover:bg-indigo-50 text-indigo-700 transition-all hover:scale-[1.02] hover:shadow-md"
            >
              <EyeIcon className="w-4 h-4 mr-2" />
              View Available Times
              <div className="ml-2 flex space-x-1">
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse"></div>
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse delay-100"></div>
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse delay-200"></div>
              </div>
            </Button>
          </div>
        )}

        {/* Enhanced Time Slots Display */}
        {showTimeSlots && (
          <div className="space-y-4 animate-in slide-in-from-top-4 duration-500 ease-out">
            {/* Header with View Mode Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-slate-700">
                  {viewMode === "quick"
                    ? "Next Available"
                    : "All Available Today"}
                </label>
                <Badge variant="secondary" className="text-xs">
                  {currentSlots.length} slots
                </Badge>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleViewModeToggle}
                  className="h-7 px-2 text-xs text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                >
                  {viewMode === "quick" ? "View All" : "Quick View"}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowTimeSlots(false);
                    setSelectedTime("");
                    setTimeSlotPage(0);
                    setViewMode("quick");
                  }}
                  className="h-6 w-6 p-0 text-slate-400 hover:text-slate-600"
                >
                  ×
                </Button>
              </div>
            </div>

            {/* Time Slots Grid with Animation */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-2 min-h-[200px]">
                {currentPageSlots.map((slot, index) => (
                  <Button
                    key={`${slot.value}-${timeSlotPage}`}
                    variant={
                      selectedTime === slot.value ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => setSelectedTime(slot.value)}
                    disabled={!slot.isAvailable}
                    className={`
                      justify-start transition-all duration-200 hover:scale-[1.02] h-auto p-3
                      animate-in slide-in-from-bottom-2 fade-in
                      ${
                        selectedTime === slot.value
                          ? "bg-indigo-600 hover:bg-indigo-700 shadow-lg scale-[1.02]"
                          : slot.isPopular
                            ? "border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800"
                            : "hover:border-slate-300 hover:bg-slate-50"
                      }
                    `}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex flex-col items-start w-full">
                      <div className="flex items-center space-x-1 mb-1">
                        <ClockIcon className="w-3 h-3" />

                        <span className="font-medium text-sm">
                          {slot.label}
                        </span>
                        {slot.isPopular && (
                          <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse"></div>
                        )}
                      </div>
                      {slot.practitioner && (
                        <div className="text-xs opacity-75 truncate w-full">
                          {slot.practitioner}
                        </div>
                      )}
                    </div>
                    {selectedTime === slot.value && (
                      <CheckIcon className="w-4 h-4 ml-auto" />
                    )}
                  </Button>
                ))}
              </div>

              {/* Navigation Controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between mt-4 px-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleTimeSlotNavigation("prev")}
                    disabled={timeSlotPage === 0}
                    className="h-8 px-2 text-slate-600 hover:text-slate-900 disabled:opacity-50"
                  >
                    <ChevronLeftIcon className="w-4 h-4 mr-1" />
                    Previous
                  </Button>

                  <div className="flex items-center space-x-2">
                    {Array.from({ length: totalPages }, (_, i) => (
                      <button
                        key={i}
                        onClick={() => setTimeSlotPage(i)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          i === timeSlotPage
                            ? "bg-indigo-600 scale-125"
                            : "bg-slate-300 hover:bg-slate-400"
                        }`}
                      />
                    ))}
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleTimeSlotNavigation("next")}
                    disabled={timeSlotPage === totalPages - 1}
                    className="h-8 px-2 text-slate-600 hover:text-slate-900 disabled:opacity-50"
                  >
                    Next
                    <ChevronRightIcon className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              )}
            </div>

            {/* Helper Text */}
            <div className="bg-gradient-to-r from-slate-50 to-indigo-50 rounded-lg p-3 border border-slate-200">
              <div className="flex items-center space-x-2 text-xs text-slate-600">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                  <span>Popular times</span>
                </div>
                <span>•</span>
                <span>💡 Select a time slot to enable quick booking</span>
              </div>
            </div>
          </div>
        )}

        {/* Booking Preview */}
        {canQuickBook && selectedServiceDetails && (
          <Card className="bg-green-50 border-green-200 animate-in slide-in-from-bottom-2 duration-300">
            <CardContent className="p-3">
              <div className="flex items-center space-x-2 mb-2">
                <CheckIcon className="w-4 h-4 text-green-600" />

                <span className="text-sm font-medium text-green-900">
                  Ready to Book
                </span>
              </div>
              <div className="text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-600">Member:</span>
                  <span className="font-medium text-slate-900">
                    {selectedMember.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Service:</span>
                  <span className="font-medium text-slate-900">
                    {selectedServiceDetails.title}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Time:</span>
                  <span className="font-medium text-slate-900">
                    Today at{" "}
                    {currentSlots.find((s) => s.value === selectedTime)?.label}
                  </span>
                </div>
                <div className="flex justify-between border-t border-green-200 pt-1">
                  <span className="text-slate-600">Price:</span>
                  <span className="font-bold text-slate-900">
                    $
                    {selectedServiceDetails.discountPrice ||
                      selectedServiceDetails.price}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Success Animation Overlay */}
        {showSuccessAnimation && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center z-50 rounded-lg">
            <div className="text-center">
              <div className="relative mb-4">
                {/* Main checkmark with gradient */}
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto animate-bounce shadow-lg">
                  <CheckIcon className="w-8 h-8 text-white" />
                </div>
                {/* Sparkle effects */}
                <div className="absolute -top-1 -right-1 w-4 h-4 text-yellow-400 animate-pulse">
                  ✨
                </div>
                <div className="absolute -bottom-1 -left-1 w-3 h-3 text-yellow-400 animate-pulse delay-300">
                  ✨
                </div>
                <div className="absolute top-1/2 -right-3 w-3 h-3 text-yellow-400 animate-pulse delay-150">
                  ✨
                </div>
                {/* Expanding rings */}
                <div className="absolute inset-0 w-16 h-16 bg-green-200 rounded-full mx-auto animate-ping opacity-75"></div>
                <div className="absolute inset-0 w-16 h-16 bg-green-300 rounded-full mx-auto animate-ping opacity-50 delay-75"></div>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">
                Booking Confirmed! 🎉
              </h3>
              <p className="text-sm text-slate-600">Quick booking successful</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
