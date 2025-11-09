import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import {
  CalendarIcon,
  ClockIcon,
  UserIcon,
  MapPinIcon,
  HeartHandshakeIcon,
  DumbbellIcon,
  PartyPopperIcon,
  CheckIcon,
} from "lucide-react";

interface NewBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: {
    id: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  };
  onBookingCreate: (booking: any) => void;
}

// Mock data for services by department
const departmentServices = {
  spa: [
    {
      id: "spa_001",
      name: "Deep Tissue Massage",
      duration: 90,
      price: 120,
      practitioner: "Lisa Rodriguez",
      description: "Therapeutic massage targeting muscle tension and knots",
    },
    {
      id: "spa_002",
      name: "Aromatherapy Session",
      duration: 60,
      price: 95,
      practitioner: "Maria Garcia",
      description: "Relaxing treatment with essential oils",
    },
    {
      id: "spa_003",
      name: "Hot Stone Therapy",
      duration: 75,
      price: 110,
      practitioner: "Sarah Kim",
      description: "Heated stone massage for deep relaxation",
    },
    {
      id: "spa_004",
      name: "Facial Treatment",
      duration: 60,
      price: 85,
      practitioner: "Emma Thompson",
      description: "Rejuvenating facial with premium skincare",
    },
  ],

  fitness: [
    {
      id: "fit_001",
      name: "Personal Training",
      duration: 60,
      price: 85,
      practitioner: "John Smith",
      description: "One-on-one fitness coaching session",
    },
    {
      id: "fit_002",
      name: "Yoga Class",
      duration: 75,
      price: 25,
      practitioner: "Emma Wilson",
      description: "Mindful yoga practice for all levels",
    },
    {
      id: "fit_003",
      name: "CrossFit Training",
      duration: 45,
      price: 35,
      practitioner: "Mike Johnson",
      description: "High-intensity functional fitness workout",
    },
    {
      id: "fit_004",
      name: "Pilates Session",
      duration: 60,
      price: 30,
      practitioner: "David Park",
      description: "Core-focused low-impact exercise",
    },
  ],

  events: [
    {
      id: "evt_001",
      name: "Wellness Workshop",
      duration: 120,
      price: 45,
      practitioner: "Dr. Amanda Foster",
      description: "Educational session on holistic wellness",
    },
    {
      id: "evt_002",
      name: "Nutrition Consultation",
      duration: 45,
      price: 65,
      practitioner: "Dr. Amanda Foster",
      description: "Personalized nutrition planning session",
    },
    {
      id: "evt_003",
      name: "Meditation Circle",
      duration: 60,
      price: 20,
      practitioner: "Zen Master Liu",
      description: "Group meditation and mindfulness practice",
    },
    {
      id: "evt_004",
      name: "Cooking Class",
      duration: 90,
      price: 55,
      practitioner: "Chef Martinez",
      description: "Healthy cooking techniques and recipes",
    },
  ],
};

const timeSlots = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
];

const getDepartmentIcon = (department: string) => {
  switch (department) {
    case "spa":
      return <HeartHandshakeIcon className="w-5 h-5" />;

    case "fitness":
      return <DumbbellIcon className="w-5 h-5" />;

    case "events":
      return <PartyPopperIcon className="w-5 h-5" />;

    default:
      return <CalendarIcon className="w-5 h-5" />;
  }
};

const getDepartmentColor = (department: string) => {
  switch (department) {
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

export default function NewBookingModal({
  isOpen,
  onClose,
  member,
  onBookingCreate,
}: NewBookingModalProps) {
  const [selectedDepartment, setSelectedDepartment] = useState("spa");
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!selectedService || !selectedDate || !selectedTime) {
      return;
    }

    setIsSubmitting(true);

    // Find the selected service details
    const service = departmentServices[
      selectedDepartment as keyof typeof departmentServices
    ].find((s) => s.id === selectedService);

    const booking = {
      id: `booking_${Date.now()}`,
      memberId: member.id,
      memberName: `${member.firstName} ${member.lastName}`,
      serviceId: selectedService,
      serviceName: service?.name,
      practitioner: service?.practitioner,
      date: selectedDate,
      time: selectedTime,
      duration: service?.duration,
      price: service?.price,
      department: selectedDepartment,
      notes,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    // Simulate API call
    setTimeout(() => {
      onBookingCreate(booking);
      setIsSubmitting(false);
      handleClose();
    }, 1000);
  };

  const handleClose = () => {
    setSelectedService("");
    setSelectedDate("");
    setSelectedTime("");
    setNotes("");
    onClose();
  };

  const selectedServiceDetails = selectedService
    ? departmentServices[
        selectedDepartment as keyof typeof departmentServices
      ].find((s) => s.id === selectedService)
    : null;

  // Generate next 14 days for date selection
  const getAvailableDates = () => {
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
      });
    }
    return dates;
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <CalendarIcon className="w-5 h-5 text-indigo-600" />

            <span>
              New Booking for {member.firstName} {member.lastName}
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Member Info */}
          <Card className="bg-slate-50 border-slate-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                  <UserIcon className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <div className="font-medium text-slate-900">
                    {member.firstName} {member.lastName}
                  </div>
                  <div className="text-sm text-slate-600">
                    Member ID: {member.id}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Department Selection */}
          <Tabs
            value={selectedDepartment}
            onValueChange={setSelectedDepartment}
          >
            <TabsList className="grid w-full grid-cols-3 bg-slate-100 rounded-xl p-1">
              <TabsTrigger
                value="spa"
                className="rounded-lg flex items-center space-x-2"
              >
                <HeartHandshakeIcon className="w-4 h-4" />

                <span>Spa</span>
              </TabsTrigger>
              <TabsTrigger
                value="fitness"
                className="rounded-lg flex items-center space-x-2"
              >
                <DumbbellIcon className="w-4 h-4" />

                <span>Fitness</span>
              </TabsTrigger>
              <TabsTrigger
                value="events"
                className="rounded-lg flex items-center space-x-2"
              >
                <PartyPopperIcon className="w-4 h-4" />

                <span>Events</span>
              </TabsTrigger>
            </TabsList>

            {Object.entries(departmentServices).map(
              ([department, services]) => (
                <TabsContent
                  key={department}
                  value={department}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {services.map((service) => (
                      <Card
                        key={service.id}
                        className={`cursor-pointer transition-all hover:shadow-md ${
                          selectedService === service.id
                            ? `ring-2 ring-indigo-500 ${getDepartmentColor(department)}`
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                        onClick={() => setSelectedService(service.id)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <div
                                className={`p-1 rounded ${getDepartmentColor(department)}`}
                              >
                                {getDepartmentIcon(department)}
                              </div>
                              <div className="font-medium text-slate-900">
                                {service.name}
                              </div>
                            </div>
                            {selectedService === service.id && (
                              <CheckIcon className="w-5 h-5 text-indigo-600" />
                            )}
                          </div>
                          <p className="text-sm text-slate-600 mb-3">
                            {service.description}
                          </p>
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1 text-slate-500">
                                <ClockIcon className="w-3 h-3" />

                                <span>{service.duration}min</span>
                              </div>
                              <div className="flex items-center space-x-1 text-slate-500">
                                <UserIcon className="w-3 h-3" />

                                <span>{service.practitioner}</span>
                              </div>
                            </div>
                            <div className="font-semibold text-slate-900">
                              ${service.price}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              )
            )}
          </Tabs>

          {/* Date and Time Selection */}
          {selectedService && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label className="text-sm font-medium text-slate-700">
                  Select Date
                </Label>
                <Select value={selectedDate} onValueChange={setSelectedDate}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose a date" />
                  </SelectTrigger>
                  <SelectContent>
                    {getAvailableDates().map((date) => (
                      <SelectItem key={date.value} value={date.value}>
                        {date.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-medium text-slate-700">
                  Select Time
                </Label>
                <Select value={selectedTime} onValueChange={setSelectedTime}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose a time" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {/* Booking Summary */}
          {selectedServiceDetails && selectedDate && selectedTime && (
            <Card className="bg-indigo-50 border-indigo-200">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <CheckIcon className="w-5 h-5 text-indigo-600" />

                  <span className="font-medium text-indigo-900">
                    Booking Summary
                  </span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Service:</span>
                    <span className="font-medium text-slate-900">
                      {selectedServiceDetails.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Practitioner:</span>
                    <span className="font-medium text-slate-900">
                      {selectedServiceDetails.practitioner}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Date & Time:</span>
                    <span className="font-medium text-slate-900">
                      {new Date(selectedDate).toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                      })}{" "}
                      at {selectedTime}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Duration:</span>
                    <span className="font-medium text-slate-900">
                      {selectedServiceDetails.duration} minutes
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-indigo-200 pt-2">
                    <span className="text-slate-600">Total Price:</span>
                    <span className="font-bold text-slate-900">
                      ${selectedServiceDetails.price}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Notes */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-slate-700">
              Notes (Optional)
            </Label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any special requests or notes for this booking..."
              className="min-h-[80px]"
            />
          </div>
        </div>

        <DialogFooter className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={
              !selectedService || !selectedDate || !selectedTime || isSubmitting
            }
            className="bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800"
          >
            {isSubmitting ? "Creating Booking..." : "Create Booking"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
