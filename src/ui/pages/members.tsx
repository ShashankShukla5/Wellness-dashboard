import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import MemberListing from "@/ui/components/member-listing";
import MemberContactCard from "@/ui/components/member-contact-card";
import MemberOnboardingModal from "@/ui/components/member-onboarding-modal";
import { members } from "@/ui/data/member-data";
import type { Member } from "@/ui/data/member-data";

export default function Members() {
  const { memberId } = useParams<{ memberId?: string }>();
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [isDetailView, setIsDetailView] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [membersList, setMembersList] = useState<Member[]>(members);

  // Handle direct member access via URL parameter
  useEffect(() => {
    if (memberId) {
      const member = members.find((m) => m.id === memberId);
      if (member) {
        setSelectedMember(member);
        setIsDetailView(true);
      }
    }
  }, [memberId]);

  const handleMemberClick = (member: Member) => {
    setSelectedMember(member);
    setIsDetailView(true);
  };

  const handleBackToList = () => {
    setIsDetailView(false);
    setSelectedMember(null);
  };

  const handleAddMember = () => {
    setIsOnboardingOpen(true);
  };

  const handleMemberCreate = (memberData: any) => {
    // Add the new member to the list
    setMembersList((prev) => [memberData, ...prev]);
    console.log("New member created:", memberData);
  };

  const handleEditMember = (member: Member) => {
    console.log("Edit member:", member);
    // TODO: Implement edit member functionality
  };

  const handleSendEmail = (member: Member) => {
    console.log("Send email to:", member);
    // TODO: Implement send email functionality
  };

  const handleAddNote = (member: Member) => {
    console.log("Add note for:", member);
    // TODO: Implement add note functionality
  };

  const handleNewBooking = (booking: any) => {
    console.log("New booking created:", booking);
    // TODO: Implement booking creation functionality
    // This could redirect to the scheduler or show a success message
  };

  if (isDetailView && selectedMember) {
    return (
      <MemberContactCard
        member={selectedMember}
        onBack={handleBackToList}
        onEdit={handleEditMember}
        onSendEmail={handleSendEmail}
        onAddNote={handleAddNote}
        onNewBooking={handleNewBooking}
      />
    );
  }

  return (
    <>
      <MemberListing
        members={membersList}
        onMemberClick={handleMemberClick}
        onAddMember={handleAddMember}
      />

      <MemberOnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onMemberCreate={handleMemberCreate}
        context="staff"
      />
    </>
  );
}
