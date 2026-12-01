"use client";

import React, { useState, useEffect } from "react";
import "./DataShare.css";
import { FaShareAlt } from "react-icons/fa";
import { IoSend } from "react-icons/io5";
import { FiUpload } from "react-icons/fi";
import CustomDropdown from "../components/dropdown/customDropdown";

const DataShare = () => {
  const [formData, setFormData] = useState({
    sendTo: "",
    file: null,
    comments: "",
  });

  const [role, setRole] = useState(""); // To hold the role

  useEffect(() => {
    // Get user role from localStorage (as per your earlier setup)
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setRole(user.role); // Assuming the role is stored in localStorage
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      file: e.target.files[0],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Data Share:", formData);
  };

  // Define options based on role
  const getSendToOptions = () => {
    if (role === "checker") {
      return ["Insurance Company", "Takaful Company"];
    }
    return ["Insurance Company", "Takaful Company", "Other Options..."]; // Add more options if needed for other roles
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>DATA SHARE</h2>
      </div>

      <form onSubmit={handleSubmit} className="form">
        {/* SEND TO */}
        <div className="form-group">
          <label>SEND TO</label>
          <CustomDropdown
            placeholder="Select User"
            value={formData.sendTo}
            onChange={(selectedRole) =>
              setFormData({ ...formData, sendTo: selectedRole })
            }
            options={getSendToOptions()} // Get options based on role
          />
        </div>

        {/* FILE UPLOAD */}
        <div className="form-group">
          <label>FILE UPLOAD</label>
          <div className="upload-wrapper">
            <input
              type="file"
              onChange={handleFileChange}
              className="upload-input"
            />
            <FiUpload className="upload-icon" />
          </div>
        </div>

        {/* COMMENTS */}
        <div className="form-group full-width">
          <label>COMMENTS</label>
          <textarea
            name="comments"
            value={formData.comments}
            placeholder="Enter comments..."
            onChange={handleChange}
            rows="4"
          />
        </div>

        {/* BUTTONS */}
        <div className="form-actions">
          <button type="button" className="outline-btn">
            Share <FaShareAlt />
          </button>

          <button type="submit" className="btn">
            Send <IoSend />
          </button>
        </div>
      </form>
    </div>
  );
};

export default DataShare;