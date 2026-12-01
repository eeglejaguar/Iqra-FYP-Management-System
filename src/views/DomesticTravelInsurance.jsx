"use client";

import React from "react";
import CriteriaTable from "../components/table/CriteriaTable";

export default function DomesticTravelInsurance() {
   const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role || null; // Default to null if role is not found
  const columns = [
    "Travel Insurance (Rs.)",
    "500K",
    "500K",
    "500K",
    "500K",
    "500K",
  ];

  const data = [
    ["Period","" ,"","Cost"],

    ["1-2 Days", "72", "72", "72", "72", "72"],
    ["3-5 Days", "136", "136", "136", "136", "136"],
    ["Up To 7 Days", "176", "176", "176", "176", "176"],
    ["8-14 Days", "352", "352", "352", "352", "352"],
    ["15-21 Days", "528", "528", "528", "528", "528"],
    ["22-30 Days", "704", "704", "704", "704", "704"],
  ];

  return (
    <CriteriaTable
      title="DOMESTIC TRAVEL INSURANCE"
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