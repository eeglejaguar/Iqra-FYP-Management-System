"use client";

import React, { useState } from "react";
import "./BankSetup.css"; // Import the CSS file

const BankSetup = () => {
  const [formData, setFormData] = useState({
    registeredName: "",
    country: "",
    city: "",
    totalBranches: "",
    address: "",
    email: "",
    url: "",
    swiftCode: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>Bank Setup</h2>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="registeredName">REGISTERED NAME</label>
          <input
            type="text"
            id="registeredName"
            name="registeredName"
            value={formData.registeredName}
            placeholder="Enter registered name"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="country">COUNTRY</label>
          <input
            type="text"
            id="country"
            name="country"
            value={formData.country}
            placeholder="Enter country"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="city">CITY</label>
          <input
            type="text"
            id="city"
            name="city"
            value={formData.city}
            placeholder="Enter city"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="totalBranches">TOTAL BANK BRANCHES</label>
          <input
            type="number"
            id="totalBranches"
            name="totalBranches"
            value={formData.totalBranches}
            placeholder="Enter total branches"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="address">ADDRESS</label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            placeholder="Enter address"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">EMAIL</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            placeholder="Enter email"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="url">URL</label>
          <input
            type="url"
            id="url"
            name="url"
            value={formData.url}
            placeholder="Enter URL"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="swiftCode">BANK SWIFT CODE</label>
          <input
            type="text"
            id="swiftCode"
            name="swiftCode"
            value={formData.swiftCode}
            placeholder="Enter SWIFT code"
            onChange={handleChange}
          />
        </div>

        <div className="form-group create-btn-wrapper">
          <button type="submit" className="btn">Create</button>
        </div>
      </form>
    </div>
  );
};

export default BankSetup;