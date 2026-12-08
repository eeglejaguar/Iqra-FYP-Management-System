"use client";

import React from "react";
import CriteriaTable from "../components/table/CriteriaTable";

export default function BalanceTiers() {
  const columns = [
    "Average Balance Tiers",
    "100K-250K",
    "250K-500K",
    "500K-750K",
    "750K-1MM",
    "1MM",
    "Total",
  ];

  const data = [
    ["TOTAL NUMBER OF CUSTOMERS", "", "", "", "", "", ""],

    ["Insurance Coverage's", "", "", "", "", "", ""],

    ["Accidental/Natural Death Coverage", "", "", "", "", "", ""],
    ["Child Education Plan Coverage", "", "", "", "", "", ""],
    ["Income Continuation Plan", "", "", "", "", "", ""],
    ["ATM OTC Cash Withdrawal", "", "", "", "", "", ""],
    ["Health Insurance Coverage", "", "", "", "", "", ""],

    ["TOTAL", "", "", "", "", "", ""],
  ];

  return (
    <CriteriaTable
      title="AVERAGE BALANCE TIERS"
      columns={columns}
      data={data}
      headerTheme="gradient"
      showButtons={true}
      onView={() => console.log("View")}
      onSave={() => console.log("Save")}
    />
  );
}