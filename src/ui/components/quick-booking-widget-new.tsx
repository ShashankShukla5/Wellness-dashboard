import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  UserIcon,
  SearchIcon,
  ZapIcon,
  HeartHandshakeIcon,
  DumbbellIcon,
  PartyPopperIcon,
  PlusIcon,
  CalendarIcon,
} from "lucide-react";
import { services } from "@/ui/data/services-data";

interface QuickBookingWidgetProps {
  onBookingCreate: (booking: any) => void;
  onOpenFullBooking: () => void;
}

// Recent services for typeahead suggestions
const getRecentServices = () => {
  return services
    .filter((service) => service.status === "active")
    .slice(0, 5)
    .map((service) => ({
      ...service,
      practitioner: "Available Staff",
    }));
};

// Mock time slots
const mockTimeSlots = [
  { value: "09:00", label: "9:00 AM" },
  { value: "10:30", label: "10:30 AM" },
  { value: "14:00", label: "2:00 PM" },
  { value: "15:30", label: "3:30 PM" },
];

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
  const [showServiceSuggestions, setShowServiceSuggestions] = useState(false);

  // Mock member search results
  const mockMembers = [
    { id: "M001", name: "Richard Harris" },
    { id: "M002", name: "Michael Chen" },
    { id: "M003", name: "Sarah Mitchell" },
    { id: "M004", name: "Jennifer Adams" },
  ];

  const filteredMembers = memberSearch
    ? mockMembers.filter((member) =>
        member.name.toLowerCase().includes(memberSearch.toLowerCase())
      )
    : [];

  // Get filtered services for suggestions
  const getFilteredServices = () => {
    if (!serviceSearch) {
      return getRecentServices();
    }
    return services
      .filter((service) => service.status === "active")
      .filter((service) =>
        service.title.toLowerCase().includes(serviceSearch.toLowerCase())
      )
      .slice(0, 8)
      .map((service) => ({
        ...service,
        practitioner: "Available Staff",
      }));
  };

  const filteredServices = getFilteredServices();
  const selectedServiceDetails = selectedService
    ? services.find((s) => s.id === selectedService)
    : null;

  const handleQuickBook = async () => {
    if (!selectedMember || !selectedService || !selectedTime) return;

    setIsSubmitting(true);
    const service = services.find((s) => s.id === selectedService);

    const booking = {
      id: `booking_${Date.now()}`,
      memberId: selectedMember.id,
      memberName: selectedMember.name,
      serviceId: selectedService,
      serviceName: service?.title,
      time: selectedTime,
      price: service?.discountPrice || service?.price,
    };

    setTimeout(() => {
      onBookingCreate(booking);
      setIsSubmitting(false);
      // Reset form
      setMemberSearch("");
      setSelectedMember(null);
      setSelectedService("");
      setSelectedTime("");
      setServiceSearch("");
    }, 1000);
  };

  const canQuickBook = selectedMember && selectedService && selectedTime;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 p-4">
      <div className="flex items-center space-x-2 mb-4">
        <ZapIcon className="w-5 h-5 text-indigo-600" />

        <span className="text-lg font-semibold text-slate-900">
          Quick Booking
        </span>
      </div>

      <div className="space-y-3">
        {/* Desktop Layout (≥1200px) - Single Row */}
        <div className="hidden xl:flex xl:items-end xl:gap-3">
          {/* Member Search */}
          <div className="flex-1 min-w-[280px] max-w-[320px]">
            <label className="text-sm font-medium text-slate-700 mb-1 block">
              Member
            </label>
            {selectedMember ? (
              <div className="flex items-center justify-between p-3 bg-indigo-50 border border-indigo-200 rounded-lg h-10">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                    <UserIcon className="w-3 h-3 text-indigo-600" />
                  </div>
                  <div className="font-medium text-slate-900 text-sm">
                    {selectedMember.name}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedMember(null)}
                  className="h-5 w-5 p-0"
                >
                  ×
                </Button>
              </div>
            ) : (
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

                <Input
                  placeholder="Search member..."
                  value={memberSearch}
                  onChange={(e) => setMemberSearch(e.target.value)}
                  className="pl-10 h-10"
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
                        <div className="font-medium text-sm text-slate-900">
                          {member.name}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Service Search */}
          <div className="flex-1 min-w-[280px] max-w-[320px]">
            <label className="text-sm font-medium text-slate-700 mb-1 block">
              Service
            </label>
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

              <Input
                placeholder="Search services..."
                value={serviceSearch}
                onChange={(e) => {
                  setServiceSearch(e.target.value);
                  setShowServiceSuggestions(true);
                }}
                onFocus={() => setShowServiceSuggestions(true)}
                onBlur={() => {
                  setTimeout(() => setShowServiceSuggestions(false), 150);
                }}
                className="pl-10 text-sm h-10"
              />

              {/* Service Suggestions Dropdown */}
              {showServiceSuggestions && filteredServices.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {!serviceSearch && (
                    <div className="px-3 py-2 text-xs font-medium text-slate-500 border-b border-slate-100">
                      Recent Services
                    </div>
                  )}
                  {filteredServices.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => {
                        setSelectedService(service.id);
                        setServiceSearch(service.title);
                        setShowServiceSuggestions(false);
                      }}
                      className="w-full flex items-center justify-between p-3 hover:bg-slate-50 text-left border-b border-slate-50 last:border-b-0"
                    >
                      <div className="flex items-center space-x-3">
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
                      <div className="text-sm font-medium text-slate-900">
                        ${service.discountPrice || service.price}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Time Selection */}
          {selectedService && selectedMember && (
            <div className="flex-1 min-w-[120px] max-w-[160px]">
              <label className="text-sm font-medium text-slate-700 mb-1 block">
                Time
              </label>
              <select
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full h-10 px-3 border border-slate-200 rounded-lg text-sm"
              >
                <option value="">Select time</option>
                {mockTimeSlots.map((slot) => (
                  <option key={slot.value} value={slot.value}>
                    {slot.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-2">
            <Button
              onClick={handleQuickBook}
              disabled={!canQuickBook || isSubmitting}
              className="bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 h-10 px-4"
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
              className="h-10 px-4"
            >
              <PlusIcon className="w-4 h-4 mr-1" />
              Full Booking
            </Button>
          </div>
        </div>

        {/* Medium screens (md) - Two rows */}
        <div className="hidden md:block xl:hidden">
          {/* Row 1: Member + Service */}
          <div className="grid grid-cols-2 gap-3 mb-2">
            {/* Member Search */}
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 block">
                Member
              </label>
              {selectedMember ? (
                <div className="flex items-center justify-between p-3 bg-indigo-50 border border-indigo-200 rounded-lg h-10">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                      <UserIcon className="w-3 h-3 text-indigo-600" />
                    </div>
                    <div className="font-medium text-slate-900 text-sm">
                      {selectedMember.name}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedMember(null)}
                    className="h-5 w-5 p-0"
                  >
                    ×
                  </Button>
                </div>
              ) : (
                <div className="relative">
                  <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

                  <Input
                    placeholder="Search member..."
                    value={memberSearch}
                    onChange={(e) => setMemberSearch(e.target.value)}
                    className="pl-10 h-10"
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
                          <div className="font-medium text-sm text-slate-900">
                            {member.name}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Service Search */}
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 block">
                Service
              </label>
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

                <Input
                  placeholder="Search services..."
                  value={serviceSearch}
                  onChange={(e) => {
                    setServiceSearch(e.target.value);
                    setShowServiceSuggestions(true);
                  }}
                  onFocus={() => setShowServiceSuggestions(true)}
                  onBlur={() => {
                    setTimeout(() => setShowServiceSuggestions(false), 150);
                  }}
                  className="pl-10 text-sm h-10"
                />

                {showServiceSuggestions && filteredServices.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {!serviceSearch && (
                      <div className="px-3 py-2 text-xs font-medium text-slate-500 border-b border-slate-100">
                        Recent Services
                      </div>
                    )}
                    {filteredServices.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => {
                          setSelectedService(service.id);
                          setServiceSearch(service.title);
                          setShowServiceSuggestions(false);
                        }}
                        className="w-full flex items-center justify-between p-3 hover:bg-slate-50 text-left border-b border-slate-50 last:border-b-0"
                      >
                        <div className="flex items-center space-x-3">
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
                        <div className="text-sm font-medium text-slate-900">
                          ${service.discountPrice || service.price}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Row 2: Time + Buttons */}
          <div className="flex items-end justify-between gap-3">
            {selectedService && selectedMember && (
              <div className="flex-1 max-w-[160px]">
                <label className="text-sm font-medium text-slate-700 mb-1 block">
                  Time
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full h-10 px-3 border border-slate-200 rounded-lg text-sm"
                >
                  <option value="">Select time</option>
                  {mockTimeSlots.map((slot) => (
                    <option key={slot.value} value={slot.value}>
                      {slot.label}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="flex space-x-2 ml-auto">
              <Button
                onClick={handleQuickBook}
                disabled={!canQuickBook || isSubmitting}
                className="bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 h-10 px-4"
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
                className="h-10 px-4"
              >
                <PlusIcon className="w-4 h-4 mr-1" />
                Full Booking
              </Button>
            </div>
          </div>
        </div>

        {/* Small screens - Stack fields full-width */}
        <div className="md:hidden space-y-3">
          {/* Member Search */}
          <div className="space-y-1">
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
                  className="pl-10 h-10"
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

          {/* Service Search */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Service
            </label>
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

              <Input
                placeholder="Search services..."
                value={serviceSearch}
                onChange={(e) => {
                  setServiceSearch(e.target.value);
                  setShowServiceSuggestions(true);
                }}
                onFocus={() => setShowServiceSuggestions(true)}
                onBlur={() => {
                  setTimeout(() => setShowServiceSuggestions(false), 150);
                }}
                className="pl-10 text-sm h-10"
              />

              {showServiceSuggestions && filteredServices.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {!serviceSearch && (
                    <div className="px-3 py-2 text-xs font-medium text-slate-500 border-b border-slate-100">
                      Recent Services
                    </div>
                  )}
                  {filteredServices.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => {
                        setSelectedService(service.id);
                        setServiceSearch(service.title);
                        setShowServiceSuggestions(false);
                      }}
                      className="w-full flex items-center justify-between p-3 hover:bg-slate-50 text-left border-b border-slate-50 last:border-b-0"
                    >
                      <div className="flex items-center space-x-3">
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
                      <div className="text-sm font-medium text-slate-900">
                        ${service.discountPrice || service.price}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Time Selection */}
          {selectedService && selectedMember && (
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Time</label>
              <select
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full h-10 px-3 border border-slate-200 rounded-lg text-sm"
              >
                <option value="">Select time</option>
                {mockTimeSlots.map((slot) => (
                  <option key={slot.value} value={slot.value}>
                    {slot.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Action Buttons - Full width on small screens */}
          <div className="space-y-2">
            <Button
              onClick={handleQuickBook}
              disabled={!canQuickBook || isSubmitting}
              className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 h-10"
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
              className="w-full h-10"
            >
              <PlusIcon className="w-4 h-4 mr-1" />
              Full Booking
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
