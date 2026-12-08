"use client";

import { useCallback, useEffect, useState } from "react";
import { message, Modal, Input } from "antd";
import AppTable from "../../components/table/AppTable";
import { StatusBadge, formatDate, useGo } from "../../components/fyp/FypUi";
import { api, fileUrl } from "../../lib/api";
import { getAuthUser } from "../../utils/auth";

const DECISIONS = {
  APPROVED: "Approve",
  REVISION_REQUIRED: "Request Revision",
  REJECTED: "Reject",
};

// One page for all roles: students see their own proposals,
// supervisors the ones sent to them, the FYP office everything.
export default function Proposals() {
  const go = useGo();
  const [role, setRole] = useState(null);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewing, setReviewing] = useState(null); // { row, status }
  const [feedback, setFeedback] = useState("");

  const load = useCallback(() => {
    setLoading(true);
    api("/proposals")
      .then(setRows)
      .catch((err) => message.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setRole(getAuthUser()?.role);
    load();
  }, [load]);

  const submitReview = async () => {
    const { row, status } = reviewing;
    try {
      await api(`/proposals/${row.id}/review`, { method: "PATCH", body: { status, feedback } });
      message.success(`Proposal "${row.title}" marked ${status.toLowerCase().replace("_", " ")}`);
      setReviewing(null);
      setFeedback("");
      load();
    } catch (err) {
      message.error(err.message);
    }
  };

  const isStudent = role === "student";

  const columns = [
    { key: "sr", header: "#", width: 50, render: (_r, i) => i + 1 },
    { key: "title", header: "Proposal Title" },
    ...(isStudent
      ? [{ key: "supervisor", header: "Supervisor", width: 170, render: (r) => r.supervisor?.fullName }]
      : [
          {
            key: "student",
            header: "Student",
            width: 190,
            render: (r) => (
              <>
                {r.student?.fullName}
                <br />
                <small style={{ color: "#6b7280" }}>{r.student?.rollNumber}</small>
              </>
            ),
          },
        ]),
    ...(role === "admin" ? [{ key: "supervisor", header: "Supervisor", width: 160, render: (r) => r.supervisor?.fullName }] : []),
    { key: "domain", header: "Domain", width: 110, render: (r) => r.domain || "-" },
    { key: "createdAt", header: "Submitted", width: 120, render: (r) => formatDate(r.createdAt) },
    {
      key: "document",
      header: "Document",
      width: 150,
      render: (r) =>
        r.documentUrl ? (
          <a href={fileUrl(r.documentUrl)} target="_blank" rel="noreferrer">
            {r.documentName}
          </a>
        ) : (
          "-"
        ),
    },
    { key: "status", header: "Status", width: 140, render: (r) => <StatusBadge value={r.status} /> },
    isStudent
      ? { key: "feedback", header: "Feedback", width: 200, render: (r) => r.feedback || "-" }
      : {
          key: "decision",
          header: "Decision",
          width: 220,
          render: (r) =>
            r.status === "PENDING" ? (
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <button className="fyp-btn small" onClick={() => setReviewing({ row: r, status: "APPROVED" })}>Approve</button>
                <button className="fyp-btn small secondary" onClick={() => setReviewing({ row: r, status: "REVISION_REQUIRED" })}>Revise</button>
                <button className="fyp-btn small danger" onClick={() => setReviewing({ row: r, status: "REJECTED" })}>Reject</button>
              </div>
            ) : (
              r.feedback || "-"
            ),
        },
  ];

  return (
    <>
      <AppTable
        title={isStudent ? "MY PROPOSALS" : "PROPOSALS"}
        showCreate={isStudent}
        createText="Submit Proposal"
        onCreate={() => go("/proposals/submit")}
        columns={columns}
        data={rows}
        pageSize={8}
        emptyText={loading ? "Loading..." : "No proposals yet"}
      />

      <Modal
        open={!!reviewing}
        title={reviewing ? `${DECISIONS[reviewing.status]}: ${reviewing.row.title}` : ""}
        okText={reviewing ? DECISIONS[reviewing.status] : "OK"}
        okButtonProps={{ danger: reviewing?.status === "REJECTED" }}
        onOk={submitReview}
        onCancel={() => {
          setReviewing(null);
          setFeedback("");
        }}
      >
        <p style={{ marginBottom: 8 }}>Feedback for the student (optional):</p>
        <Input.TextArea rows={4} value={feedback} onChange={(e) => setFeedback(e.target.value)} maxLength={2000} />
      </Modal>
    </>
  );
}
