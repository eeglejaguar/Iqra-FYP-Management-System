"use client";

import AppTable from "../../components/table/AppTable";
import { studentResults } from "../../mock/fyp";

export default function Results() {
  const rows = studentResults;

  const columns = [
    { key: "sr", header: "#", width: 50, render: (_r, i) => i + 1 },
    { key: "stage", header: "Stage" },
    { key: "weight", header: "Weightage", width: 110 },
    { key: "marks", header: "Marks", width: 110 },
    { key: "evaluator", header: "Evaluator", width: 160 },
    { key: "remarks", header: "Remarks" },
  ];

  return (
    <AppTable
      title="MY RESULTS"
      showCreate={false}
      columns={columns}
      data={rows}
      pageSize={8}
    />
  );
}
