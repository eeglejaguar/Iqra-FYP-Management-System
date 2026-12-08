"use client";

import React, { useState } from "react";
import AppTable, { ActionIcons, StatusToggle } from "../components/table/AppTable";
import "./Departments.css";

export default function Departments() {
  const [rows, setRows] = useState([
    {
      id: 1,
      name: "Retail Banking",
      address: "Main Tariq Road",
      code: "000111",
      createdDate: "14 Oct,2024",
      status: true,
    },
    {
      id: 2,
      name: "Consumer Banking",
      address: "Main Tariq Road",
      code: "000111",
      createdDate: "14 Oct,2024",
      status: true,
    },
    {
      id: 3,
      name: "Liability Department",
      address: "Main Tariq Road",
      code: "000111",
      createdDate: "14 Oct,2024",
      status: true,
    },
    {
      id: 4,
      name: "Finance Department",
      address: "Main Tariq Road",
      code: "000111",
      createdDate: "14 Oct,2024",
      status: true,
    },
  ]);

  const columns = [
    {
      key: "sr",
      header: "#",
      width: 50,
      render: (_row, index) => index + 1,
    },
    { key: "name", header: "Department Name" },
    { key: "address", header: "Address" },
    { key: "code", header: "Department Code", width: 140 },
    { key: "createdDate", header: "Created Date", width: 130 },
    {
      key: "status",
      header: "Status",
      width: 90,
      render: (row) => (
        <StatusToggle
          checked={row.status}
          onChange={(val) =>
            setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, status: val } : r)))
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
  ];

  return (
    <div className="departments-page">
      <AppTable
        title="DEPARTMENTS"
        searchPlaceholder="Search here"
        createText="Create New"
        onCreate={() => console.log("Create New")}
        columns={columns}
        data={rows}
        pageSize={6}
      />
    </div>
  );
}