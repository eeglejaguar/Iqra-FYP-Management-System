"use client";

import { FypForm } from "../../components/fyp/FypUi";

export default function CreateSession() {
  return (
    <FypForm
      title="Create Academic Session"
      subtitle="Define the FYP timeline for a semester."
      submitText="Create"
      redirectTo="/sessions"
      fields={[
        { name: "name", label: "Session Name", placeholder: "e.g. Spring 2027", required: true },
        { name: "status", label: "Status", type: "select", options: ["Upcoming", "Active", "Closed"] },
        { name: "start", label: "Start Date", type: "date", required: true },
        { name: "end", label: "End Date", type: "date", required: true },
        { name: "proposalDeadline", label: "Proposal Deadline", type: "date" },
        { name: "defenseDate", label: "Final Defense Date", type: "date" },
      ]}
    />
  );
}
