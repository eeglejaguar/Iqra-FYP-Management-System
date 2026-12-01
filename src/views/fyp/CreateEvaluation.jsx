"use client";

import { FypForm } from "../../components/fyp/FypUi";
import { groups } from "../../mock/fyp";

export default function CreateEvaluation() {
  return (
    <FypForm
      title="Grade Group"
      subtitle="Enter marks for a presentation or deliverable."
      submitText="Save Marks"
      redirectTo="/evaluations"
      fields={[
        { name: "group", label: "Group", type: "select", options: groups.map((g) => `${g.code} - ${g.project}`), required: true },
        { name: "stage", label: "Stage", type: "select", options: ["Proposal Defense", "SRS Document", "Design Document", "Mid-Term Evaluation", "Final Report", "Final Defense"], required: true },
        { name: "marks", label: "Marks Obtained", type: "number", required: true },
        { name: "total", label: "Total Marks", type: "number", placeholder: "e.g. 20" },
        { name: "date", label: "Evaluation Date", type: "date" },
        { name: "grade", label: "Grade", type: "select", options: ["A", "A-", "B+", "B", "B-", "C+", "C", "F"] },
        { name: "remarks", label: "Remarks", type: "textarea" },
      ]}
    />
  );
}
