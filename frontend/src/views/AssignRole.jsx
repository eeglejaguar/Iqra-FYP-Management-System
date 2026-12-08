"use client";

import React, { useState } from "react";
import "./AssignRole.css"; // Import the CSS file
import CustomDropdown from "../components/dropdown/customDropdown";

const AssignRole = () => {
  const [formData, setFormData] = useState({
    roleId: "",
    user: "",
    description: "",
    date: "",
    status: "",
    role: "",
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

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    setFormData({
      ...formData,
      signature: file, // store file object
    });

    console.log("Selected File:", file);
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>Assign Role</h2>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="roleId">ROLE ID</label>
          <input
            type="text"
            id="roleId"
            name="roleId"
            value={formData.roleId}
            placeholder="Role ID"
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="user">USER</label>
          <input
            type="text"
            id="user"
            name="user"
            value={formData.user}
            placeholder="User"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">DESCRIPTION</label>
          <input
            type="text"
            id="description"
            name="description"
            value={formData.description}
            placeholder="Enter description"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="date">CREATE DATE</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            placeholder="Enter date"
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>ROLE</label>
          <CustomDropdown
            placeholder="Select Role"
            value={formData.role}
            onChange={(selectedRole) =>
              setFormData({ ...formData, role: selectedRole })
            }
            options={["Maker", "Checker", "Approving Authority"]}
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">STATUS</label>
          <input
            type="text"
            id="status"
            name="status"
            value={formData.status}
            placeholder="Enter status"
            onChange={handleChange}
          />
        </div>
        <div className="form-group create-btn-wrapper">
          <button type="submit" className="btn">
            Create
          </button>
        </div>
      </form>
    </div>
  );
};

export default AssignRole;
