"use client";

import React, { useState } from "react";
import "./CreateDepartments.css"; // Import the CSS file

const CreateDepartments = () => {
  const [formData, setFormData] = useState({
    departmentName: "",
    regName: "",
    branchName: "",
    address: "",
    email: "",
    departCode: "",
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
        <h2>Create Department</h2>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="departmentName">DEPARTMENT HEAD</label>
          <input
            type="text"
            id="departmentName"
            name="departmentName"
            value={formData.departmentName}
            placeholder="Enter department name"
            onChange={handleChange}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="email">HEAD EMAIL</label>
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
          <label htmlFor="regName">REGISTERED NAME</label>
          <input
            type="text"
            id="regName"
            name="regName"
            value={formData.regName}
            placeholder="Enter registered name"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="branchName">BRANCH NAME</label>
          <input
            type="text"
            id="branchName"
            name="branchName"
            value={formData.branchName}
            placeholder="Enter branch name"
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
          <label htmlFor="departCode">DEPARTMENT CODE</label>
          <input
            type="text"
            id="departCode"
            name="departCode"
            value={formData.departCode}
            placeholder="Enter department code"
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

export default CreateDepartments;