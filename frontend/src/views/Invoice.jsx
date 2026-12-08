"use client";

import React, { useMemo, useState } from "react";
import AppTable, { ActionIcons, StatusToggle } from "../components/table/AppTable"; // Import AppTable component
// import "./Invoice.css"; // Import the relevant CSS file

export default function Invoice() {
  const [rows, setRows] = useState([
    {
      id: 1,
      invoiceNo: "1491",
      name: "Mustafa Hussain",
      email: "mustafa@g..",
      type: "Child Education",
      trackingId: "1491",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
      status: true,
    },
    {
      id: 2,
      invoiceNo: "1492",
      name: "Mahad Arshad",
      email: "mahad1@g..",
      type: "Income Continuation",
      trackingId: "1492",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
      status: true,
    },
    {
      id: 3,
      invoiceNo: "1493",
      name: "Sheikh Rafay",
      email: "rafay@gma..",
      type: "Natural Death",
      trackingId: "1493",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
      status: false,
    },
    {
      id: 4,
      invoiceNo: "1494",
      name: "Syed Moiz",
      email: "moiz@gma..",
      type: "Domestic Travel",
      trackingId: "1494",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
      status: false,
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
      { key: "invoiceNo", header: "Invoice No", width: 150 },
      { key: "name", header: "Name", width: 200 },
      { key: "email", header: "Email", width: 200 },
      { key: "type", header: "Type", width: 180 },
      { key: "trackingId", header: "Tracking ID", width: 120 },
      { key: "contactNo", header: "Contact No", width: 150 },
      { key: "createdDate", header: "Created Date", width: 150 },
      {
        key: "status",
        header: "Status",
        width: 120,
        render: (row) => (
          <StatusToggle
            checked={row.status}
            onChange={(val) =>
              setRows((prev) =>
                prev.map((r) => (r.id === row.id ? { ...r, status: val } : r))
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
            onView={() => console.log("view", row)} // Action for "View" icon
          />
        ),
      },
    ],
    []
  );

  return (
    <div className="invoice-page">
      <AppTable
        title="INVOICE"
        searchPlaceholder="Search here"
        createText="Create New"
        showCreate={true} // Show the "Create New" button
        columns={columns}
        data={rows}
        pageSize={6}
        showFilter={false} // Display the filter button
      />
    </div>
  );
}