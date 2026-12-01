"use client";

import React, { useMemo, useState } from "react";
import AppTable, { StatusToggle } from "../components/table/AppTable";
import "./UserRole.css";

export default function UserRole() {
  const [rows, setRows] = useState([
    {
      id: 1,
      userName: "Mustafa",
      department: "Retail Bank..",
      designation: "UI / UX designer",
      createdDate: "14 Oct,2024",
      createdBy: "Mustafa",
      status: true,
    },
    {
      id: 2,
      userName: "Mahad",
      department: "Consumer B",
      designation: "Graphics designer",
      createdDate: "14 Oct,2024",
      createdBy: "Mustafa",
      status: true,
    },
    {
      id: 3,
      userName: "Rafay",
      department: "Liability Ban..",
      designation: "UI / UX designer",
      createdDate: "14 Oct,2024",
      createdBy: "Mustafa",
      status: true,
    },
    {
      id: 4,
      userName: "Moiz",
      department: "Finance Dep",
      designation: "Graphics designer",
      createdDate: "14 Oct,2024",
      createdBy: "Mustafa",
      status: true,
    },
    {
      id: 5,
      userName: "Ritesh",
      department: "Retail Bank..",
      designation: "UI / UX designer",
      createdDate: "14 Oct,2024",
      createdBy: "Mustafa",
      status: true,
    },
  ]);

  const columns = useMemo(
    () => [
      {
        key: "sr",
        header: "#",
        width: 40,
        render: (_row, index) => index + 1,
      },
      { key: "userName", header: "User Name", width: 150 },
      { key: "department", header: "Department", width: 160 },
      { key: "designation", header: "Designation", width: 180 },
      { key: "createdDate", header: "Created Date", width: 130 },
      { key: "createdBy", header: "Created By", width: 130 },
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
    ],
    []
  );

  return (
    <div className="user-role-page">
      <AppTable
        title="USER ROLE"
        searchPlaceholder="Search here"
        createText="Assign Role"
        onCreate={() => console.log("Assign Role")}
        columns={columns}
        data={rows}
        pageSize={6}
      />
    </div>
  );
}