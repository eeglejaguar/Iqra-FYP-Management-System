"use client";

import { FypForm } from "../../components/fyp/FypUi";
import { users } from "../../mock/fyp";

export default function AssignRole() {
  return (
    <FypForm
      title="Assign Role"
      submitText="Assign"
      redirectTo="/roles"
      fields={[
        { name: "user", label: "User", type: "select", options: users.map((u) => u.name), required: true },
        { name: "role", label: "Role", type: "select", options: ["Admin", "Supervisor", "Student"], required: true },
        { name: "notes", label: "Notes", type: "textarea", placeholder: "Reason for the change (optional)" },
      ]}
    />
  );
}
