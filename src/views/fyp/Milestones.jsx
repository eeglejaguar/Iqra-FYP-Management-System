"use client";

import AppTable from "../../components/table/AppTable";
import { StatusBadge, useGo } from "../../components/fyp/FypUi";
import { milestones } from "../../mock/fyp";

export default function Milestones() {
  const go = useGo();
  const rows = milestones;

  const columns = [
    { key: "sr", header: "#", width: 50, render: (_r, i) => i + 1 },
    { key: "name", header: "Milestone" },
    { key: "due", header: "Due Date", width: 130 },
    { key: "submitted", header: "Submitted", width: 130 },
    { key: "marks", header: "Marks", width: 100 },
    { key: "status", header: "Status", width: 130, render: (r) => <StatusBadge value={r.status} /> },
  ];

  return (
    <AppTable
      title="MY MILESTONES"
      createText="Submit Deliverable"
      onCreate={() => go("/milestones/submit")}
      columns={columns}
      data={rows}
      pageSize={8}
    />
  );
}
