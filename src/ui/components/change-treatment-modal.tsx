import { useState, useEffect } from "react";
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
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import {
  CalendarIcon,
  ClockIcon,
  UserIcon,
  SearchIcon,
  FilterIcon,
  CheckIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  StarIcon,
  RefreshCwIcon,
  HeartHandshakeIcon,
  DumbbellIcon,
  PartyPopperIcon,
  AlertTriangleIcon,
  ShieldCheckIcon,
  MailIcon,
} from "lucide-react";
import { services } from "@/ui/data/services-data";
import BookingAvailabilityCalendar from "@/ui/components/booking-availability-calendar";
import {
  checkCancellationPolicy,
  calculateServiceChangeTotal,
  formatTimeUntilService,
  getPolicyDescription,
  createCancellationOverride,
  sendManagementNotification,
  CancellationPolicyCheck,
} from "@/ui/data/cancellation-policy-utils";

interface Member {
  name: string;
  avatar: string;
  id: string;
}

interface Appointment {
  id: string;
  time: string;
  service: string;
  serviceId?: string;
  member: Member;
  status: string;
  practitioner: string;
  duration: number;
  price?: number;
  prepaidAmount?: number;
  servicePrice?: number;
  date?: string;
}

interface ChangeTreatmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: Appointment | null;
  onTreatmentChange: (
    appointment: Appointment,
    newService: any,
    newSlot?: any
  ) => void;
}

type ChangeStep = "search" | "availability" | "confirm";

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

export default function ChangeTreatmentModal({
  isOpen,
  onClose,
  appointment,
  onTreatmentChange,
}: ChangeTreatmentModalProps) {
  const [currentStep, setCurrentStep] = useState<ChangeStep>("search");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedService, setSelectedService] = useState<
    (typeof services)[0] | null
  >(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [priceDifference, setPriceDifference] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);
  const [keepSameTime, setKeepSameTime] = useState(false);
  const [cancellationPolicyCheck, setCancellationPolicyCheck] =
    useState<CancellationPolicyCheck | null>(null);
  const [showOverrideModal, setShowOverrideModal] = useState(false);
  const [overrideReason, setOverrideReason] = useState("");
  const [isOverriding, setIsOverriding] = useState(false);
  const [overrideApplied, setOverrideApplied] = useState(false);

  // Filter services based on search and category
  const filteredServices = services.filter((service) => {
    const matchesSearch =
      searchQuery === "" ||
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.practitioner.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || service.category === selectedCategory;
    return matchesSearch && matchesCategory && service.status === "active";
  });

  const handleServiceSelect = (service: (typeof services)[0]) => {
    setSelectedService(service);

    if (appointment) {
      // Check cancellation policy for current service
      const policyCheck = checkCancellationPolicy(
        appointment.serviceId || appointment.service, // Fallback to service name if no ID
        appointment.date || new Date().toISOString().split("T")[0],
        appointment.time,
        appointment.servicePrice || appointment.price || 0
      );
      setCancellationPolicyCheck(policyCheck);

      // Calculate total cost including cancellation charges
      const costCalculation = calculateServiceChangeTotal(
        appointment.serviceId || appointment.service,
        service.discountPrice || service.price,
        appointment.date || new Date().toISOString().split("T")[0],
        appointment.time,
        appointment.servicePrice || appointment.price || 0,
        appointment.prepaidAmount || 0
      );

      setPriceDifference(
        costCalculation.totalDue - (appointment.prepaidAmount || 0)
      );
    }

    // Check if user wants to keep the same time slot
    if (appointment && keepSameTime) {
      setSelectedTime(appointment.time);
      setCurrentStep("confirm");
    } else {
      setCurrentStep("availability");
    }
  };

  const handleTimeSelect = (slot: any) => {
    setSelectedTime(slot.time);
    setCurrentStep("confirm");
  };

  const handleOverridePolicy = async () => {
    if (!overrideReason.trim()) {
      alert("Please provide a reason for the override.");
      return;
    }

    setIsOverriding(true);

    try {
      // Create override record
      const override = createCancellationOverride(
        appointment!.id,
        overrideReason,
        "Manager Override", // In real app, this would be the current user
        cancellationPolicyCheck?.chargeAmount || 0
      );

      // Send management notification
      await sendManagementNotification(override, {
        id: appointment!.id,
        memberName: appointment!.member.name,
        serviceName: appointment!.service,
        appointmentTime: `${appointment!.date || "today"} ${appointment!.time}`,
      });

      setOverrideApplied(true);
      setShowOverrideModal(false);

      // Recalculate without cancellation charge
      if (selectedService && appointment) {
        const newPrice = selectedService.discountPrice || selectedService.price;
        const prepaid = appointment.prepaidAmount || 0;
        setPriceDifference(newPrice - prepaid);
      }
    } catch (error) {
      console.error("Failed to process override:", error);
      alert("Failed to process override. Please try again.");
    } finally {
      setIsOverriding(false);
    }
  };

  const handleConfirmChange = async () => {
    if (!selectedService || !appointment) return;

    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const updatedAppointment = {
      ...appointment,
      service: selectedService.title,
      duration: selectedService.duration,
      price: selectedService.discountPrice || selectedService.price,
      practitioner: selectedService.practitioner,
      time: selectedTime,
    };

    onTreatmentChange(updatedAppointment, selectedService);
    setShowSuccessAnimation(true);

    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccessAnimation(false);
      handleClose();
    }, 2000);
  };

  const handleClose = () => {
    setCurrentStep("search");
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedService(null);
    setSelectedTime("");
    setPriceDifference(0);
    setKeepSameTime(false);
    setCancellationPolicyCheck(null);
    setShowOverrideModal(false);
    setOverrideReason("");
    setOverrideApplied(false);
    onClose();
  };

  const handleBack = () => {
    if (currentStep === "availability") {
      setCurrentStep("search");
      setSelectedService(null);
    } else if (currentStep === "confirm") {
      setCurrentStep("availability");
      setSelectedTime("");
    }
  };

  if (!appointment) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <RefreshCwIcon className="w-5 h-5 text-indigo-600" />

              <span>Change Treatment for {appointment.member.name}</span>
            </div>
            {currentStep !== "search" && (
              <Button variant="ghost" size="sm" onClick={handleBack}>
                <ArrowLeftIcon className="w-4 h-4 mr-1" />
                Back
              </Button>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Current Appointment Info */}
          <Card className="bg-slate-50 border-slate-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-slate-900 mb-1">
                    Current Appointment
                  </h4>
                  <div className="text-sm text-slate-600 space-y-1">
                    <div>Service: {appointment.service}</div>
                    <div>
                      Time: {appointment.time} ({appointment.duration}min)
                    </div>
                    <div>Practitioner: {appointment.practitioner}</div>
                    {appointment.price && (
                      <div>Price: ${appointment.price}</div>
                    )}
                  </div>
                </div>
                <Badge variant="outline" className="text-xs">
                  Current
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Step 1: Search & Select Service */}
          {currentStep === "search" && (
            <div className="space-y-6">
              {/* Keep Same Time Option */}
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="keepSameTime"
                      checked={keepSameTime}
                      onChange={(e) => setKeepSameTime(e.target.checked)}
                      className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                    />

                    <label
                      htmlFor="keepSameTime"
                      className="text-sm font-medium text-slate-900"
                    >
                      Keep the same time slot ({appointment.time})
                    </label>
                  </div>
                </CardContent>
              </Card>

              {/* Search and Filters */}
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

                  <Input
                    placeholder="Search treatments, classes, or keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select
                  value={selectedCategory}
                  onValueChange={setSelectedCategory}
                >
                  <SelectTrigger className="w-full md:w-48">
                    <FilterIcon className="w-4 h-4 mr-2" />

                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="spa">Spa Services</SelectItem>
                    <SelectItem value="fitness">Fitness Classes</SelectItem>
                    <SelectItem value="events">Events & Programs</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Service Results */}
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredServices.map((service) => (
                  <Card
                    key={service.id}
                    className="cursor-pointer transition-all hover:shadow-md hover:border-indigo-300"
                    onClick={() => handleServiceSelect(service)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`p-2 rounded ${getDepartmentColor(service.category)}`}
                          >
                            {getDepartmentIcon(service.category)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h4 className="font-medium text-slate-900">
                                {service.title}
                              </h4>
                              {service.isPopular && (
                                <Badge variant="secondary" className="text-xs">
                                  Popular
                                </Badge>
                              )}
                              <div className="flex items-center space-x-1 text-xs text-amber-500">
                                <StarIcon className="w-3 h-3 fill-current" />

                                <span>{service.rating}</span>
                              </div>
                            </div>
                            <p className="text-sm text-slate-600 mb-2">
                              {service.description}
                            </p>
                            <div className="flex items-center space-x-4 text-xs text-slate-500">
                              <div className="flex items-center space-x-1">
                                <ClockIcon className="w-3 h-3" />

                                <span>{service.duration}min</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <UserIcon className="w-3 h-3" />

                                <span>{service.practitioner}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-slate-900">
                            ${service.discountPrice || service.price}
                          </div>
                          {appointment && (
                            <div className="text-xs text-slate-500">
                              {(service.discountPrice || service.price) >
                              (appointment.price || 0)
                                ? "+"
                                : ""}
                              $
                              {(
                                (service.discountPrice || service.price) -
                                (appointment.price || 0)
                              ).toFixed(2)}
                            </div>
                          )}
                          <ArrowRightIcon className="w-4 h-4 text-slate-400 ml-auto mt-1" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: View Availability */}
          {currentStep === "availability" && selectedService && (
            <div className="space-y-6">
              <Card className="bg-indigo-50 border-indigo-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`p-2 rounded ${getDepartmentColor(selectedService.category)}`}
                      >
                        {getDepartmentIcon(selectedService.category)}
                      </div>
                      <div>
                        <h3 className="font-medium text-slate-900">
                          {selectedService.title}
                        </h3>
                        <p className="text-sm text-slate-600">
                          {selectedService.duration}min •{" "}
                          {selectedService.category}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-slate-900">
                        $
                        {selectedService.discountPrice || selectedService.price}
                      </div>
                      {priceDifference !== 0 && (
                        <div
                          className={`text-sm ${priceDifference > 0 ? "text-amber-600" : "text-green-600"}`}
                        >
                          {priceDifference > 0 ? "+" : ""}$
                          {priceDifference.toFixed(2)}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <BookingAvailabilityCalendar
                selectedService={selectedService}
                onTimeSlotSelect={handleTimeSelect}
              />
            </div>
          )}

          {/* Step 3: Confirm Change */}
          {currentStep === "confirm" && selectedService && selectedTime && (
            <div className="space-y-6">
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <CheckIcon className="w-5 h-5 text-green-600" />

                    <span className="font-medium text-green-900">
                      Treatment Change Summary
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-medium text-slate-700 mb-2">
                        Current
                      </h4>
                      <div className="space-y-1 text-sm text-slate-600">
                        <div>Service: {appointment.service}</div>
                        <div>Time: {appointment.time}</div>
                        <div>Duration: {appointment.duration}min</div>
                        <div>Practitioner: {appointment.practitioner}</div>
                        <div>Price: ${appointment.price || 0}</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-slate-700 mb-2">
                        New
                      </h4>
                      <div className="space-y-1 text-sm text-slate-600">
                        <div>Service: {selectedService.title}</div>
                        <div>Time: {selectedTime}</div>
                        <div>Duration: {selectedService.duration}min</div>
                        <div>Practitioner: {selectedService.practitioner}</div>
                        <div>
                          Price: $
                          {selectedService.discountPrice ||
                            selectedService.price}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Cancellation Policy Warning */}
              {cancellationPolicyCheck?.isWithinCancellationWindow &&
                !overrideApplied && (
                  <Card className="bg-red-50 border-red-200">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <AlertTriangleIcon className="w-5 h-5 text-red-600 mt-0.5" />

                        <div className="flex-1">
                          <h4 className="font-semibold text-red-900 mb-2">
                            Cancellation Policy Applies
                          </h4>
                          <div className="space-y-2 text-sm text-red-700">
                            <p>
                              {getPolicyDescription(
                                cancellationPolicyCheck.policy,
                                cancellationPolicyCheck.hoursUntilService
                              )}
                            </p>
                            <div className="flex items-center justify-between bg-red-100 rounded p-2">
                              <span>Cancellation Fee:</span>
                              <span className="font-semibold">
                                $
                                {cancellationPolicyCheck.chargeAmount.toFixed(
                                  2
                                )}
                              </span>
                            </div>
                          </div>
                          <div className="mt-3 flex space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setShowOverrideModal(true)}
                              className="border-red-300 text-red-700 hover:bg-red-100"
                            >
                              <ShieldCheckIcon className="w-4 h-4 mr-1" />
                              Override Policy
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

              {/* Override Applied Confirmation */}
              {overrideApplied && (
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <ShieldCheckIcon className="w-5 h-5 text-green-600" />

                      <div>
                        <h4 className="font-semibold text-green-900">
                          Cancellation Policy Override Applied
                        </h4>
                        <p className="text-sm text-green-700 mt-1">
                          Management has been notified of this override.
                          Cancellation fee waived.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Price Difference */}
              {priceDifference !== 0 && (
                <Card
                  className={`${priceDifference > 0 ? "bg-amber-50 border-amber-200" : "bg-emerald-50 border-emerald-200"}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4
                          className={`font-semibold ${priceDifference > 0 ? "text-amber-900" : "text-emerald-900"}`}
                        >
                          {priceDifference > 0
                            ? "Additional Payment Required"
                            : "Credit Available"}
                        </h4>
                        <p
                          className={`text-sm mt-1 ${priceDifference > 0 ? "text-amber-700" : "text-emerald-700"}`}
                        >
                          Treatment change{" "}
                          {priceDifference > 0
                            ? "requires additional payment"
                            : "creates account credit"}{" "}
                          of ${Math.abs(priceDifference).toFixed(2)}
                          {cancellationPolicyCheck?.isWithinCancellationWindow &&
                            !overrideApplied && (
                              <span className="block mt-1 text-xs">
                                (Includes $
                                {cancellationPolicyCheck.chargeAmount.toFixed(
                                  2
                                )}{" "}
                                cancellation fee)
                              </span>
                            )}
                        </p>
                      </div>
                      <div
                        className={`text-lg font-bold ${priceDifference > 0 ? "text-amber-900" : "text-emerald-900"}`}
                      >
                        {priceDifference > 0 ? "+" : ""}$
                        {priceDifference.toFixed(2)}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="flex justify-end space-x-3">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={isProcessing}
                >
                  Back to Times
                </Button>
                <Button
                  onClick={handleConfirmChange}
                  disabled={isProcessing}
                  className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                >
                  {isProcessing ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />

                      <span>Processing Change...</span>
                    </div>
                  ) : (
                    "Confirm Treatment Change"
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Success Animation */}
        {showSuccessAnimation && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center z-50 rounded-lg">
            <div className="text-center">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto animate-bounce shadow-lg">
                  <CheckIcon className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 text-yellow-400 animate-pulse">
                  ✨
                </div>
                <div className="absolute -bottom-1 -left-1 w-4 h-4 text-yellow-400 animate-pulse delay-300">
                  ✨
                </div>
                <div className="absolute top-1/2 -right-4 w-5 h-5 text-yellow-400 animate-pulse delay-150">
                  ✨
                </div>
                <div className="absolute inset-0 w-20 h-20 bg-green-200 rounded-full mx-auto animate-ping opacity-75"></div>
                <div className="absolute inset-0 w-20 h-20 bg-green-300 rounded-full mx-auto animate-ping opacity-50 delay-75"></div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Treatment Changed Successfully! 🎉
              </h3>
              <p className="text-sm text-slate-600">
                Your appointment has been updated with the new treatment
              </p>
            </div>
          </div>
        )}
      </DialogContent>

      {/* Override Policy Modal */}
      <Dialog open={showOverrideModal} onOpenChange={setShowOverrideModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <ShieldCheckIcon className="w-5 h-5 text-amber-600" />

              <span>Override Cancellation Policy</span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <div className="flex items-start space-x-2">
                <AlertTriangleIcon className="w-4 h-4 text-amber-600 mt-0.5" />

                <div className="text-sm text-amber-800">
                  <p className="font-medium mb-1">Policy Override Warning</p>
                  <p>
                    This will waive the $
                    {cancellationPolicyCheck?.chargeAmount.toFixed(2)}{" "}
                    cancellation fee. Management will be notified via email.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="override-reason" className="text-sm font-medium">
                Reason for Override *
              </Label>
              <textarea
                id="override-reason"
                value={overrideReason}
                onChange={(e) => setOverrideReason(e.target.value)}
                placeholder="Please provide a detailed reason for overriding the cancellation policy..."
                className="w-full mt-1 p-3 border border-slate-300 rounded-lg text-sm resize-none"
                rows={3}
                required
              />
            </div>

            <div className="flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowOverrideModal(false)}
                disabled={isOverriding}
              >
                Cancel
              </Button>
              <Button
                onClick={handleOverridePolicy}
                disabled={isOverriding || !overrideReason.trim()}
                className="bg-amber-600 hover:bg-amber-700"
              >
                {isOverriding ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />

                    <span>Processing...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <MailIcon className="w-4 h-4" />

                    <span>Override & Notify Management</span>
                  </div>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Dialog>
  );
}
