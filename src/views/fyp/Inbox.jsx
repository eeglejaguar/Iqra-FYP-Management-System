"use client";

import AppTable, { ActionIcons } from "../../components/table/AppTable";
import { messages } from "../../mock/fyp";

export default function Inbox() {
  const rows = messages.inbox;

  const columns = [
    { key: "sr", header: "#", width: 50, render: (_r, i) => i + 1 },
    { key: "from", header: "From", width: 180 },
    { key: "subject", header: "Subject" },
    { key: "group", header: "Group", width: 90 },
    { key: "date", header: "Date", width: 130 },
    { key: "action", header: "Action", width: 120, render: (r) => <ActionIcons onEdit={() => console.log("edit", r)} onView={() => console.log("view", r)} onDelete={() => console.log("delete", r)} /> },
  ];

  return (
    <AppTable
      title="INBOX"
      showCreate={false}
      columns={columns}
      data={rows}
      pageSize={8}
    />
  );
}
