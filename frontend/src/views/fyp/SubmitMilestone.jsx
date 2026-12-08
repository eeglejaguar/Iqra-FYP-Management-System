"use client";

import { FypForm } from "../../components/fyp/FypUi";
import { milestones } from "../../mock/fyp";

export default function SubmitMilestone() {
  const open = milestones.filter((m) => m.status === "Upcoming" || m.status === "Under Review");
  return (
    <FypForm
      title="Submit Deliverable"
      subtitle="Upload a document for the next milestone."
      submitText="Upload"
      successText="Deliverable uploaded"
      redirectTo="/milestones"
      fields={[
        { name: "milestone", label: "Milestone", type: "select", options: open.map((m) => `${m.name} (due ${m.due})`), required: true },
        { name: "version", label: "Version", placeholder: "e.g. v1.0" },
        { name: "notes", label: "Notes for Supervisor", type: "textarea" },
        { name: "document", label: "Document", type: "file" },
      ]}
    />
  );
}
