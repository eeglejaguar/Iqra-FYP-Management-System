"use client";

import React, { useMemo, useState } from "react";
import AppTable from "../components/table/AppTable";
import "./Users.css";

export default function Users() {
  const [rows] = useState([
    {
      id: 1,
      firstName: "Mustafa",
      lastName: "Hussain",
      employeeId: "00011",
      department: "Retail Bank..",
      designation: "UI / UX design..",
      email: "mustafa@g..",
      contactNo: "+973 12345678",
      reportingTo: "Arshad",
      city: "Karachi",
    },
    {
      id: 2,
      firstName: "Mahad",
      lastName: "Arshad",
      employeeId: "00012",
      department: "Consumer B",
      designation: "Graphics design..",
      email: "mahad1@g..",
      contactNo: "+973 12345678",
      reportingTo: "Arib",
      city: "Karachi",
    },
    {
      id: 3,
      firstName: "Sheikh",
      lastName: "Rafay",
      employeeId: "00013",
      department: "Liability Ban..",
      designation: "UI / UX design..",
      email: "rafay@gma..",
      contactNo: "+973 12345678",
      reportingTo: "Azhaq",
      city: "Karachi",
    },
    {
      id: 4,
      firstName: "Syed",
      lastName: "Moiz",
      employeeId: "00014",
      department: "Finance Dep",
      designation: "Graphics design..",
      email: "moiz@gma..",
      contactNo: "+973 12345678",
      reportingTo: "Hadi",
      city: "Karachi",
    },
    {
      id: 5,
      firstName: "Ritesh",
      lastName: "Kumar",
      employeeId: "00015",
      department: "Retail Bank..",
      designation: "UI / UX design..",
      email: "ritesh@gm..",
      contactNo: "+973 12345678",
      reportingTo: "Asif",
      city: "Karachi",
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
      { key: "firstName", header: "First Name", width: 110 },
      { key: "lastName", header: "Last Name", width: 110 },
      { key: "employeeId", header: "Employee ID", width: 110 },
      { key: "department", header: "Department", width: 120 },
      { key: "designation", header: "Designation", width: 130 },
      { key: "email", header: "Email", width: 130 },
      { key: "contactNo", header: "Contact No", width: 120 },
      { key: "reportingTo", header: "Reporting to", width: 120 },
      { key: "city", header: "City", width: 90 },
    ],
    []
  );

  return (
    <div className="users-page">
      <AppTable
        title="USER"
        searchPlaceholder="Search here"
        createText="Create New"
        onCreate={() => console.log("Create New User")}
        columns={columns}
        data={rows}
        pageSize={6}
      />
    </div>
  );
}