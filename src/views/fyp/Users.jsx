"use client";

import { useState } from "react";
import AppTable, { ActionIcons, StatusToggle } from "../../components/table/AppTable";
import { useGo } from "../../components/fyp/FypUi";
import { users } from "../../mock/fyp";

export default function Users() {
  const go = useGo();
  const [rows, setRows] = useState(users);

  const columns = [
    { key: "sr", header: "#", width: 50, render: (_r, i) => i + 1 },
    { key: "name", header: "Name" },
    { key: "userId", header: "ID", width: 120 },
    { key: "role", header: "Role", width: 110 },
    { key: "program", header: "Program" },
    { key: "email", header: "Email" },
    { key: "status", header: "Status", width: 90, render: (r) => <StatusToggle checked={r.status} onChange={(val) => setRows((p) => p.map((x) => (x.id === r.id ? { ...x, status: val } : x)))} /> },
    { key: "action", header: "Action", width: 120, render: (r) => <ActionIcons onEdit={() => console.log("edit", r)} onView={() => console.log("view", r)} onDelete={() => console.log("delete", r)} /> },
  ];

  return (
    <AppTable
      title="USERS"
      createText="New User"
      onCreate={() => go("/users/create")}
      columns={columns}
      data={rows}
      pageSize={8}
    />
  );
}
