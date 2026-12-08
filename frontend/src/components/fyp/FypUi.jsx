"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { message } from "antd";
import "./fyp.css";
import bgImg from "../../assets/bg_cover.jpg";
import fileIconImg from "../../assets/fileIcon.png";

const STATUS_COLORS = {
  green: ["Approved", "Completed", "Active", "Held", "Submitted", "A", "A-"],
  blue: ["In Progress", "Under Review", "Scheduled", "Upcoming"],
  amber: ["Pending", "Revision Required", "B+", "B"],
  red: ["Rejected", "Overdue"],
};

/** "REVISION_REQUIRED" -> "Revision Required" (API enums to display text). */
export const humanize = (value) =>
  typeof value === "string" && value === value.toUpperCase()
    ? value.toLowerCase().replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : value;

/** Coloured pill for a status string, e.g. <StatusBadge value="Approved" /> or "APPROVED" */
export function StatusBadge({ value }) {
  const label = humanize(value);
  const color =
    Object.keys(STATUS_COLORS).find((c) => STATUS_COLORS[c].includes(label)) || "gray";
  return <span className={`fyp-badge ${color}`}>{label}</span>;
}

/** "08 Dec 2026" from an ISO date string. */
export const formatDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";

/** Thin progress bar with a % label. */
export function ProgressBar({ value }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div className="fyp-progress">
        <span style={{ width: `${value}%` }} />
      </div>
      <small>{value}%</small>
    </div>
  );
}

/** Campus-photo file picker. Shows the chosen file name. */
export function FileUpload({ name, accept = ".pdf,.doc,.docx,.zip", onChange }) {
  const [fileName, setFileName] = useState("");
  return (
    <label
      className="fyp-upload"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(0,150,191,0.55), rgba(1,52,100,0.9)), url(${bgImg.src})`,
      }}
    >
      <span className="inner" />
      <img src={fileIconImg.src} alt="" />
      <span>{fileName || "Click to upload (PDF, Word or ZIP)"}</span>
      <input
        type="file"
        name={name}
        accept={accept}
        onChange={(e) => {
          const f = e.target.files?.[0];
          setFileName(f?.name || "");
          onChange?.(f);
        }}
      />
    </label>
  );
}

/**
 * Generic form built from a field list.
 * fields: [{ name, label, type: text|email|date|number|select|textarea|file, options, placeholder, full }]
 *   options: strings, or { value, label } objects.
 *   file fields hold the File object itself.
 * onSubmit(values): optional async handler (e.g. an API call). If it throws,
 *   its message is shown and the form stays. Otherwise shows successText and
 *   goes to redirectTo.
 */
export function FypForm({ title, subtitle, fields, submitText = "Submit", successText, redirectTo, onSubmit }) {
  const router = useRouter();
  const [values, setValues] = useState({});
  const [busy, setBusy] = useState(false);

  const set = (name, value) => setValues((v) => ({ ...v, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const missing = fields.filter((f) => f.required && !values[f.name]);
    if (missing.length) {
      message.error(`Please fill: ${missing.map((f) => f.label).join(", ")}`);
      return;
    }
    if (onSubmit) {
      setBusy(true);
      try {
        await onSubmit(values);
      } catch (err) {
        message.error(err.message || "Something went wrong");
        return;
      } finally {
        setBusy(false);
      }
    }
    message.success(successText || `${title} saved`);
    if (redirectTo) router.push(redirectTo);
  };

  return (
    <div className="fyp-form-card">
      <h2>{title}</h2>
      {subtitle && <p className="fyp-subtitle">{subtitle}</p>}

      <form className="fyp-form" onSubmit={handleSubmit}>
        {fields.map((f) => (
          <div key={f.name} className={`fyp-field ${f.full || f.type === "textarea" || f.type === "file" ? "full" : ""}`}>
            <label htmlFor={f.name}>
              {f.label}
              {f.required && " *"}
            </label>

            {f.type === "select" ? (
              <select id={f.name} value={values[f.name] || ""} onChange={(e) => set(f.name, e.target.value)}>
                <option value="">{f.placeholder || `Select ${f.label.toLowerCase()}`}</option>
                {f.options.map((o) => {
                  const opt = typeof o === "object" ? o : { value: o, label: o };
                  return (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  );
                })}
              </select>
            ) : f.type === "textarea" ? (
              <textarea
                id={f.name}
                value={values[f.name] || ""}
                placeholder={f.placeholder}
                onChange={(e) => set(f.name, e.target.value)}
              />
            ) : f.type === "file" ? (
              <FileUpload name={f.name} accept={f.accept} onChange={(file) => set(f.name, file)} />
            ) : (
              <input
                id={f.name}
                type={f.type || "text"}
                value={values[f.name] || ""}
                placeholder={f.placeholder}
                onChange={(e) => set(f.name, e.target.value)}
              />
            )}
          </div>
        ))}

        <div className="fyp-actions">
          <button type="submit" className="fyp-btn" disabled={busy}>
            {busy ? "Please wait..." : submitText}
          </button>
          <button type="button" className="fyp-btn secondary" onClick={() => router.back()}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

/** Hook for table pages: `go("/path")` to navigate from a button. */
export function useGo() {
  const router = useRouter();
  return (path) => router.push(path);
}
