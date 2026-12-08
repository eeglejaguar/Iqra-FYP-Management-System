"use client";

import { FypForm } from "../../components/fyp/FypUi";
import { students, supervisors, projects } from "../../mock/fyp";

export default function CreateGroup() {
  const names = students.map((s) => `${s.name} (${s.studentId})`);
  return (
    <FypForm
      title="Create Group"
      subtitle="Groups have 2-3 students and one supervisor."
      submitText="Create"
      redirectTo="/groups"
      fields={[
        { name: "code", label: "Group Code", placeholder: "e.g. G-09", required: true },
        { name: "leader", label: "Group Leader", type: "select", options: names, required: true },
        { name: "member2", label: "Member 2", type: "select", options: names },
        { name: "member3", label: "Member 3", type: "select", options: names },
        { name: "project", label: "Project", type: "select", options: projects.map((p) => p.title) },
        { name: "supervisor", label: "Supervisor", type: "select", options: supervisors.map((s) => s.name) },
      ]}
    />
  );
}
