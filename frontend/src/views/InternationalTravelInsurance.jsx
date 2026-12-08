"use client";

import React from "react";
import CriteriaTable from "../components/table/CriteriaTable";

export default function InternationalTravelInsurance() {
   const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role || null; // Default to null if role is not found
  const columns = [
    "Travel Insurance International",
    "N/A",
    "N/A",
    "N/A",
    "50K",
    "100K",
  ];

  const data = [
    ["Period Of Cover", "N/A", "N/A", "N/A", "Cost", "Cost"],

    ["1 Week", "N/A", "N/A", "N/A", "3,640", "2,800"],
    ["2 Week", "N/A", "N/A", "N/A", "5,800", "4,760"],
    ["3 Week", "N/A", "N/A", "N/A", "8,160", "6,840"],
    ["1 Month", "N/A", "N/A", "N/A", "10,960", "9,300"],
  ];

  return (
    <CriteriaTable
      title="TRAVEL INSURANCE INTERNATIONAL"
      columns={columns}
      data={data}
      headerTheme="gradient"
      showButtons={true}
      onUpload={role === "maker" ? () => console.log("Upload") : undefined}
      onView={() => console.log("View")}
      onSave={() => console.log("Save")}
    />
  );
}