"use client";

import AppTable from "../../components/table/AppTable";
import { StatusBadge, useGo } from "../../components/fyp/FypUi";
import { evaluations } from "../../mock/fyp";

export default function Evaluations() {
  const go = useGo();
  const rows = evaluations;

  const columns = [
    { key: "sr", header: "#", width: 50, render: (_r, i) => i + 1 },
    { key: "group", header: "Group", width: 80 },
    { key: "project", header: "Project" },
    { key: "stage", header: "Stage", width: 150 },
    { key: "evaluator", header: "Evaluator", width: 150 },
    { key: "marks", header: "Marks", width: 90, render: (r) => `${r.marks} / ${r.total}` },
    { key: "grade", header: "Grade", width: 80, render: (r) => <StatusBadge value={r.grade} /> },
    { key: "date", header: "Date", width: 120 },
  ];

  return (
    <AppTable
      title="EVALUATIONS"
      createText="Grade Group"
      onCreate={() => go("/evaluations/create")}
      columns={columns}
      data={rows}
      pageSize={8}
    />
  );
}
