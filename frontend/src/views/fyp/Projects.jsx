"use client";

import AppTable, { ActionIcons } from "../../components/table/AppTable";
import { StatusBadge, ProgressBar, useGo } from "../../components/fyp/FypUi";
import { projects } from "../../mock/fyp";

export default function Projects() {
  const go = useGo();
  const rows = projects;

  const columns = [
    { key: "sr", header: "#", width: 50, render: (_r, i) => i + 1 },
    { key: "title", header: "Project Title" },
    { key: "group", header: "Group", width: 80 },
    { key: "supervisor", header: "Supervisor", width: 160 },
    { key: "domain", header: "Domain", width: 130 },
    { key: "progress", header: "Progress", width: 150, render: (r) => <ProgressBar value={r.progress} /> },
    { key: "status", header: "Status", width: 130, render: (r) => <StatusBadge value={r.status} /> },
    { key: "action", header: "Action", width: 120, render: (r) => <ActionIcons onEdit={() => console.log("edit", r)} onView={() => console.log("view", r)} onDelete={() => console.log("delete", r)} /> },
  ];

  return (
    <AppTable
      title="FYP PROJECTS"
      createText="New Project"
      onCreate={() => go("/projects/create")}
      columns={columns}
      data={rows}
      pageSize={8}
    />
  );
}
