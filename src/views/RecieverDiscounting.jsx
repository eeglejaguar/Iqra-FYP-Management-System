"use client";

import React, { useState } from "react";
import "./recieverDiscounting.css";
import { Modal, Input, DatePicker, Select, Space } from "antd";
const mockMails = [
  {
    id: 1,
    sender: "HMB Bank – Invoice Verification",
    receivedAt: "2026-01-27T10:45:00",
    preview:
      " HMB requests verification of Invoice No. INV-1298 submitted for discounting.",
    message:
      "We are writing to request your confirmation regarding Invoice No. INV-1298, which has been submitted to HMB Bank for invoice discounting.Kindly confirm whether the referenced invoice is genuine, valid, and issued by your organization, along with its outstanding status and due date. Your confirmation will allow us to proceed with the discounting process. Please respond at your earliest convenience.",
  },
  {
    id: 2,
    sender: "HMB Bank – Invoice Verification",
    receivedAt: "2026-01-27T10:45:00",
    preview:
      " HMB requests verification of Invoice No. INV-3759 submitted for discounting.",
    message:
      "This is to request your confirmation for Invoice No. INV-3759, which has been presented to HMB Bank for early payment / invoice discounting.Please confirm whether this invoice is authentic, unpaid, and accepted by your company. Upon receipt of your confirmation, we will proceed further.",
  },
  {
    id: 3,
    sender: "HMB Bank – Invoice Verification",
    receivedAt: "2026-01-27T10:45:00",
    preview:
      " HMB requests verification of Invoice No. INV-3789 submitted for discounting.",
    message:
      "We request your confirmation regarding Invoice No. INV-3789 submitted to HMB Bank for verification purposes.Kindly confirm the validity of this invoice and advise whether it is genuine and payable as per your records.Thank you for your cooperation.",
  },
];


export default function ReceiverDiscounting() {
  const { RangePicker } = DatePicker;
  const [searchText, setSearchText] = useState("");
  const [dateRange, setDateRange] = useState(null);
  const [readFilter, setReadFilter] = useState("all"); // all | read | unread

  const [expandedId, setExpandedId] = useState(null);
  const [paymentDays, setPaymentDays] = useState("");
  const [confirmModal, setConfirmModal] = useState(false);
  const [rejectModal, setRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [selectedMail, setSelectedMail] = useState(null);
  const [invoiceModal, setInvoiceModal] = useState(false);

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);

    return date.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  const resetState = () => {
    setExpandedId(null);
    setPaymentDays("");
    setRejectReason("");
    setConfirmModal(false);
    setRejectModal(false);
    setSelectedMail(null);
  };

  const handleConfirm = () => {
    console.log("CONFIRMED", selectedMail, paymentDays);
    resetState();
  };

  const handleReject = () => {
    console.log("REJECTED", selectedMail, rejectReason);
    resetState();
  };

  const filteredMails = mockMails.filter((mail) => {
    // SEARCH FILTER
    const searchMatch =
      mail.sender.toLowerCase().includes(searchText.toLowerCase()) ||
      mail.preview.toLowerCase().includes(searchText.toLowerCase()) ||
      mail.message.toLowerCase().includes(searchText.toLowerCase());

    // DATE RANGE FILTER
    const mailDate = new Date(mail.receivedAt);
    const dateMatch =
      !dateRange ||
      (mailDate >= dateRange[0].toDate() &&
        mailDate <= dateRange[1].toDate());

    // READ / UNREAD FILTER
    const isRead = expandedId === mail.id;
    const readMatch =
      readFilter === "all" ||
      (readFilter === "read" && isRead) ||
      (readFilter === "unread" && !isRead);

    return searchMatch && dateMatch && readMatch;
  });


  return (
    <div className="rd-page">
      <h2 className="rd-title">Inbox</h2>

      <div className="rd-filters mb-3">
        <div className="rd-filter-row">
          {/* LEFT */}
          <Input.Search
            placeholder="Search emails / invoice"
            allowClear
            style={{ width: 250 }}
            onChange={(e) => setSearchText(e.target.value)}
          />

          {/* RIGHT */}
          <Space>
            <RangePicker onChange={(dates) => setDateRange(dates)} />

            <Select
              value={readFilter}
              style={{ width: 160 }}
              onChange={setReadFilter}
              options={[
                { value: "all", label: "All" },
                { value: "read", label: "Read" },
                { value: "unread", label: "Unread" },
              ]}
            />
          </Space>
        </div>
      </div>



      <div className="rd-inbox">
        {filteredMails.map((mail) => (
          <div
            key={mail.id}
            className={`rd-mail-card ${expandedId === mail.id ? "expanded" : ""
              }`}
          >
            <div
              className="rd-mail-header"
              onClick={() =>
                setExpandedId(expandedId === mail.id ? null : mail.id)
              }
            >
              {/* LEFT SIDE */}
              <div className="rd-mail-left">
                <strong>{mail.sender}</strong>

                {/* Preview only when collapsed */}
                {expandedId !== mail.id && (
                  <p className="rd-preview">{mail.preview}</p>
                )}
              </div>

              {/* RIGHT SIDE */}
              <div className="rd-mail-right">
                <span className="rd-date">
                  {formatDateTime(mail.receivedAt)}
                </span>

                <span className="rd-arrow">
                  {expandedId === mail.id ? "▲" : "▼"}
                </span>
              </div>
            </div>

            {/* {expandedId === mail.id && ( */}
            <div
              className={`rd-mail-body-wrapper ${expandedId === mail.id ? "open" : ""}`}
            >
              <div className="rd-mail-body">
                <p className="rd-message">{mail.message}</p>

                <button
                  className="rd-btn rd-btn-invoice"
                  onClick={() => {
                    setSelectedMail(mail);
                    setInvoiceModal(true);
                  }}
                >
                  View Invoice Details
                </button>
                <br />

                <label className="rd-label">Payment TAT / Cycle (Days)</label>
                <input
                  type="number"
                  className="rd-input"
                  placeholder="Enter number of days"
                  value={paymentDays}
                  onChange={(e) => setPaymentDays(e.target.value)}
                />

                <div className="rd-actions">
                  <button
                    className="rd-btn rd-btn-reject"
                    onClick={() => {
                      setSelectedMail(mail);
                      setRejectModal(true);
                    }}
                  >
                    Reject
                  </button>

                  <button
                    className="rd-btn rd-btn-confirm"
                    disabled={!paymentDays}
                    onClick={() => {
                      setSelectedMail(mail);
                      setConfirmModal(true);
                    }}
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </div>
            {/* )} */}
          </div>
        ))}
      </div>

      {/* CONFIRM MODAL */}
      <Modal
        title="Confirm Payment"
        open={confirmModal}
        onOk={handleConfirm}
        onCancel={() => setConfirmModal(false)}
        okText="Yes"
        cancelText="No"
        okButtonProps={{ className: "rd-btn-confirm" }}
        cancelButtonProps={{ className: "rd-btn-reject" }}
      >
        <p>Do you really want to confirm this payment?</p>
      </Modal>

      {/* REJECT MODAL */}
      <Modal
        title="Reject Invoice"
        open={rejectModal}
        onCancel={() => setRejectModal(false)}
        footer={[
          <button
            key="reject"
            className="rd-btn rd-btn-confirm"
            disabled={!rejectReason}
            onClick={handleReject}
          >
            Confirm Rejection
          </button>,
        ]}
      >
        <label className="rd-label">Reason for rejection</label>
        <textarea
          className="rd-textarea"
          placeholder="I am rejecting because..."
          value={rejectReason}
          onChange={(e) => setRejectReason(e.target.value)}
        />
      </Modal>

      {/* Invoice Details Modal */}
      <Modal
        title="Invoice Details"
        open={invoiceModal}
        onCancel={() => setInvoiceModal(false)}
        footer={[
          <button
            key="close"
            className="rd-btn rd-btn-confirm"
            onClick={() => setInvoiceModal(false)}
          >
            Close
          </button>,
        ]}
      >
        <div className="rd-invoice-details">
          <p>
            <strong>Invoice Number:</strong>{" "}
            {selectedMail?.preview.match(/INV-\d+/)?.[0]}
          </p>
          <p><strong>Sender:</strong> {selectedMail?.sender}</p>
          <p><strong>Received At:</strong> {formatDateTime(selectedMail?.receivedAt)}</p>
          <p><strong>Status:</strong> Pending Verification</p>
          <p><strong>Amount:</strong> PKR 1,250,000</p>
          <p><strong>Currency:</strong> PKR</p>
          <p><strong>Due Date:</strong> 15-Feb-2026</p>
        </div>
      </Modal>

    </div>
  );
}
