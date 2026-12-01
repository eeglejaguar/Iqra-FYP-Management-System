"use client";

import React, { useMemo, useState } from "react";
import AppTable, { ActionIcons } from "../components/table/AppTable"; // Import AppTable component

export default function Outbox() {
  const [rows, setRows] = useState([
    {
      id: 1,
      fullName: "Mustafa Hussain",
      company: "Insurance Company",
      createdDate: "08/04/2025",
    },
    {
      id: 2,
      fullName: "Rafay Sheikh",
      company: "Takaful Company",
      createdDate: "02/04/2025",
    },
  ]);

  const columns = useMemo(
    () => [
      {
        key: "sr",
        header: "#",
        width: 50,
        render: (_row, index) => index + 1, // Automatic numbering for rows
      },
      { key: "fullName", header: "Full Name", width: 200 },
      { key: "company", header: "Companies", width: 200 },
      { key: "createdDate", header: "Created Date", width: 150 },
      {
        key: "action",
        header: "Action",
        width: 120,
        render: (row) => (
          <ActionIcons
            onView={() => console.log("view", row)} // Action for "View" icon
          />
        ),
      },
    ],
    []
  );

  return (
    <div className="inbox-page">
      <AppTable
        title="OUTBOX"
        searchPlaceholder="Search here"
        showCreate={false} // Remove Create button
        showSearch={true} // Show the search box
        columns={columns}
        data={rows}
        pageSize={6}
        showFilter={true} // Display the filter button
      />
    </div>
  );
}