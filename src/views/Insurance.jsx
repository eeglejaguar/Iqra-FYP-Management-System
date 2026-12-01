"use client";

import React, { useMemo, useState } from "react";
import AppTable, { ActionIcons } from "../components/table/AppTable";
import "./Insurance.css";

export default function Insurance() {
  const [rows, setRows] = useState([
    {
      id: 1,
      trackingId: "1491",
      name: "Mustafa Hussain",
      email: "mustafa@g..",
      type: "Child Education",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
      status: "APPROVED",
    },
    {
      id: 2,
      trackingId: "1492",
      name: "Mahad Arshad",
      email: "mahad1@g..",
      type: "Income Continuation",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
      status: "APPROVED",
    },
    {
      id: 3,
      trackingId: "1493",
      name: "Sheikh Rafay",
      email: "rafay@gma..",
      type: "Natural Death",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
      status: "PENDING",
    },
    {
      id: 4,
      trackingId: "1494",
      name: "Syed Moiz",
      email: "moiz@gma..",
      type: "Domestic Travel",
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
      { key: "trackingId", header: "Tracking ID", width: 120 },
      { key: "name", header: "Name", width: 200 },
      { key: "email", header: "Email", width: 200 },
      { key: "type", header: "Type", width: 180 },
      { key: "contactNo", header: "Contact No", width: 160 },
      { key: "createdDate", header: "Created Date", width: 180 },
      {
        key: "status",
        header: "Status",
        width: 100,
        render: (row) => (
          <span className={`status-badge ${row.status.toLowerCase()}`}>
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
    [],
  );

  return (
    <div className="insurance-page">
      <AppTable
        title="INSURANCE"
        searchPlaceholder="Search here"
        showCreate={false}
        // createText="Create New"
        onCreate={() => console.log("Create New Insurance")}
        columns={columns}
        data={rows}
        pageSize={6}
      />
    </div>
  );
}
