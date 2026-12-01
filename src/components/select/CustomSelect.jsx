"use client";

import { useState } from "react";

const CustomSelect = ({ options, value, onChange, placeholder }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="custom-select">
      <div
        className={`custom-select-input ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        {value || placeholder}
        <span className="arrow">▾</span>
      </div>

      {open && (
        <div className="custom-select-dropdown">
          {options.map((opt) => (
            <div
              key={opt}
              className="custom-select-option"
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomSelect;
