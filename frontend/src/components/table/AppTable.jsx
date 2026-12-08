"use client";

import React, { useMemo, useState } from "react";
import "./AppTable.css";

const IconSearch = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M10.5 18.5a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M17 17l5 5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const IconPlus = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 5v14M5 12h14"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const IconFilter = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 6h16M8 10h8M10 14h4"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const IconEdit = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 20h9"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4 11.5-11.5Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const IconView = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

const IconDelete = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M3 6h18"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M8 6V4h8v2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M6 6l1 16h10l1-16"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export default function AppTable({
  title = "TABLE",
  searchPlaceholder = "Search here",
  createText = "Create New",
  showFilter = false,
  onCreate,
  onFilter,
  columns = [],
  data = [],
  showSearch = true,
  showCreate = true,
  pageSize = 6,
  emptyText = "No results found.",
}) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data;

    // Search every value in the row, including nested API objects
    // (e.g. row.student.fullName).
    return data.filter((row) => JSON.stringify(row ?? {}).toLowerCase().includes(q));
  }, [query, data, columns]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const pageRows = filtered.slice(start, start + pageSize);

  const goPrev = () => setPage((p) => Math.max(1, p - 1));
  const goNext = () => setPage((p) => Math.min(totalPages, p + 1));

  return (
    <div className="apptable-card">
      <div className="apptable-top">
        <h3 className="apptable-title">{title}</h3>

        <div className="apptable-tools">
          {showSearch && (
            <div className="apptable-search">
              <span className="apptable-searchIcon">
                <IconSearch />
              </span>
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={searchPlaceholder}
              />
            </div>
          )}

          {showFilter && (
            <button className="apptable-filterBtn" onClick={onFilter}>
              Filter <IconFilter />
            </button>
          )}

          {showCreate && (
            <button className="apptable-createBtn" onClick={onCreate}>
              {createText} <IconPlus />
            </button>
          )}
        </div>
      </div>

      <div className="apptable-tableWrap">
        <table className="apptable-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} style={{ width: col.width || "auto" }}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {pageRows.map((row, idx) => (
              <tr key={row.id ?? `${safePage}-${idx}`}>
                {columns.map((col) => (
                  <td key={col.key}>
                    {col.render ? col.render(row, idx + start) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}

            {pageRows.length === 0 && (
              <tr>
                <td className="apptable-empty" colSpan={columns.length}>
                  {emptyText}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="apptable-pagination">
        <button className="apptable-pageBtn" onClick={goPrev} aria-label="Prev">
          ‹
        </button>
        <div className="apptable-pagePill">{safePage}</div>
        <button className="apptable-pageBtn" onClick={goNext} aria-label="Next">
          ›
        </button>
      </div>
    </div>
  );
}

/** Small UI helpers you can reuse in columns */
export function StatusToggle({ checked = true, onChange }) {
  return (
    <label className="apptable-switch">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <span className="apptable-slider" />
    </label>
  );
}

export function ActionIcons({ onEdit, onView, onDelete }) {
  return (
    <div className="apptable-actions">
      <button type="button" className="apptable-iconBtn" onClick={onEdit} aria-label="Edit">
        <IconEdit />
      </button>
      <button type="button" className="apptable-iconBtn" onClick={onView} aria-label="View">
        <IconView />
      </button>
      <button type="button" className="apptable-iconBtn" onClick={onDelete} aria-label="Delete">
        <IconDelete />
      </button>
    </div>
  );
}