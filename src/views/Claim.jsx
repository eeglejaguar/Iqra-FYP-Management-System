"use client";

import React, { useMemo, useState } from "react";
import AppTable, { ActionIcons } from "../components/table/AppTable";
import "./Claim.css";  // Assuming a separate CSS file for Claims page

export default function Claims() {
  const [rows, setRows] = useState([
    {
      id: 1,
      claimNo: "1491",
      name: "Mustafa Hussain",
      email: "mustafa@g..",
      type: "Health Insurance",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
      status: "APPROVED",
    },
    {
      id: 2,
      claimNo: "1492",
      name: "Mahad Arshad",
      email: "mahad1@g..",
      type: "Home Insurance",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
      status: "APPROVED",
    },
    {
      id: 3,
      claimNo: "1493",
      name: "Sheikh Rafay",
      email: "rafay@gma..",
      type: "Life Insurance",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
      status: "PENDING",
    },
    {
      id: 4,
      claimNo: "1494",
      name: "Syed Moiz",
      email: "moiz@gma..",
      type: "Vehicle Insurance",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
      status: "REJECTED",
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case "APPROVED":
        return { backgroundColor: "green", color: "white" };
      case "PENDING":
        return { backgroundColor: "yellow", color: "black" };
      case "REJECTED":
        return { backgroundColor: "red", color: "white" };
      default:
        return { backgroundColor: "gray", color: "white" };
    }
  };

  const columns = useMemo(
    () => [
      {
        key: "sr",
        header: "#",
        width: 50,
        render: (_row, index) => index + 1,
      },
      { key: "claimNo", header: "Claim No", width: 120 },
      { key: "name", header: "Full Name", width: 200 },
      { key: "email", header: "Email", width: 200 },
      { key: "type", header: "Type", width: 180 },
      { key: "contactNo", header: "Contact No", width: 160 },
      { key: "createdDate", header: "Created Date", width: 180 },
      {
        key: "status",
        header: "Status",
        width: 100,
        render: (row) => (
          <span className={`status-badge ${row.status.toLowerCase()}`} >
            {row.status}
          </span>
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
    <div className="claims-page">
      <AppTable
        title="CLAIMS"
        searchPlaceholder="Search here"
        showCreate={false}
        columns={columns}
        data={rows}
        pageSize={6}
      />
    </div>
  );
}