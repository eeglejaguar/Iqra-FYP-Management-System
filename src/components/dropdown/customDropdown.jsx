"use client";

import React, { useState, useRef, useEffect } from "react";
import "./customDropdown.css";

const CustomDropdown = ({ options = [], value, onChange, placeholder }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="custom-dropdown" ref={dropdownRef}>
      <div
        className={`dropdown-selected ${open ? "active" : ""}`}
        onClick={() => setOpen(!open)}
      >
        {value || placeholder}
        <span className={`arrow ${open ? "rotate" : ""}`}>⌄</span>
      </div>

      <div className={`dropdown-options ${open ? "show" : ""}`}>
        {options.map((option, index) => (
          <div
            key={index}
            className="dropdown-option"
            style={{ animationDelay: `${index * 0.05}s` }}
            onClick={() => {
              onChange(option);
              setOpen(false);
            }}
          >
            {option}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomDropdown;