"use client";

import { memo } from "react";
import "./dashboard.css";
import GreenLineChart from "../charts/GreenLineChart";

const AdminDashboard = () => {
  const sampleChartData = [
    { month: "Jan", value: 180 },
    { month: "Feb", value: 260 },
    { month: "Mar", value: 540 },
    { month: "Apr", value: 320 },
    { month: "May", value: 240 },
    { month: "Jun", value: 280 },
    { month: "Jul", value: 220 },
    { month: "Aug", value: 300 },
    { month: "Sep", value: 180 },
    { month: "Oct", value: 210 },
    { month: "Nov", value: 150 },
  ];

  return (
    <div className="dashboard-page">
      {/* PAGE TITLE */}
      <h4 className="dashboard-title">DASHBOARD</h4>

      {/* SUMMARY STRIP */}
      <div className="summary-card">
        <div className="summary-item">
          <span className="label">Total Requests</span>
          <span className="value">200</span>
        </div>

        <div className="divider" />

        <div className="summary-item">
          <span className="label">Total Requests This Month</span>
          <span className="value">70</span>
        </div>

        <div className="divider" />

        <div className="summary-item">
          <span className="label">Total Requests In Progress</span>
          <span className="value">50</span>
        </div>
      </div>

      <div className="dashboard-grid mt-4">
        <GreenLineChart title="Total Requests" data={sampleChartData} />

        <GreenLineChart title="Total Requests This Month" data={sampleChartData} />

        <GreenLineChart
          title="Total Requests In Progress"
          data={sampleChartData}
        />
      </div>
    </div>
  );
};

export default memo(AdminDashboard);
