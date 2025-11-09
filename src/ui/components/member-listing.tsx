import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SearchIcon, PlusIcon } from "lucide-react";
import type { Member } from "@/ui/data/member-data";

interface MemberListingProps {
  members: Member[];
  onMemberClick: (member: Member) => void;
  onAddMember: () => void;
}

const getStatusConfig = (status: string) => {
  switch (status) {
    case "Paid":
      return {
        variant: "default" as const,
        className:
          "bg-green-50 text-green-700 border-green-200 hover:bg-green-100",
        label: "Active",
      };
    case "Suspended":
      return {
        variant: "secondary" as const,
        className:
          "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100",
        label: "Suspended",
      };
    case "Cancelled":
      return {
        variant: "destructive" as const,
        className: "bg-red-50 text-red-700 border-red-200 hover:bg-red-100",
        label: "Cancelled",
      };
    case "Overdue":
      return {
        variant: "secondary" as const,
        className:
          "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100",
        label: "Outstanding",
      };
    default:
      return {
        variant: "outline" as const,
        className:
          "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100",
        label: "Inactive",
      };
  }
};

const getMembershipTypeConfig = (type: string) => {
  switch (type) {
    case "Premium":
      return {
        className: "bg-indigo-50 text-indigo-700 border-indigo-200",
        label: "Global",
      };
    case "Standard":
      return {
        className: "bg-blue-50 text-blue-700 border-blue-200",
        label: "Local",
      };
    case "Basic":
      return {
        className: "bg-slate-50 text-slate-600 border-slate-200",
        label: "Individual",
      };
    default:
      return {
        className: "bg-slate-50 text-slate-600 border-slate-200",
        label: type,
      };
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const calculateMembershipExpiry = (
  memberSince: string,
  membershipType: string
) => {
  const startDate = new Date(memberSince);
  const expiryDate = new Date(startDate);

  // Add 12 months for annual membership
  expiryDate.setFullYear(expiryDate.getFullYear() + 1);

  return expiryDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function MemberListing({
  members,
  onMemberClick,
  onAddMember,
}: MemberListingProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMembers = useMemo(() => {
    if (!searchQuery.trim()) return members;

    const query = searchQuery.toLowerCase();
    return members.filter(
      (member) =>
        member.firstName.toLowerCase().includes(query) ||
        member.lastName.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query) ||
        member.id.toLowerCase().includes(query)
    );
  }, [members, searchQuery]);

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  return (
    <div className="space-y-6">
      {/* Header with Search and Add Button */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />

          <Input
            placeholder="Search members by name, ID, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-xl border-slate-200/60 focus:border-indigo-300 focus:ring-indigo-200"
          />
        </div>
        <Button
          onClick={onAddMember}
          className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold"
        >
          <PlusIcon className="w-4 h-4 mr-2" />
          Add Member
        </Button>
      </div>

      {/* Members Table */}
      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50/50 border-b border-slate-200/60">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                  Member
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                  Date of Birth
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                  Member Since
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                  Membership Expiry
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                  Membership Type
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                  Account Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60">
              {filteredMembers.length > 0 ? (
                filteredMembers.map((member) => {
                  const statusConfig = getStatusConfig(member.billingStatus);
                  const membershipConfig = getMembershipTypeConfig(
                    member.membershipType
                  );

                  return (
                    <tr
                      key={member.id}
                      className="hover:bg-slate-50/50 transition-colors group"
                    >
                      <td className="py-4 px-6">
                        <div
                          className="flex items-center space-x-3 cursor-pointer"
                          onClick={() => onMemberClick(member)}
                        >
                          <Avatar className="w-10 h-10 ring-2 ring-slate-100 group-hover:ring-indigo-200 transition-all">
                            <AvatarImage
                              src={member.avatar}
                              alt={`${member.firstName} ${member.lastName}`}
                            />

                            <AvatarFallback className="bg-slate-100 text-slate-600 text-sm font-medium">
                              {getInitials(member.firstName, member.lastName)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium text-slate-900 group-hover:text-indigo-900 transition-colors">
                              {member.firstName} {member.lastName}
                            </div>
                            <div className="text-sm text-slate-500">
                              {member.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-600">
                        {formatDate(member.dateOfBirth)}
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-600">
                        {formatDate(member.memberSince)}
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-600">
                        {calculateMembershipExpiry(
                          member.memberSince,
                          member.membershipType
                        )}
                      </td>
                      <td className="py-4 px-6">
                        <Badge
                          variant="outline"
                          className={`${membershipConfig.className} font-medium`}
                        >
                          {membershipConfig.label}
                        </Badge>
                      </td>
                      <td className="py-4 px-6">
                        <Badge
                          variant={statusConfig.variant}
                          className={`${statusConfig.className} font-medium`}
                        >
                          {statusConfig.label}
                        </Badge>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center">
                    <div className="text-slate-500">
                      <SearchIcon className="w-12 h-12 mx-auto mb-4 text-slate-300" />

                      <p className="text-lg font-medium mb-2">
                        No members found
                      </p>
                      <p className="text-sm">
                        {searchQuery
                          ? `No members match "${searchQuery}"`
                          : "No members to display"}
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Results Summary */}
      {filteredMembers.length > 0 && (
        <div className="text-sm text-slate-600 px-2">
          Showing {filteredMembers.length} of {members.length} members
          {searchQuery && (
            <span className="ml-1">matching "{searchQuery}"</span>
          )}
        </div>
      )}
    </div>
  );
}
