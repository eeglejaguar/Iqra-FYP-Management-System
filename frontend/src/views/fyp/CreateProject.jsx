"use client";

import { FypForm } from "../../components/fyp/FypUi";
import { supervisors, sessions } from "../../mock/fyp";

export default function CreateProject() {
  return (
    <FypForm
      title="Create Project"
      subtitle="Register a project idea that groups can be assigned to."
      submitText="Create"
      redirectTo="/projects"
      fields={[
        { name: "title", label: "Project Title", full: true, required: true },
        { name: "supervisor", label: "Supervisor", type: "select", options: supervisors.map((s) => s.name), required: true },
        { name: "session", label: "Session", type: "select", options: sessions.map((s) => s.name) },
        { name: "domain", label: "Domain", type: "select", options: ["Web", "Mobile", "AI / ML", "IoT", "Data Science", "Blockchain", "Other"] },
        { name: "description", label: "Description", type: "textarea", placeholder: "Problem statement, objectives and scope" },
      ]}
    />
  );
}
