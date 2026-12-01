"use client";

import { useState } from "react";
import { message } from "antd";
import AppTable from "../../components/table/AppTable";
import { StatusBadge } from "../../components/fyp/FypUi";
import { proposals } from "../../mock/fyp";

export default function Proposals() {
  const [rows, setRows] = useState(proposals);

  const decide = (row, status) => {
    setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, status } : r)));
    message.success(`${row.group} proposal ${status.toLowerCase()}`);
  };

  const columns = [
    { key: "sr", header: "#", width: 50, render: (_r, i) => i + 1 },
    { key: "group", header: "Group", width: 80 },
    { key: "title", header: "Proposal Title" },
    { key: "supervisor", header: "Supervisor", width: 160 },
    { key: "submitted", header: "Submitted", width: 120 },
    { key: "file", header: "Document", width: 160, render: (r) => <a href="#" onClick={(e) => e.preventDefault()}>{r.file}</a> },
    { key: "status", header: "Status", width: 110, render: (r) => <StatusBadge value={r.status} /> },
    {
      key: "decision",
      header: "Decision",
      width: 180,
      render: (r) =>
        r.status === "Pending" ? (
          <div style={{ display: "flex", gap: 6 }}>
            <button className="fyp-btn small" onClick={() => decide(r, "Approved")}>Approve</button>
            <button className="fyp-btn small danger" onClick={() => decide(r, "Rejected")}>Reject</button>
          </div>
        ) : (
          "-"
        ),
    },
  ];

  return <AppTable title="PROPOSALS" showCreate={false} columns={columns} data={rows} pageSize={8} />;
}
