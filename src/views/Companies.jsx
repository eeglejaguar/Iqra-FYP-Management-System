"use client";

import React, { useMemo, useState } from "react";
import AppTable, { ActionIcons, StatusToggle } from "../components/table/AppTable";
import "./Companies.css";

export default function Companies() {
  const [rows, setRows] = useState([
    {
      id: 1,
      companyName: "Takaful Company",
      contactNo: "+973 12345678",
      email: "mustafa@gmail.com",
      createdDate: "14 Oct,2024",
      status: true,
    },
    {
      id: 2,
      companyName: "Insurance Company",
      contactNo: "+973 12345678",
      email: "mahad1@gmail.com",
      createdDate: "14 Oct,2024",
      status: true,
    },
    {
      id: 3,
      companyName: "Insurance Company",
      contactNo: "+973 12345678",
      email: "rafay@gmail.com",
      createdDate: "14 Oct,2024",
      status: true,
    },
    {
      id: 4,
      companyName: "Takaful Company",
      contactNo: "+973 12345678",
      email: "moiz@gmail.com",
      createdDate: "14 Oct,2024",
      status: true,
    },
  ]);

  const columns = useMemo(
    () => [
      {
        key: "sr",
        header: "#",
        width: 50,
        render: (_row, index) => index + 1,
      },
      { key: "companyName", header: "Company Name", width: 200 },
      { key: "contactNo", header: "Contact No", width: 160 },
      { key: "email", header: "Email", width: 200 },
      { key: "createdDate", header: "Created Date", width: 150 },
      {
        key: "status",
        header: "Status",
        width: 100,
        render: (row) => (
          <StatusToggle
            checked={row.status}
            onChange={(val) =>
              setRows((prev) =>
                prev.map((r) =>
                  r.id === row.id ? { ...r, status: val } : r
                )
              )
            }
          />
        ),
      },
      {
        key: "action",
        header: "Action",
        width: 120,
        render: (row) => (
          <ActionIcons
            onEdit={() => console.log("edit", row)}
            onView={() => console.log("view", row)}
            onDelete={() => console.log("delete", row)}
          />
        ),
      },
    ],
    []
  );

  return (
    <div className="companies-page">
      <AppTable
        title="COMPANIES"
        searchPlaceholder="Search here"
        createText="Create New +"
        onCreate={() => console.log("Create New Company")}
        columns={columns}
        data={rows}
        pageSize={6}
      />
    </div>
  );
}