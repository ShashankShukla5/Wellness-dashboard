import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  UserIcon,
  CreditCardIcon,
  CheckCircleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  PhoneIcon,
  MailIcon,
  CalendarIcon,
  MapPinIcon,
  ShieldCheckIcon,
  StarIcon,
  ClockIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface MemberOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onMemberCreate: (memberData: any) => void;
  context?: "staff" | "online";
  prefilledData?: Partial<MemberFormData>;
}

interface MemberFormData {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;

  // Address Information
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;

  // Emergency Contact
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelation: string;

  // Health & Fitness
  fitnessGoals: string[];
  medicalConditions: string;
  allergies: string;
  fitnessLevel: string;

  // Membership
  membershipType: string;
  membershipDuration: string;
  startDate: string;

  // Payment
  paymentMethod: string;

  // Preferences
  communicationPreferences: string[];
  marketingConsent: boolean;
  termsAccepted: boolean;
  privacyPolicyAccepted: boolean;
}

const membershipPlans = [
  {
    id: "basic",
    name: "Individual",
    price: 49,
    duration: "month",
    features: ["Gym Access", "Basic Classes", "Locker Room"],
    popular: false,
  },
  {
    id: "standard",
    name: "Local",
    price: 89,
    duration: "month",
    features: [
      "All Individual Benefits",
      "Premium Classes",
      "Personal Training Session",
      "Nutrition Consultation",
    ],

    popular: true,
  },
  {
    id: "premium",
    name: "Global",
    price: 149,
    duration: "month",
    features: [
      "All Local Benefits",
      "Unlimited Personal Training",
      "Spa Access",
      "Guest Passes",
      "Priority Booking",
    ],

    popular: false,
  },
];

const fitnessGoalOptions = [
  "Weight Loss",
  "Muscle Building",
  "Cardiovascular Health",
  "Flexibility & Mobility",
  "Stress Relief",
  "Athletic Performance",
  "General Fitness",
  "Rehabilitation",
];

const steps = [
  { id: 1, title: "Personal Info", icon: UserIcon },
  { id: 2, title: "Contact & Address", icon: MapPinIcon },
  { id: 3, title: "Health & Fitness", icon: ShieldCheckIcon },
  { id: 4, title: "Membership Plan", icon: StarIcon },
  { id: 5, title: "Payment & Preferences", icon: CreditCardIcon },
  { id: 6, title: "Review & Complete", icon: CheckCircleIcon },
];

export default function MemberOnboardingModal({
  isOpen,
  onClose,
  onMemberCreate,
  context = "staff",
  prefilledData = {},
}: MemberOnboardingModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<MemberFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
    emergencyContactName: "",
    emergencyContactPhone: "",
    emergencyContactRelation: "",
    fitnessGoals: [],
    medicalConditions: "",
    allergies: "",
    fitnessLevel: "",
    membershipType: "",
    membershipDuration: "monthly",
    startDate: new Date().toISOString().split("T")[0],
    paymentMethod: "",
    communicationPreferences: ["email"],
    marketingConsent: false,
    termsAccepted: false,
    privacyPolicyAccepted: false,
    ...prefilledData,
  });

  const progress = (currentStep / steps.length) * 100;

  const updateFormData = (field: keyof MemberFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const memberData = {
      id: `mem_${Date.now()}`,
      ...formData,
      memberSince: formData.startDate,
      billingStatus: "Paid",
      avatar: `https://github.com/yusufhilmi.png`,
      totalVisits: 0,
      engagementScore: 85,
      lastVisit: null,
      upcomingBookings: 0,
      accountCredit: 0,
      notes: [],
    };

    onMemberCreate(memberData);
    setIsSubmitting(false);
    onClose();
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return (
          formData.firstName &&
          formData.lastName &&
          formData.email &&
          formData.phone &&
          formData.dateOfBirth &&
          formData.gender
        );

      case 2:
        return (
          formData.address &&
          formData.city &&
          formData.state &&
          formData.zipCode &&
          formData.emergencyContactName &&
          formData.emergencyContactPhone &&
          formData.emergencyContactRelation
        );

      case 3:
        return formData.fitnessGoals.length > 0 && formData.fitnessLevel;
      case 4:
        return formData.membershipType;
      case 5:
        return (
          formData.paymentMethod && formData.communicationPreferences.length > 0
        );

      case 6:
        return formData.termsAccepted && formData.privacyPolicyAccepted;
      default:
        return false;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => updateFormData("firstName", e.target.value)}
                  placeholder="Enter first name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => updateFormData("lastName", e.target.value)}
                  placeholder="Enter last name"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => updateFormData("email", e.target.value)}
                placeholder="Enter email address"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => updateFormData("phone", e.target.value)}
                placeholder="Enter phone number"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) =>
                    updateFormData("dateOfBirth", e.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender *</Label>
                <Select
                  value={formData.gender}
                  onValueChange={(value) => updateFormData("gender", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                    <SelectItem value="prefer-not-to-say">
                      Prefer not to say
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h4 className="font-medium text-slate-900">
                Address Information
              </h4>

              <div className="space-y-2">
                <Label htmlFor="address">Street Address *</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => updateFormData("address", e.target.value)}
                  placeholder="Enter street address"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => updateFormData("city", e.target.value)}
                    placeholder="Enter city"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State *</Label>
                  <Input
                    id="state"
                    value={formData.state}
                    onChange={(e) => updateFormData("state", e.target.value)}
                    placeholder="Enter state"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="zipCode">ZIP Code *</Label>
                  <Input
                    id="zipCode"
                    value={formData.zipCode}
                    onChange={(e) => updateFormData("zipCode", e.target.value)}
                    placeholder="Enter ZIP code"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Select
                    value={formData.country}
                    onValueChange={(value) => updateFormData("country", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="United States">
                        United States
                      </SelectItem>
                      <SelectItem value="Canada">Canada</SelectItem>
                      <SelectItem value="United Kingdom">
                        United Kingdom
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-slate-900">Emergency Contact</h4>

              <div className="space-y-2">
                <Label htmlFor="emergencyContactName">
                  Emergency Contact Name *
                </Label>
                <Input
                  id="emergencyContactName"
                  value={formData.emergencyContactName}
                  onChange={(e) =>
                    updateFormData("emergencyContactName", e.target.value)
                  }
                  placeholder="Enter emergency contact name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="emergencyContactPhone">
                    Emergency Contact Phone *
                  </Label>
                  <Input
                    id="emergencyContactPhone"
                    type="tel"
                    value={formData.emergencyContactPhone}
                    onChange={(e) =>
                      updateFormData("emergencyContactPhone", e.target.value)
                    }
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergencyContactRelation">
                    Relationship *
                  </Label>
                  <Select
                    value={formData.emergencyContactRelation}
                    onValueChange={(value) =>
                      updateFormData("emergencyContactRelation", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select relationship" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="spouse">Spouse</SelectItem>
                      <SelectItem value="parent">Parent</SelectItem>
                      <SelectItem value="child">Child</SelectItem>
                      <SelectItem value="sibling">Sibling</SelectItem>
                      <SelectItem value="friend">Friend</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h4 className="font-medium text-slate-900">Fitness Goals *</h4>
              <p className="text-sm text-slate-600">
                Select all that apply to help us personalize your experience
              </p>

              <div className="grid grid-cols-2 gap-3">
                {fitnessGoalOptions.map((goal) => (
                  <div key={goal} className="flex items-center space-x-2">
                    <Checkbox
                      id={goal}
                      checked={formData.fitnessGoals.includes(goal)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          updateFormData("fitnessGoals", [
                            ...formData.fitnessGoals,
                            goal,
                          ]);
                        } else {
                          updateFormData(
                            "fitnessGoals",
                            formData.fitnessGoals.filter((g) => g !== goal)
                          );
                        }
                      }}
                    />

                    <Label htmlFor={goal} className="text-sm">
                      {goal}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fitnessLevel">Current Fitness Level *</Label>
              <Select
                value={formData.fitnessLevel}
                onValueChange={(value) => updateFormData("fitnessLevel", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your fitness level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">
                    Beginner - New to exercise
                  </SelectItem>
                  <SelectItem value="intermediate">
                    Intermediate - Exercise regularly
                  </SelectItem>
                  <SelectItem value="advanced">
                    Advanced - Very active lifestyle
                  </SelectItem>
                  <SelectItem value="athlete">
                    Athlete - Competitive level
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="medicalConditions">Medical Conditions</Label>
              <Textarea
                id="medicalConditions"
                value={formData.medicalConditions}
                onChange={(e) =>
                  updateFormData("medicalConditions", e.target.value)
                }
                placeholder="Please list any medical conditions we should be aware of (optional)"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="allergies">Allergies</Label>
              <Textarea
                id="allergies"
                value={formData.allergies}
                onChange={(e) => updateFormData("allergies", e.target.value)}
                placeholder="Please list any allergies we should be aware of (optional)"
                rows={3}
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h4 className="font-medium text-slate-900">
                Choose Your Membership Plan
              </h4>
              <p className="text-sm text-slate-600">
                Select the plan that best fits your fitness goals
              </p>
            </div>

            <div className="grid gap-4">
              {membershipPlans.map((plan) => (
                <Card
                  key={plan.id}
                  className={cn(
                    "cursor-pointer transition-all border-2",
                    formData.membershipType === plan.id
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-slate-200 hover:border-slate-300",
                    plan.popular && "ring-2 ring-indigo-200"
                  )}
                  onClick={() => updateFormData("membershipType", plan.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{plan.name}</CardTitle>
                      {plan.popular && (
                        <Badge className="bg-indigo-600 text-white">
                          Most Popular
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-2xl font-bold">${plan.price}</span>
                      <span className="text-slate-600">/{plan.duration}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li
                          key={index}
                          className="flex items-center space-x-2 text-sm"
                        >
                          <CheckCircleIcon className="w-4 h-4 text-green-500" />

                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="membershipDuration">Billing Cycle</Label>
                <Select
                  value={formData.membershipDuration}
                  onValueChange={(value) =>
                    updateFormData("membershipDuration", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">
                      Quarterly (5% discount)
                    </SelectItem>
                    <SelectItem value="annually">
                      Annually (10% discount)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="startDate">Membership Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => updateFormData("startDate", e.target.value)}
                />
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h4 className="font-medium text-slate-900">Payment Method *</h4>

              <div className="grid gap-3">
                {["credit-card", "debit-card", "bank-transfer", "paypal"].map(
                  (method) => (
                    <Card
                      key={method}
                      className={cn(
                        "cursor-pointer transition-all border-2 p-4",
                        formData.paymentMethod === method
                          ? "border-indigo-500 bg-indigo-50"
                          : "border-slate-200 hover:border-slate-300"
                      )}
                      onClick={() => updateFormData("paymentMethod", method)}
                    >
                      <div className="flex items-center space-x-3">
                        <CreditCardIcon className="w-5 h-5 text-slate-600" />

                        <span className="font-medium capitalize">
                          {method.replace("-", " ")}
                        </span>
                      </div>
                    </Card>
                  )
                )}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-slate-900">
                Communication Preferences *
              </h4>
              <p className="text-sm text-slate-600">
                How would you like to receive updates and notifications?
              </p>

              <div className="space-y-3">
                {[
                  { id: "email", label: "Email notifications", icon: MailIcon },
                  { id: "sms", label: "SMS notifications", icon: PhoneIcon },
                  { id: "push", label: "Push notifications", icon: ClockIcon },
                ].map((pref) => (
                  <div key={pref.id} className="flex items-center space-x-3">
                    <Checkbox
                      id={pref.id}
                      checked={formData.communicationPreferences.includes(
                        pref.id
                      )}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          updateFormData("communicationPreferences", [
                            ...formData.communicationPreferences,
                            pref.id,
                          ]);
                        } else {
                          updateFormData(
                            "communicationPreferences",
                            formData.communicationPreferences.filter(
                              (p) => p !== pref.id
                            )
                          );
                        }
                      }}
                    />

                    <pref.icon className="w-4 h-4 text-slate-600" />

                    <Label htmlFor={pref.id}>{pref.label}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="marketingConsent"
                  checked={formData.marketingConsent}
                  onCheckedChange={(checked) =>
                    updateFormData("marketingConsent", checked)
                  }
                />

                <Label htmlFor="marketingConsent" className="text-sm">
                  I would like to receive marketing communications about special
                  offers and events
                </Label>
              </div>
            </div>
          </div>
        );

      case 6:
        const selectedPlan = membershipPlans.find(
          (p) => p.id === formData.membershipType
        );
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h4 className="font-medium text-slate-900">
                Review Your Information
              </h4>
              <p className="text-sm text-slate-600">
                Please review your details before completing registration
              </p>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div>
                    <strong>Name:</strong> {formData.firstName}{" "}
                    {formData.lastName}
                  </div>
                  <div>
                    <strong>Email:</strong> {formData.email}
                  </div>
                  <div>
                    <strong>Phone:</strong> {formData.phone}
                  </div>
                  <div>
                    <strong>Date of Birth:</strong>{" "}
                    {new Date(formData.dateOfBirth).toLocaleDateString()}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Membership Plan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div>
                    <strong>Plan:</strong> {selectedPlan?.name}
                  </div>
                  <div>
                    <strong>Price:</strong> ${selectedPlan?.price}/
                    {selectedPlan?.duration}
                  </div>
                  <div>
                    <strong>Billing:</strong> {formData.membershipDuration}
                  </div>
                  <div>
                    <strong>Start Date:</strong>{" "}
                    {new Date(formData.startDate).toLocaleDateString()}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Fitness Goals</CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                  <div className="flex flex-wrap gap-2">
                    {formData.fitnessGoals.map((goal) => (
                      <Badge key={goal} variant="outline">
                        {goal}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4 border-t pt-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="termsAccepted"
                  checked={formData.termsAccepted}
                  onCheckedChange={(checked) =>
                    updateFormData("termsAccepted", checked)
                  }
                />

                <Label htmlFor="termsAccepted" className="text-sm">
                  I accept the{" "}
                  <button className="text-indigo-600 hover:underline">
                    Terms of Service
                  </button>{" "}
                  *
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="privacyPolicyAccepted"
                  checked={formData.privacyPolicyAccepted}
                  onCheckedChange={(checked) =>
                    updateFormData("privacyPolicyAccepted", checked)
                  }
                />

                <Label htmlFor="privacyPolicyAccepted" className="text-sm">
                  I accept the{" "}
                  <button className="text-indigo-600 hover:underline">
                    Privacy Policy
                  </button>{" "}
                  *
                </Label>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {context === "online" ? "Join Our Health Club" : "Add New Member"}
          </DialogTitle>
        </DialogHeader>

        {/* Progress Bar */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">
              Step {currentStep} of {steps.length}
            </span>
            <span className="text-slate-600">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Indicators */}
        <div className="flex items-center justify-between py-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium",
                  currentStep > step.id
                    ? "bg-green-500 text-white"
                    : currentStep === step.id
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-200 text-slate-600"
                )}
              >
                {currentStep > step.id ? (
                  <CheckCircleIcon className="w-4 h-4" />
                ) : (
                  <step.icon className="w-4 h-4" />
                )}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "w-12 h-0.5 ml-2",
                    currentStep > step.id ? "bg-green-500" : "bg-slate-200"
                  )}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="py-6">
          <h3 className="text-lg font-medium mb-4">
            {steps[currentStep - 1].title}
          </h3>
          {renderStepContent()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="flex items-center space-x-2"
          >
            <ArrowLeftIcon className="w-4 h-4" />

            <span>Previous</span>
          </Button>

          <div className="flex items-center space-x-3">
            {currentStep < steps.length ? (
              <Button
                onClick={handleNext}
                disabled={!isStepValid()}
                className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700"
              >
                <span>Next</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={!isStepValid() || isSubmitting}
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />

                    <span>Creating Member...</span>
                  </>
                ) : (
                  <>
                    <CheckCircleIcon className="w-4 h-4" />

                    <span>Complete Registration</span>
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
