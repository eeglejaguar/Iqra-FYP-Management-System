"use client";

import React from "react";
import CriteriaTable from "../components/table/CriteriaTable";

export default function MonthlyCost() {
  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role || null; // Default to null if role is not foundF

  /* ===========================
     MAIN PRODUCT COST TABLE
  ============================ */

  const columns = [
    "Insurance Coverage's",
    "100K UP TO 250K",
    "250K UP TO 500K",
    "500K UP TO 750K",
    "750K UP TO 1MM",
    "1MM",
  ];

  const data = [
    ["Accidental Death Coverage", "300K", "500K", "1MM", "2.5 MM", "5 MM"],
    ["Natural Death Coverage", "150K", "250K", "500K", "1.5 MM", "2.5 MM"],
    ["Monthly Cost", "42", "70", "140", "419", "698"],

    ["Child Education Plan", "500K", "1MM", "1MM", "1.5 MM", "1.5 MM"],
    ["Monthly Cost", "113", "226", "226", "339", "339"],

    ["Income Continuation Plan", "120K", "120K", "300K", "300K", "600K"],
    ["Monthly Cost", "27", "27", "80", "80", "136"],

    ["ATM/OTC Cash Withdrawal", "50K", "50K", "50K", "50K", "50K"],
    ["Monthly Cost", "70", "70", "70", "70", "70"],

    ["Health Insurance", "50K", "100K", "200K", "300K", "500K"],
  ];

  /* ===========================
     AGE BASED COST TABLE
  ============================ */

  const ageColumns = [
    "Age Bands",
    "100K UP TO 250K",
    "250K UP TO 500K",
    "500K UP TO 750K",
    "750K UP TO 1MM",
    "1MM",
  ];

  const ageData = [
    ["0-24 Years", "87", "109", "230", "270", "371"],
    ["25-35 Years", "135", "168", "355", "416", "572"],
    ["36-49 Years", "203", "253", "535", "626", "861"],
    ["50-59 Years", "273", "340", "718", "841", "1,156"],
    ["60-65 Years", "341", "426", "899", "1,157", "1,590"],
  ];

  return (
    <div>
      {/* MAIN TABLE */}
      <CriteriaTable
        title="PRODUCT MONTHLY COST"
        columns={columns}
        data={data}
        headerTheme="gradient"
        showButtons={false}
      />

      {/* SPACING */}
      <div style={{ height: "30px" }} />

      {/* AGE TABLE */}
      <CriteriaTable
        title="MONTHLY COST : BASED ON AGE BANDS"
        columns={ageColumns}
        data={ageData}
        headerTheme="simple"
        showButtons={true}
        onUpload={role === "maker" ? () => console.log("Upload") : undefined}
        onView={() => console.log("View")}
        onSave={() => console.log("Save")}
      />
    </div>
  );
}
