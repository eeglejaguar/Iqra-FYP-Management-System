"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import mockMails from "./mockMails";
import "./inbox.css";
import logoImg from "../../assets/HMB_Logo.png";
const logo = logoImg.src;

const Inbox = () => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const navigate = (to, opts) => (opts?.replace ? router.replace(to) : router.push(to));

  const handleMailClick = (mail) => {
    navigate("/receiver-discount", {
      state: { mail },
    });
    setOpen(false);
  };

  const handleInvoiceClick = (invoiceNo) => {
    // navigate(`/receiver-discount?invoice=${invoiceNo}`);
    navigate(`/inbox`);
    setOpen(false);
  };

  // 🔹 Render preview with clickable INV
  const renderPreview = (text) => {
    const match = text.match(/INV-\d+/);
    if (!match) return text;

    const invoiceNo = match[0];
    const parts = text.split(invoiceNo);

    return (
      <>
        {parts[0]}
        <span
          className="invoice-link"
          onClick={(e) => {
            e.stopPropagation(); // 🚫 stop parent click
            handleInvoiceClick(invoiceNo);
          }}
        >
          {invoiceNo}
        </span>
        {parts[1]}
      </>
    );
  };

  return (
    <>
      {/* Floating Button */}
      <button className="inbox-fab" onClick={() => setOpen(true)}>
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M21 15a4 4 0 0 1-4 4H7l-4 4V5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
        </svg>
      </button>

      {open && <div className="inbox-overlay" onClick={() => setOpen(false)} />}

      {/* Panel */}
      <aside className={`inbox-panel ${open ? "open" : ""}`}>
        <header className="inbox-header">
          <div className="inbox-header-left">
            <img src={logo} alt="Logo" className="inbox-logo" />
            <span className="inbox-title">Notifications</span>
          </div>

          <button onClick={() => setOpen(false)}>✕</button>
        </header>

        <div className="inbox-list">
          {mockMails.map((mail) => (
            <div
              key={mail.id}
              className="mail-item"
              onClick={() => handleMailClick(mail)}
            >
              <div className="mail-preview">
                {renderPreview(mail.preview)}
              </div>

              <div className="mail-datetime">
                <span className="mail-time">
                  {new Date(mail.receivedAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>

                <span className="mail-date">
                  {new Date(mail.receivedAt).toLocaleDateString("en-GB", {
                    weekday: "short",
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </>
  );
};

export default Inbox;
