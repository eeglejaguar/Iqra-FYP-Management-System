"use client";

import { useCallback, useEffect, useState } from "react";
import { message, Modal, Input } from "antd";
import AppTable from "../../components/table/AppTable";
import { StatusBadge, formatDate } from "../../components/fyp/FypUi";
import { api, fileUrl } from "../../lib/api";

const FILTERS = [
  { value: "PENDING", label: "Pending" },
  { value: "APPROVED", label: "Approved" },
  { value: "REJECTED", label: "Rejected" },
  { value: "", label: "All" },
];

// FYP office screen: approve or reject supervisor registrations.
export default function SupervisorApprovals() {
  const [status, setStatus] = useState("PENDING");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rejecting, setRejecting] = useState(null);
  const [reason, setReason] = useState("");

  const load = useCallback(() => {
    setLoading(true);
    api(`/supervisors/registrations${status ? `?status=${status}` : ""}`)
      .then(setRows)
      .catch((err) => message.error(err.message))
      .finally(() => setLoading(false));
  }, [status]);

  useEffect(load, [load]);

  const approve = async (row) => {
    try {
      const res = await api(`/supervisors/${row.id}/approve`, { method: "PATCH" });
      message.success(`${res.fullName} approved`);
      load();
    } catch (err) {
      message.error(err.message);
    }
  };

  const reject = async () => {
    try {
      await api(`/supervisors/${rejecting.id}/reject`, { method: "PATCH", body: { reason } });
      message.success(`${rejecting.fullName} rejected`);
      setRejecting(null);
      setReason("");
      load();
    } catch (err) {
      message.error(err.message);
    }
  };

  const columns = [
    { key: "sr", header: "#", width: 50, render: (_r, i) => i + 1 },
    {
      key: "fullName",
      header: "Supervisor",
      render: (r) => (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            className="approval-avatar"
            style={r.avatarUrl ? { backgroundImage: `url(${fileUrl(r.avatarUrl)})` } : undefined}
          >
            {!r.avatarUrl && r.fullName?.[0]}
          </span>
          <div>
            {r.fullName}
            <br />
            <small style={{ color: "#6b7280" }}>{r.email}</small>
          </div>
        </div>
      ),
    },
    { key: "employeeId", header: "Employee ID", width: 120, render: (r) => r.supervisorProfile?.employeeId },
    { key: "designation", header: "Designation", width: 160, render: (r) => r.supervisorProfile?.designation },
    { key: "expertise", header: "Expertise", render: (r) => r.supervisorProfile?.expertise || "-" },
    { key: "createdAt", header: "Registered", width: 120, render: (r) => formatDate(r.createdAt) },
    { key: "status", header: "Status", width: 110, render: (r) => <StatusBadge value={r.status} /> },
    {
      key: "action",
      header: "Action",
      width: 170,
      render: (r) =>
        r.status === "PENDING" ? (
          <div style={{ display: "flex", gap: 6 }}>
            <button className="fyp-btn small" onClick={() => approve(r)}>Approve</button>
            <button className="fyp-btn small danger" onClick={() => setRejecting(r)}>Reject</button>
          </div>
        ) : (
          <small style={{ color: "#6b7280" }}>
            {r.status === "REJECTED" ? r.supervisorProfile?.rejectionReason : `on ${formatDate(r.supervisorProfile?.reviewedAt)}`}
          </small>
        ),
    },
  ];

  return (
    <>
      <div className="approval-filters" role="tablist" aria-label="Filter by status">
        {FILTERS.map((f) => (
          <button
            key={f.label}
            role="tab"
            aria-selected={status === f.value}
            className={`approval-filter${status === f.value ? " active" : ""}`}
            onClick={() => setStatus(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <AppTable
        title="SUPERVISOR APPROVALS"
        showCreate={false}
        columns={columns}
        data={rows}
        pageSize={8}
        emptyText={loading ? "Loading..." : "No supervisor registrations here"}
      />

      <Modal
        open={!!rejecting}
        title={rejecting ? `Reject ${rejecting.fullName}` : ""}
        okText="Reject"
        okButtonProps={{ danger: true, disabled: reason.trim().length < 3 }}
        onOk={reject}
        onCancel={() => {
          setRejecting(null);
          setReason("");
        }}
      >
        <p style={{ marginBottom: 8 }}>Reason (shown to the supervisor when they try to log in):</p>
        <Input.TextArea rows={3} value={reason} onChange={(e) => setReason(e.target.value)} maxLength={500} />
      </Modal>
    </>
  );
}
