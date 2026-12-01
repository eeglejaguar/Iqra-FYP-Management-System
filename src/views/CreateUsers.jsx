"use client";

import React, { useState } from "react";
import "./CreateUsers.css"; // Import the CSS file
import CustomDropdown from "../components/dropdown/customDropdown";
import buildingBgImg from "../assets/BG.png";
const buildingBg = buildingBgImg.src;
import fileIconImg from "../assets/fileIcon.png";
const fileIcon = fileIconImg.src;

const CreateUsers = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    empId: "",
    designation: "",
    email: "",
    num: "",
    department: "",
    reporting: "",
    country: "",
    role: "",
  });

  const [paymentData, setpaymentData] = useState({
    from: "",
    to: "",
    signature: "",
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
    <div className="create-user-wrapper">
      <div className="form-container">
        <div className="form-header">
          <h2>Create User</h2>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="firstName">FIRST NAME</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              placeholder="Enter first name"
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="lastName">LAST NAME</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              placeholder="Enter last name"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="empId">EMPLOYEE ID</label>
            <input
              type="text"
              id="empId"
              name="empId"
              value={formData.empId}
              placeholder="Enter employee ID"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="designation">DESIGNATION</label>
            <input
              type="text"
              id="designation"
              name="designation"
              value={formData.designation}
              placeholder="Enter designation"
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
            <label htmlFor="num">CONTACT NUMBER</label>
            <input
              type="tel"
              id="num"
              name="num"
              value={formData.num}
              placeholder="Enter contact number"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="department">DEPARTMENT</label>
            <input
              type="text"
              id="department"
              name="department"
              value={formData.department}
              placeholder="Enter department"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="reporting">REPORTING TO</label>
            <input
              type="text"
              id="reporting"
              name="reporting"
              value={formData.reporting}
              placeholder="Reporting to"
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
            <label>ROLE</label>
            <CustomDropdown
              placeholder="Select Role"
              value={formData.role}
              onChange={(selectedRole) =>
                setFormData({ ...formData, role: selectedRole })
              }
              options={[
                "Maker / Initiator",
                "Branch Manager",
                "Area Manager",
                "RDH",
                "Group Head",
                "Procurement Official",
              ]}
            />
          </div>
        </form>
      </div>

      <div className="form-container payment-form">
        <div className="form-header">
          <h2>USER PAYMENT MATRIX</h2>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {/* Row 1 */}
          <div className="form-group">
            <label htmlFor="from">FROM</label>
            <input
              type="text"
              id="from"
              name="from"
              value={formData.from}
              placeholder="From"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="to">TO</label>
            <input
              type="text"
              id="to"
              name="to"
              value={formData.to}
              placeholder="Sending to"
              onChange={handleChange}
            />
          </div>

          {/* Upload Box - LEFT COLUMN ONLY */}
          <div className="form-group signature-group">
            <label>Upload Digital Signature</label>

            <label
              htmlFor="signatureFile"
              className="signature-box"
              style={{
                backgroundImage: `linear-gradient(135deg, rgba(0,150,191,0.5), rgba(1,52,100,0.9)), url(${buildingBg})`,
              }}
            >
              <div className="signature-inner-border">
                <img
                  src={fileIcon}
                  alt="file icon"
                  className="signature-icon"
                />

                <span className="signature-text">
                  {formData.signature
                    ? formData.signature.name
                    : "Click to Upload"}
                </span>
              </div>
            </label>

            <input
              id="signatureFile"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </div>

          {/* Create Button - Full Width */}
          <div className="form-group create-btn-wrapper">
            <button type="submit" className="btn">
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateUsers;
