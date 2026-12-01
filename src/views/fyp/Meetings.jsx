"use client";

import { useEffect, useState } from "react";
import AppTable from "../../components/table/AppTable";
import { StatusBadge, useGo } from "../../components/fyp/FypUi";
import { getAuthUser } from "../../utils/auth";
import { meetings } from "../../mock/fyp";

export default function Meetings() {
  const go = useGo();
  const [isSupervisor, setIsSupervisor] = useState(false);
  useEffect(() => setIsSupervisor(getAuthUser()?.role === "supervisor"), []);

  // Students only see their own group's meetings (demo student is in G-01)
  const rows = isSupervisor ? meetings : meetings.filter((m) => m.group === "G-01");

  const columns = [
    { key: "sr", header: "#", width: 50, render: (_r, i) => i + 1 },
    { key: "date", header: "Date", width: 120 },
    { key: "group", header: "Group", width: 80 },
    { key: "supervisor", header: "Supervisor", width: 160 },
    { key: "agenda", header: "Agenda" },
    { key: "nextSteps", header: "Next Steps" },
    { key: "status", header: "Status", width: 110, render: (r) => <StatusBadge value={r.status} /> },
  ];

  return (
    <AppTable
      title="SUPERVISOR MEETINGS"
      showCreate={isSupervisor}
      createText="Log Meeting"
      onCreate={() => go("/meetings/create")}
      columns={columns}
      data={rows}
      pageSize={8}
    />
  );
}
