"use client";

import { useState } from "react";
import { message } from "antd";
import AppTable from "../../components/table/AppTable";
import { StatusBadge } from "../../components/fyp/FypUi";
import { submissions } from "../../mock/fyp";

export default function Submissions() {
  const [rows, setRows] = useState(submissions);

  const decide = (row, status) => {
    setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, status } : r)));
    message.success(`${row.group} ${row.milestone}: ${status}`);
  };

  const columns = [
    { key: "sr", header: "#", width: 50, render: (_r, i) => i + 1 },
    { key: "group", header: "Group", width: 80 },
    { key: "milestone", header: "Milestone" },
    { key: "file", header: "File", render: (r) => <a href="#" onClick={(e) => e.preventDefault()}>{r.file}</a> },
    { key: "submitted", header: "Submitted", width: 120 },
    { key: "status", header: "Status", width: 150, render: (r) => <StatusBadge value={r.status} /> },
    {
      key: "review",
      header: "Review",
      width: 200,
      render: (r) =>
        r.status === "Under Review" ? (
          <div style={{ display: "flex", gap: 6 }}>
            <button className="fyp-btn small" onClick={() => decide(r, "Approved")}>Approve</button>
            <button className="fyp-btn small secondary" onClick={() => decide(r, "Revision Required")}>Revise</button>
          </div>
        ) : (
          "-"
        ),
    },
  ];

  return <AppTable title="MILESTONE SUBMISSIONS" showCreate={false} columns={columns} data={rows} pageSize={8} />;
}
