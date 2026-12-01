"use client";

import { memo, useEffect, useState } from "react";
import "./dashboard.css";
import { useRouter } from "next/navigation";
 
const UserDashboard = () => {
 
  const router = useRouter();
  const navigate = (to, opts) => (opts?.replace ? router.replace(to) : router.push(to));
  const [userRole, setUserRole] = useState(JSON.parse(localStorage.getItem("auth")).role)
  const [notifications, setNotifications] = useState([]);
 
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
 
  // function to calculate duration like "2h ago"
  const getTimeAgo = (dateString) => {
    const receivedDate = new Date(dateString);
    const now = new Date();
 
    const diffMs = now - receivedDate;
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMinutes / 60);
    const diffDays = Math.floor(diffHours / 24);
 
    if (diffMinutes < 60) return `${diffMinutes} min ago`;
    if (diffHours < 24) return `${diffHours} hr ago`;
    return `${diffDays} day ago`;
  };
 
  // format date like 27 Jan 2026
  const formatDate = (dateString) => {
    const date = new Date(dateString);
 
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };
 
  useEffect(() => {
 
 
    // console.log(userRole);
    // console.log(JSON.parse(localStorage.getItem("auth")).role);
    if (userRole === "buyer") {
      setNotifications([
        {
          id: 1,
          title: "HMB Bank – Invoice Verification",
          receivedAt: "2026-01-27T10:45:00",
          preview:
            " HMB requests verification of Invoice No. INV-1298 submitted for discounting.",
          message:
            "We are writing to request your confirmation regarding Invoice No. INV-1298, which has been submitted to HMB Bank for invoice discounting.Kindly confirm whether the referenced invoice is genuine, valid, and issued by your organization, along with its outstanding status and due date. Your confirmation will allow us to proceed with the discounting process. Please respond at your earliest convenience.",
        },
        {
          id: 2,
          title: "HMB Bank – Invoice Verification",
          receivedAt: "2026-01-27T10:45:00",
          preview:
            " HMB requests verification of Invoice No. INV-3759 submitted for discounting.",
          message:
            "This is to request your confirmation for Invoice No. INV-3759, which has been presented to HMB Bank for early payment / invoice discounting.Please confirm whether this invoice is authentic, unpaid, and accepted by your company. Upon receipt of your confirmation, we will proceed further.",
        },
        {
          id: 3,
          title: "HMB Bank – Invoice Verification",
          receivedAt: "2026-01-27T10:45:00",
          preview:
            " HMB requests verification of Invoice No. INV-3789 submitted for discounting.",
          message:
            "We request your confirmation regarding Invoice No. INV-3789 submitted to HMB Bank for verification purposes.Kindly confirm the validity of this invoice and advise whether it is genuine and payable as per your records.Thank you for your cooperation.",
        },
      ])
    } else if (userRole === "supplier") {
      setNotifications([
        {
          id: 1,
          title: "Discounting Request Approved",
          receivedAt: "2026-01-27T10:45:00",
          preview:
            "Your request for invoice discounting has been approved. Please view the offer details.",
          message:
            "Your invoice discounting request has been approved by the bank. Please log in to your dashboard and view the offer details including rate, tenor, and disbursement amount. You may accept or reject the offer from the offer section.",
        },
        {
          id: 2,
          title: "Offer Available for Invoice Discounting",
          receivedAt: "2026-01-27T11:30:00",
          preview:
            "An offer is now available for your invoice discounting request. Click to review.",
          message:
            "The bank has generated an offer against your submitted invoice for discounting. Please review the offer terms and conditions in your portal. If accepted, funds will be disbursed accordingly.",
        },
      ])
    }
 
  }, [])
 
  return (
    <div className="dashboard-page">
      {/* PAGE TITLE */}
      <h4 className="dashboard-title">DASHBOARD</h4>
 
      {/* SUMMARY STRIP */}
      <div className="summary-card">
        <div className="summary-item">
          <span className="label">Total Requests</span>
          <span className="value">100</span>
        </div>
 
        <div className="divider" />
 
        <div className="summary-item">
          <span className="label">Total Request This Year</span>
          <span className="value">70</span>
        </div>
 
        <div className="divider" />
 
        <div className="summary-item">
          <span className="label">Open Requests</span>
          <span className="value">10</span>
        </div>
      </div>
 
      <div className="notifications mt-3">
        <h4 style={{ marginBottom: "1rem" }}>Notifications</h4>
        {notifications.length > 0 ? (
          notifications.map((row) => (
            <div key={row.id} className="mail-card" onClick={() => {
              console.log(userRole);
              userRole === "supplier" && navigate("/request-discount");
              userRole === "buyer" && navigate("/inbox");
              // navigate("/inbox")
            }}>
              {/* ICON */}
              <div className="mail-icon">🔔</div>
 
              {/* LEFT SIDE */}
              <div className="mail-left">
                <h6 className="mail-title">{row.title}</h6>
                <p className="mail-preview">{row.preview}</p>
              </div>
 
              {/* RIGHT SIDE */}
              <div className="mail-right">
                <span className="mail-time">{formatDate(row.receivedAt)}</span>
                <span className="mail-duration">{getTimeAgo(row.receivedAt)}</span>
              </div>
 
              {/* UNREAD DOT */}
              <div className="mail-dot"></div>
            </div>
          ))
        ) : (
          <div className="no-notifications">
            <h6>No Notifications</h6>
            <p>You don’t have any new notifications right now.</p>
          </div>
        )}
 
      </div>
    </div>
  );
};
 
export default memo(UserDashboard);