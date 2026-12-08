"use client";

import React from "react";
import "./CriteriaTable.css";

export default function CriteriaTable({
  title,
  columns,
  data,
  headerTheme = "gradient", // gradient | simple
  showButtons = true,
  onUpload,
  onView,
  onSave,
}) {
  return (
    <div className="criteria-wrapper">
      {title && <h3 className="criteria-title">{title}</h3>}

      <div className="criteria-table-container">
        <table className="criteria-table">
          <thead
            className={
              headerTheme === "gradient"
                ? "criteria-header gradient"
                : "criteria-header simple"
            }
          >
            <tr>
              {columns.map((col, index) => (
                <th key={index}>{col}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showButtons && (
        <div className="criteria-actions">
          {onUpload && (
            <button className="outline-btn" onClick={onUpload}>
              Upload Attachments
            </button>
          )}

          {onView && (
            <button className="outline-btn" onClick={onView}>
              View
            </button>
          )}

          {onSave && (
            <button className="primary-btn" onClick={onSave}>
              Save
            </button>
          )}
        </div>
      )}
    </div>
  );
}