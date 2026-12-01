"use client";

import { FypForm } from "../../components/fyp/FypUi";
import { supervisors } from "../../mock/fyp";

export default function SubmitProposal() {
  return (
    <FypForm
      title="Submit Proposal"
      subtitle="Your proposal goes to the selected supervisor for approval."
      submitText="Submit Proposal"
      successText="Proposal submitted for review"
      redirectTo="/my-project"
      fields={[
        { name: "title", label: "Project Title", full: true, required: true },
        { name: "supervisor", label: "Preferred Supervisor", type: "select", options: supervisors.map((s) => s.name), required: true },
        { name: "domain", label: "Domain", type: "select", options: ["Web", "Mobile", "AI / ML", "IoT", "Data Science", "Blockchain", "Other"] },
        { name: "abstract", label: "Abstract", type: "textarea", placeholder: "Problem statement, objectives, scope and expected outcome", required: true },
        { name: "document", label: "Proposal Document", type: "file" },
      ]}
    />
  );
}
