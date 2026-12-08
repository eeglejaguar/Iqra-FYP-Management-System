"use client";

import AppTable, { ActionIcons } from "../../components/table/AppTable";
import { StatusBadge, useGo } from "../../components/fyp/FypUi";
import { groups } from "../../mock/fyp";

export default function Groups() {
  const go = useGo();
  const rows = groups;

  const columns = [
    { key: "sr", header: "#", width: 50, render: (_r, i) => i + 1 },
    { key: "code", header: "Group", width: 80 },
    { key: "members", header: "Members" },
    { key: "project", header: "Project" },
    { key: "supervisor", header: "Supervisor", width: 160 },
    { key: "status", header: "Status", width: 130, render: (r) => <StatusBadge value={r.status} /> },
    { key: "action", header: "Action", width: 120, render: (r) => <ActionIcons onEdit={() => console.log("edit", r)} onView={() => console.log("view", r)} onDelete={() => console.log("delete", r)} /> },
  ];

  return (
    <AppTable
      title="FYP GROUPS"
      createText="New Group"
      onCreate={() => go("/groups/create")}
      columns={columns}
      data={rows}
      pageSize={8}
    />
  );
}
