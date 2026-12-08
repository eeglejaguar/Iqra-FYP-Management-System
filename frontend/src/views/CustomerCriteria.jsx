"use client";

import CriteriaTable from "../components/table/CriteriaTable";

export default function CustomerCriteria() {
  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role || null; // Default to null if role is not found
  const columns = [
    "Insurance Coverage's",
    "100K up to 250K",
    "250K up to 500K",
    "500K up to 750K",
    "750K up to 1MM",
    "1MM",
  ];

  const data = [
    ["Accidental Death Coverage", "300K", "500K", "1MM", "2.5 MM", "5 MM"],
    ["Natural Death Coverage", "150K", "250K", "500K", "1.5 MM", "2.5 MM"],
    ["Child Education Plan", "500K", "1MM", "1MM", "1.5 MM", "1.5 MM"],
    ["Income Continuation Plan", "120K", "120K", "300K", "300K", "600K"],
    ["ATM/OTC Cash Withdrawal", "50K", "50K", "50K", "50K", "50K"],
    ["Hospitalization Coverage", "50K", "100K", "200K", "300K", "500K"],
    ["Domestic Travel Insurance", "500K", "500K", "500K", "500K", "500K"],
    [
      "Travel Insurance International (USD)",
      "N/A",
      "N/A",
      "N/A",
      "50K",
      "100K",
    ],
  ];

  return (
    <CriteriaTable
      title="PRODUCT & CUSTOMER CRITERIA"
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
