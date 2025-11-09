import { useState } from "react";
import MemberOnboardingModal from "@/ui/components/member-onboarding-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircleIcon,
  StarIcon,
  UsersIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  MailIcon,
} from "lucide-react";

export default function MemberRegistration() {
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [registrationComplete, setRegistrationComplete] = useState(false);

  const handleMemberCreate = (memberData: any) => {
    console.log("New member registered:", memberData);
    setRegistrationComplete(true);
    // In real implementation, this would save to database and send confirmation emails
  };

  const benefits = [
    {
      icon: StarIcon,
      title: "Premium Equipment",
      description: "State-of-the-art fitness equipment and facilities",
    },
    {
      icon: UsersIcon,
      title: "Expert Trainers",
      description: "Certified personal trainers and fitness experts",
    },
    {
      icon: ClockIcon,
      title: "Flexible Hours",
      description: "24/7 access for premium members",
    },
    {
      icon: CheckCircleIcon,
      title: "Group Classes",
      description: "Yoga, Pilates, HIIT, and more included",
    },
  ];

  const membershipPlans = [
    {
      id: "basic",
      name: "Individual",
      price: 49,
      duration: "month",
      features: ["Gym Access", "Basic Classes", "Locker Room"],
      popular: false,
      description: "Perfect for getting started with your fitness journey",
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
      description: "Our most popular plan with comprehensive benefits",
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
      description: "Ultimate fitness experience with premium perks",
    },
  ];

  if (registrationComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-6">
        <Card className="max-w-md w-full text-center">
          <CardHeader className="space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircleIcon className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-slate-900">
              Welcome to Our Health Club!
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-slate-600">
              Your registration has been completed successfully. You'll receive
              a confirmation email shortly with your membership details and next
              steps.
            </p>
            <div className="space-y-2">
              <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
                Download Mobile App
              </Button>
              <Button variant="outline" className="w-full">
                Schedule Your First Visit
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900">
                Transform Your
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {" "}
                  Fitness Journey
                </span>
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Join thousands of members who have achieved their fitness goals
                with our world-class facilities, expert trainers, and supportive
                community.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setIsOnboardingOpen(true)}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-lg px-8 py-3"
              >
                Start Your Membership
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3">
                Take a Virtual Tour
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold text-slate-900">
            Why Choose Our Health Club?
          </h2>
          <p className="text-lg text-slate-600">
            Experience the difference with our premium facilities and services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="text-center hover:shadow-lg transition-shadow"
            >
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-slate-600">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Membership Plans */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold text-slate-900">
            Choose Your Plan
          </h2>
          <p className="text-lg text-slate-600">
            Flexible membership options to fit your lifestyle and goals
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {membershipPlans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative hover:shadow-xl transition-all ${
                plan.popular ? "ring-2 ring-indigo-500 scale-105" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-indigo-600 text-white px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center space-y-4">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="space-y-2">
                  <div className="flex items-baseline justify-center space-x-1">
                    <span className="text-3xl font-bold">${plan.price}</span>
                    <span className="text-slate-600">/{plan.duration}</span>
                  </div>
                  <p className="text-sm text-slate-600">{plan.description}</p>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <CheckCircleIcon className="w-4 h-4 text-green-500 flex-shrink-0" />

                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className="w-full"
                  variant={plan.popular ? "default" : "outline"}
                  onClick={() => setIsOnboardingOpen(true)}
                >
                  Choose {plan.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
              <p className="text-lg text-slate-300">
                Have questions? Our team is here to help you choose the perfect
                membership plan and get you started on your fitness journey.
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <PhoneIcon className="w-5 h-5 text-indigo-400" />

                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MailIcon className="w-5 h-5 text-indigo-400" />

                  <span>info@healthclub.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPinIcon className="w-5 h-5 text-indigo-400" />

                  <span>123 Fitness Street, Health City, HC 12345</span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Button
                size="lg"
                onClick={() => setIsOnboardingOpen(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-lg px-8 py-3"
              >
                Join Now - Get Started Today
              </Button>
              <p className="text-sm text-slate-400 mt-4">
                No commitment required • Cancel anytime • 30-day money-back
                guarantee
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Onboarding Modal */}
      <MemberOnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onMemberCreate={handleMemberCreate}
        context="online"
      />
    </div>
  );
}
