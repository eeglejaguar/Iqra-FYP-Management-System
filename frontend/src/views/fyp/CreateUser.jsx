"use client";

import { FypForm } from "../../components/fyp/FypUi";

export default function CreateUser() {
  return (
    <FypForm
      title="Create User"
      subtitle="Add a student, supervisor or admin account."
      submitText="Create"
      redirectTo="/users"
      fields={[
        { name: "firstName", label: "First Name", required: true },
        { name: "lastName", label: "Last Name", required: true },
        { name: "role", label: "Role", type: "select", options: ["Student", "Supervisor", "Admin"], required: true },
        { name: "userId", label: "Student / Employee ID", placeholder: "e.g. IU-21-1045" },
        { name: "email", label: "University Email", type: "email", placeholder: "name@iqra.edu.pk", required: true },
        { name: "phone", label: "Contact Number", placeholder: "+92 3xx xxxxxxx" },
        { name: "program", label: "Program / Designation", placeholder: "e.g. BSCS or Assistant Professor" },
      ]}
    />
  );
}
