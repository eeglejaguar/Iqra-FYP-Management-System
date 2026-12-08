"use client";

import { useState } from "react";
import { Input, InputNumber, Select, DatePicker } from "antd";
import "./floatingInputs.css"

export const FloatingInput = ({ label, value, onChange, ...props }) => {
  const [active, setActive] = useState(false);

  return (
    <div className={`floating-wrapper ${active || value ? "active" : ""}`}>
      <label>{label}</label>
      <Input
        {...props}
        value={value}
        onFocus={() => setActive(true)}
        onBlur={(e) => setActive(e.target.value ? true : false)}
        onChange={onChange}
      />
    </div>
  );
};

export const FloatingTextArea = ({ label, value, onChange, ...props }) => {
  const [active, setActive] = useState(false);

  return (
    <div className={`floating-wrapper ${active || value ? "active" : ""}`}>
      <label>{label}</label>
      <Input.TextArea
        {...props}
        value={value}
        onFocus={() => setActive(true)}
        onBlur={(e) => setActive(e.target.value ? true : false)}
        onChange={onChange}
      />
    </div>
  );
};

export const FloatingNumber = ({ label, value, onChange, ...props }) => {
  const [active, setActive] = useState(false);

  return (
    <div className={`floating-wrapper ${active || value ? "active" : ""}`}>
      <label>{label}</label>
      <InputNumber
        {...props}
        value={value}
        style={{ width: "100%" }}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(value ? true : false)}
        onChange={(val) => {
          onChange?.(val);
          setActive(val ? true : false);
        }}
      />
    </div>
  );
};

export const FloatingSelect = ({ label, value, onChange, children, ...props }) => {
  const [active, setActive] = useState(false);

  return (
    <div className={`floating-wrapper ${active || value ? "active" : ""}`}>
      <label>{label}</label>
      <Select
        {...props}
        value={value}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(value ? true : false)}
        onChange={(val) => {
          onChange?.(val);
          setActive(val ? true : false);
        }}
      >
        {children}
      </Select>
    </div>
  );
};

export const FloatingDatePicker = ({ label, value, onChange, ...props }) => {
  const [active, setActive] = useState(false);

  return (
    <div className={`floating-wrapper ${active || value ? "active" : ""}`}>
      <label>{label}</label>
      <DatePicker
        {...props}
        value={value}
        style={{ width: "100%" }}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(value ? true : false)}
        onChange={(val) => {
          onChange?.(val);
          setActive(val ? true : false);
        }}
      />
    </div>
  );
};
