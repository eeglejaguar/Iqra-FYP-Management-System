"use client";

import AppTable, { ActionIcons } from "../../components/table/AppTable";
import { useGo } from "../../components/fyp/FypUi";
import { users } from "../../mock/fyp";

export default function UserRoles() {
  const go = useGo();
  const rows = users;

  const columns = [
    { key: "sr", header: "#", width: 50, render: (_r, i) => i + 1 },
    { key: "name", header: "User" },
    { key: "role", header: "Role", width: 120 },
    { key: "program", header: "Program" },
    { key: "access", header: "Access", render: (r) => ({ Admin: "Full system access", Supervisor: "Groups, proposals, evaluations", Student: "Own project, submissions, results" })[r.role] },
    { key: "action", header: "Action", width: 120, render: (r) => <ActionIcons onEdit={() => console.log("edit", r)} onView={() => console.log("view", r)} onDelete={() => console.log("delete", r)} /> },
  ];

  return (
    <AppTable
      title="USER ROLES"
      createText="Assign Role"
      onCreate={() => go("/roles/assign")}
      columns={columns}
      data={rows}
      pageSize={8}
    />
  );
}
