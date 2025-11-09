import {
  UserIcon,
  PlusIcon,
  CheckIcon,
  SearchIcon,
  ArrowRightIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { members } from "@/ui/data/member-data";

type CustomerType = "existing" | "walkin";

interface MemberSelectionStepProps {
  customerType: CustomerType;
  setCustomerType: (type: CustomerType) => void;
  selectedMember: any;
  setSelectedMember: (member: any) => void;
  walkInDetails: any;
  setWalkInDetails: (details: any) => void;
  memberSearchQuery: string;
  setMemberSearchQuery: (query: string) => void;
  setCurrentStep: (step: string) => void;
}

export default function MemberSelectionStep({
  customerType,
  setCustomerType,
  selectedMember,
  setSelectedMember,
  walkInDetails,
  setWalkInDetails,
  memberSearchQuery,
  setMemberSearchQuery,
  setCurrentStep,
}: MemberSelectionStepProps) {
  const filteredMembers = members.filter((member) => {
    if (memberSearchQuery === "") return [];

    const query = memberSearchQuery.toLowerCase();
    return (
      member.firstName.toLowerCase().includes(query) ||
      member.lastName.toLowerCase().includes(query) ||
      `${member.firstName} ${member.lastName}`.toLowerCase().includes(query) ||
      member.email.toLowerCase().includes(query) ||
      member.phone.toLowerCase().includes(query) ||
      member.phone.replace(/\D/g, "").includes(query.replace(/\D/g, ""))
    );
  });

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-2">
          Who is this booking for?
        </h3>
        <p className="text-sm text-slate-600">
          Select an existing member or create a walk-in booking
        </p>
      </div>

      {/* Customer Type Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card
          className={`cursor-pointer transition-all border-2 ${
            customerType === "existing"
              ? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200"
              : "border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50"
          }`}
          onClick={() => {
            setCustomerType("existing");
            // Reset walk-in details when switching to existing member
            setWalkInDetails({
              firstName: "",
              lastName: "",
              phone: "",
              email: "",
            });
            // Clear selected member to force re-selection
            setSelectedMember(null);
          }}
        >
          <CardContent className="p-6 text-center">
            <div className="mb-4">
              <div
                className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center ${
                  customerType === "existing" ? "bg-indigo-600" : "bg-slate-400"
                }`}
              >
                <UserIcon className="w-8 h-8 text-white" />
              </div>
            </div>
            <h4 className="text-lg font-semibold text-slate-900 mb-2">
              Existing Member
            </h4>
            <p className="text-sm text-slate-600">
              Book for a current member with existing profile and preferences
            </p>
            {customerType === "existing" && (
              <div className="mt-4">
                <CheckIcon className="w-6 h-6 text-indigo-600 mx-auto" />
              </div>
            )}
          </CardContent>
        </Card>

        <Card
          className={`cursor-pointer transition-all border-2 ${
            customerType === "walkin"
              ? "border-green-500 bg-green-50 ring-2 ring-green-200"
              : "border-slate-200 hover:border-green-300 hover:bg-green-50/50"
          }`}
          onClick={() => {
            setCustomerType("walkin");
            // Clear selected member when switching to walk-in
            setSelectedMember(null);
            // Clear member search
            setMemberSearchQuery("");
          }}
        >
          <CardContent className="p-6 text-center">
            <div className="mb-4">
              <div
                className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center ${
                  customerType === "walkin" ? "bg-green-600" : "bg-slate-400"
                }`}
              >
                <PlusIcon className="w-8 h-8 text-white" />
              </div>
            </div>
            <h4 className="text-lg font-semibold text-slate-900 mb-2">
              Walk-in Customer
            </h4>
            <p className="text-sm text-slate-600">
              Create a new booking for a first-time or non-member customer
            </p>
            {customerType === "walkin" && (
              <div className="mt-4">
                <CheckIcon className="w-6 h-6 text-green-600 mx-auto" />
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Member Search (for existing members) */}
      {customerType === "existing" && (
        <Card className="border-indigo-200 bg-indigo-50/30">
          <CardContent className="p-4">
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-slate-700">
                  Search for Member
                </Label>
                <p className="text-xs text-slate-600 mt-1">
                  Search by name, email, or phone number
                </p>
              </div>
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

                <Input
                  placeholder="Search members..."
                  value={memberSearchQuery}
                  onChange={(e) => setMemberSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              {/* Member Search Results */}
              {memberSearchQuery && (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {filteredMembers.length > 0 ? (
                    filteredMembers.map((member) => (
                      <Card
                        key={member.id}
                        className="cursor-pointer transition-all hover:shadow-md hover:border-indigo-300 hover:bg-indigo-50/50"
                        onClick={() => {
                          setSelectedMember({
                            id: member.id,
                            firstName: member.firstName,
                            lastName: member.lastName,
                            avatar: member.avatar,
                          });
                          setMemberSearchQuery("");
                          setCurrentStep("search");
                        }}
                      >
                        <CardContent className="p-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center overflow-hidden">
                              {member.avatar ? (
                                <img
                                  src={member.avatar}
                                  alt={`${member.firstName} ${member.lastName}`}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <UserIcon className="w-5 h-5 text-indigo-600" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <h4 className="font-medium text-slate-900 text-sm">
                                  {member.firstName} {member.lastName}
                                </h4>
                                <Badge
                                  variant="secondary"
                                  className={`text-xs px-2 py-0.5 ${
                                    member.membershipType === "Premium"
                                      ? "bg-purple-100 text-purple-700"
                                      : member.membershipType === "Standard"
                                        ? "bg-blue-100 text-blue-700"
                                        : "bg-slate-100 text-slate-700"
                                  }`}
                                >
                                  {member.membershipType}
                                </Badge>
                              </div>
                              <div className="flex items-center space-x-4 text-xs text-slate-500">
                                <span>{member.email}</span>
                                <span>{member.phone}</span>
                              </div>
                              <div className="flex items-center space-x-4 text-xs text-slate-500 mt-1">
                                <span>Visits: {member.totalVisits}</span>
                                <span>
                                  Member since{" "}
                                  {new Date(member.memberSince).getFullYear()}
                                </span>
                              </div>
                            </div>
                            <ArrowRightIcon className="w-4 h-4 text-slate-400" />
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-6">
                      <UserIcon className="w-8 h-8 text-slate-300 mx-auto mb-2" />

                      <p className="text-sm text-slate-600 mb-1">
                        No members found
                      </p>
                      <p className="text-xs text-slate-500">
                        Try searching by name, email, or phone number
                      </p>
                    </div>
                  )}
                </div>
              )}

              {!memberSearchQuery && (
                <div className="text-center py-4">
                  <p className="text-sm text-slate-500">
                    Start typing to search for members
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Walk-in Customer Form */}
      {customerType === "walkin" && (
        <Card className="border-green-200 bg-green-50/30">
          <CardContent className="p-4">
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-slate-700">
                  Customer Details
                </Label>
                <p className="text-xs text-slate-600 mt-1">
                  Please provide basic contact information for the walk-in
                  customer
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="firstName"
                    className="text-sm font-medium text-slate-700"
                  >
                    First Name *
                  </Label>
                  <Input
                    id="firstName"
                    value={walkInDetails.firstName}
                    onChange={(e) =>
                      setWalkInDetails((prev: any) => ({
                        ...prev,
                        firstName: e.target.value,
                      }))
                    }
                    placeholder="Enter first name"
                    className="border-slate-300 focus:border-green-500 focus:ring-green-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="lastName"
                    className="text-sm font-medium text-slate-700"
                  >
                    Last Name *
                  </Label>
                  <Input
                    id="lastName"
                    value={walkInDetails.lastName}
                    onChange={(e) =>
                      setWalkInDetails((prev: any) => ({
                        ...prev,
                        lastName: e.target.value,
                      }))
                    }
                    placeholder="Enter last name"
                    className="border-slate-300 focus:border-green-500 focus:ring-green-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="phone"
                  className="text-sm font-medium text-slate-700"
                >
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={walkInDetails.phone}
                  onChange={(e) =>
                    setWalkInDetails((prev: any) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                  placeholder="(555) 123-4567"
                  className="border-slate-300 focus:border-green-500 focus:ring-green-500"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-sm font-medium text-slate-700"
                >
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={walkInDetails.email}
                  onChange={(e) =>
                    setWalkInDetails((prev: any) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                  placeholder="customer@example.com"
                  className="border-slate-300 focus:border-green-500 focus:ring-green-500"
                />
              </div>

              <div className="bg-green-100 border border-green-200 rounded-lg p-3">
                <div className="flex items-start space-x-2">
                  <CheckIcon className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />

                  <div>
                    <p className="text-xs text-green-800 font-medium">
                      Walk-in Customer Benefits
                    </p>
                    <p className="text-xs text-green-700 mt-1">
                      This customer will receive booking confirmation via email
                      and SMS. They can optionally create a full member account
                      later.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Continue Button */}
      <div className="flex justify-end">
        <Button
          onClick={() => {
            if (customerType === "existing" && !selectedMember) {
              // Don't proceed if no member is selected
              return;
            }
            setCurrentStep("search");
          }}
          disabled={
            (customerType === "walkin" &&
              (!walkInDetails.firstName ||
                !walkInDetails.lastName ||
                !walkInDetails.phone ||
                !walkInDetails.email)) ||
            (customerType === "existing" && !selectedMember)
          }
          className={`${
            customerType === "existing"
              ? "bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800"
              : "bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
          }`}
        >
          Continue to Services
          <ArrowRightIcon className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
