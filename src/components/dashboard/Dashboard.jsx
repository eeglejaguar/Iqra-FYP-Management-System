"use client";

import { memo, useEffect, useState } from "react";
import "./dashboard.css";
import GreenLineChart from "../charts/GreenLineChart";
import { getAuthUser } from "../../utils/auth";

const months = ["Sep", "Oct", "Nov", "Dec"]; // Fall 2026 session so far
const series = (values) => values.map((value, i) => ({ month: months[i], value }));

// What each role sees on the dashboard: two headline numbers + two charts.
// Demo numbers; swap for API data later.
const DASHBOARDS = {
  admin: {
    stats: [
      { label: "Active Projects", value: 48 },
      { label: "Registered Students", value: 142 },
    ],
    charts: [
      { title: "Proposals Submitted", data: series([12, 31, 9, 4]), max: 40 },
      { title: "Milestone Submissions", data: series([8, 26, 54, 38]), max: 60 },
    ],
  },
  supervisor: {
    stats: [
      { label: "My Groups", value: 6 },
      { label: "Pending Reviews", value: 4 },
    ],
    charts: [
      { title: "Submissions Reviewed", data: series([2, 7, 11, 3]), max: 15 },
      { title: "Meetings Held", data: series([4, 9, 12, 5]), max: 15 },
    ],
  },
  student: {
    stats: [
      { label: "Milestones Completed", value: "2 / 6" },
      { label: "Next Deadline", value: "15 Dec" },
    ],
    charts: [
      { title: "Project Progress (%)", data: series([10, 25, 50, 50]), max: 100 },
      { title: "Supervisor Meetings", data: series([1, 2, 3, 1]), max: 5 },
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
          <GreenLineChart key={c.title} title={c.title} data={c.data} max={c.max} />
        ))}
      </div>
    </div>
  );
};

export default memo(Dashboard);
