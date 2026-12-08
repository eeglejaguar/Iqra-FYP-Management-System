"use client";

import { memo, useEffect, useState } from "react";
import "./dashboard.css";
import DonutChart from "../charts/DonutChart";
import { getAuthUser } from "../../utils/auth";

// What each role sees on the dashboard: two headline numbers + two donut charts.
// Each chart is a breakdown (max 3 parts, ordered done -> not started).
// Demo numbers; swap for API data later.
const DASHBOARDS = {
  admin: {
    stats: [
      { label: "Active Projects", value: 48 },
      { label: "Registered Students", value: 142 },
    ],
    charts: [
      {
        title: "Proposals",
        data: [
          { name: "Approved", value: 38 },
          { name: "Pending", value: 10 },
          { name: "Rejected", value: 8 },
        ],
        center: { label: "Submitted" },
      },
      {
        title: "Projects by Stage",
        data: [
          { name: "Final Phase", value: 12 },
          { name: "Development", value: 28 },
          { name: "Proposal", value: 8 },
        ],
        center: { label: "Projects" },
      },
    ],
  },
  supervisor: {
    stats: [
      { label: "My Groups", value: 6 },
      { label: "Pending Reviews", value: 4 },
    ],
    charts: [
      {
        title: "Submissions Reviewed",
        data: [
          { name: "Approved", value: 14 },
          { name: "Needs Changes", value: 6 },
          { name: "Pending", value: 4 },
        ],
        center: { label: "Submissions" },
      },
      {
        title: "My Groups by Stage",
        data: [
          { name: "Final Phase", value: 2 },
          { name: "Development", value: 3 },
          { name: "Proposal", value: 1 },
        ],
        center: { label: "Groups" },
      },
    ],
  },
  student: {
    stats: [
      { label: "Milestones Completed", value: "2 / 6" },
      { label: "Next Deadline", value: "15 Dec" },
    ],
    charts: [
      {
        title: "Project Progress",
        data: [
          { name: "Completed", value: 2 },
          { name: "In Review", value: 1 },
          { name: "Remaining", value: 3 },
        ],
        center: { value: "33%", label: "Complete" },
      },
      {
        title: "Supervisor Meetings",
        data: [
          { name: "Attended", value: 7 },
          { name: "Missed", value: 1 },
          { name: "Upcoming", value: 2 },
        ],
        center: { label: "Meetings" },
      },
    ],
  },
};

const Dashboard = () => {
  // Role comes from localStorage, so read it after mount.
  const [role, setRole] = useState(null);
  useEffect(() => setRole(getAuthUser()?.role || "student"), []);

  if (!role) return null;
  const { stats, charts } = DASHBOARDS[role] || DASHBOARDS.student;

  return (
    <div className="dashboard-page">
      <h4 className="dashboard-title">DASHBOARD</h4>

      {/* SUMMARY STRIP */}
      <div className="summary-card">
        {stats.map((s, i) => (
          <div key={s.label} style={{ display: "contents" }}>
            {i > 0 && <div className="divider" />}
            <div className="summary-item">
              <span className="label">{s.label}</span>
              <span className="value">{s.value}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        {charts.map((c) => (
          <DonutChart key={c.title} title={c.title} data={c.data} center={c.center} />
        ))}
      </div>
    </div>
  );
};

export default memo(Dashboard);
