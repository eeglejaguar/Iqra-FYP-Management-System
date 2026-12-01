"use client";

import React, { useState } from "react";
import "./CreateClaim.css"; // Import the CSS file for styling
import CustomDropdown from "../components/dropdown/customDropdown"; // Custom Dropdown component
import buildingBgImg from "../assets/BG.png"; // Background image for file upload
const buildingBg = buildingBgImg.src;
import fileIconImg from "../assets/fileIcon.png"; // File Icon for file upload
const fileIcon = fileIconImg.src;

const CreateClaim = () => {
  const [formData, setFormData] = useState({
    employeeName: "",
    accTitle: "",
    patientName: "",
    relation: "",
    companyName: "",
    authLetterNo: "",
    phoneNumber: "",
    cnic: "",
    outPatientClaim: [
      { patientName: "", relation: "", amount: "" },
      { patientName: "", relation: "", amount: "" },
    ],
    hospitalName: "",
    doctorName: "",
    admissionDate: "",
    dischargeDate: "",
    sourceOfAdmission: "",
    hasSufferedBefore: "",
    claimedAmount: "",
    attachments: [],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("outPatientClaim")) {
      const index = parseInt(name.split("[")[1].split("]")[0], 10);
      const updatedOutPatientClaim = [...formData.outPatientClaim];
      updatedOutPatientClaim[index][name.split(".")[1]] = value;
      setFormData({ ...formData, outPatientClaim: updatedOutPatientClaim });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData({
      ...formData,
      attachments: [...formData.attachments, file],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Claim Data Submitted:", formData);
  };

  return (
    <div className="create-claim-wrapper">
      {/* Employee Details Form */}
      {/* Employee Details Form */}
      <div className="form-container">
        <div className="form-header">
          <h2>Employee Details</h2>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="employeeName">Employee Name</label>
            <input
              type="text"
              id="employeeName"
              name="employeeName"
              value={formData.employeeName}
              placeholder="Enter employee name"
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="accTitle">Account Title</label>
            <input
              type="text"
              id="accTitle"
              name="accTitle"
              value={formData.accTitle}
              placeholder="Enter account title"
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="patientName">Patient Name</label>
            <input
              type="text"
              id="patientName"
              name="patientName"
              value={formData.patientName}
              placeholder="Enter patient name"
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="relation">Relation</label>
            <input
              type="text"
              id="relation"
              name="relation"
              value={formData.relation}
              placeholder="Enter relation"
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="companyName">Company Name</label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              placeholder="Enter company name"
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="authLetterNo">Authorization Letter No.</label>
            <input
              type="text"
              id="authLetterNo"
              name="authLetterNo"
              value={formData.authLetterNo}
              placeholder="Enter authorization letter number"
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="phoneNumber">Phone Number</label>
            <input
              type="text"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              placeholder="Enter phone number"
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="cnic">CNIC</label>
            <input
              type="text"
              id="cnic"
              name="cnic"
              value={formData.cnic}
              placeholder="Enter CNIC"
              onChange={handleChange}
            />
          </div>
        </form>
      </div>

      {/* Outpatient Claim Form */}
      <div className="form-container">
        <div className="form-header">
          <h2>Outpatient Claim</h2>
        </div>
        <form onSubmit={handleSubmit} className="form">
          {formData.outPatientClaim.map((claim, index) => (
            <div key={index} className="form-group">
              <label>Patient Name</label>
              <input
                type="text"
                name={`outPatientClaim[${index}].patientName`}
                value={claim.patientName}
                placeholder="Enter patient name"
                onChange={handleChange}
              />
              <label>Relation</label>
              <input
                type="text"
                name={`outPatientClaim[${index}].relation`}
                value={claim.relation}
                placeholder="Enter relation"
                onChange={handleChange}
              />
              <label>Amount</label>
              <input
                type="number"
                name={`outPatientClaim[${index}].amount`}
                value={claim.amount}
                placeholder="Enter amount"
                onChange={handleChange}
              />
            </div>
          ))}
        </form>
      </div>

      {/* Hospitalisation / Pre & Post Hospitalisation Claim Form */}
      <div className="form-container">
        <div className="form-header">
          <h2>Hospitalisation / Pre & Post Hospitalisation Claim (IPD)</h2>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="hospitalName">Hospital Name</label>
            <input
              type="text"
              id="hospitalName"
              name="hospitalName"
              value={formData.hospitalName}
              placeholder="Enter hospital name"
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="doctorName">Treating Doctor Name</label>
            <input
              type="text"
              id="doctorName"
              name="doctorName"
              value={formData.doctorName}
              placeholder="Enter treating doctor name"
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="admissionDate">Admission Date</label>
            <input
              type="date"
              id="admissionDate"
              name="admissionDate"
              value={formData.admissionDate}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="dischargeDate">Discharge Date</label>
            <input
              type="date"
              id="dischargeDate"
              name="dischargeDate"
              value={formData.dischargeDate}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Source of Admission</label>
            <div>
              <label>
                <input
                  type="radio"
                  name="sourceOfAdmission"
                  value="Emergency"
                  checked={formData.sourceOfAdmission === "Emergency"}
                  onChange={handleChange}
                />
                Emergency
              </label>
              <label>
                <input
                  type="radio"
                  name="sourceOfAdmission"
                  value="Elective/Planned"
                  checked={formData.sourceOfAdmission === "Elective/Planned"}
                  onChange={handleChange}
                />
                Elective / Planned
              </label>
              <label>
                <input
                  type="radio"
                  name="sourceOfAdmission"
                  value="Other"
                  checked={formData.sourceOfAdmission === "Other"}
                  onChange={handleChange}
                />
                Other
              </label>
            </div>
          </div>
          <div className="form-group">
            <label>Has the claimant suffered from this illness before?</label>
            <div>
              <label>
                <input
                  type="radio"
                  name="hasSufferedBefore"
                  value="Yes"
                  checked={formData.hasSufferedBefore === "Yes"}
                  onChange={handleChange}
                />
                Yes
              </label>
              <label>
                <input
                  type="radio"
                  name="hasSufferedBefore"
                  value="No"
                  checked={formData.hasSufferedBefore === "No"}
                  onChange={handleChange}
                />
                No
              </label>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="claimedAmount">Claimed Amount</label>
            <input
              type="number"
              id="claimedAmount"
              name="claimedAmount"
              value={formData.claimedAmount}
              placeholder="Enter claimed amount"
              onChange={handleChange}
            />
          </div>
        </form>
      </div>

      {/* Attachments Form */}
      <div className="form-container">
        <div className="form-header">
          <h2>Attachments Required</h2>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label>Upload Attachments</label>
            <label
              htmlFor="attachmentFile"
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
                  {formData.attachments.length
                    ? formData.attachments.map((file) => file.name).join(", ")
                    : "Click to Upload"}
                </span>
              </div>
            </label>
            <input
              id="attachmentFile"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </div>

          <div className="form-group create-btn-wrapper">
            <button type="submit" className="btn">
              Submit Claim
            </button>
          </div>
        </form>
      </div>

      
    </div>
  );
};

export default CreateClaim;
