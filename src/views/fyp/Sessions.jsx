"use client";

import AppTable, { ActionIcons } from "../../components/table/AppTable";
import { StatusBadge, useGo } from "../../components/fyp/FypUi";
import { sessions } from "../../mock/fyp";

export default function Sessions() {
  const go = useGo();
  const rows = sessions;

  const columns = [
    { key: "sr", header: "#", width: 50, render: (_r, i) => i + 1 },
    { key: "name", header: "Session" },
    { key: "start", header: "Start Date", width: 130 },
    { key: "end", header: "End Date", width: 130 },
    { key: "proposalDeadline", header: "Proposal Deadline", width: 160 },
    { key: "status", header: "Status", width: 130, render: (r) => <StatusBadge value={r.status} /> },
    { key: "action", header: "Action", width: 120, render: (r) => <ActionIcons onEdit={() => console.log("edit", r)} onView={() => console.log("view", r)} onDelete={() => console.log("delete", r)} /> },
  ];

  return (
    <AppTable
      title="ACADEMIC SESSIONS"
      createText="New Session"
      onCreate={() => go("/sessions/create")}
      columns={columns}
      data={rows}
      pageSize={8}
    />
  );
}
