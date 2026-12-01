"use client";

import React, { useState } from "react";
import "./CreateInvoice.css"; // Import the CSS file
import CustomDropdown from "../components/dropdown/customDropdown"; // Custom Dropdown component
import buildingBgImg from "../assets/BG.png"; // Background image for file upload
const buildingBg = buildingBgImg.src;
import fileIconImg from "../assets/fileIcon.png"; // File Icon for file upload
const fileIcon = fileIconImg.src;

const CreateInvoice = () => {
  const [formData, setFormData] = useState({
    invoiceDate: "",
    dueDate: "",
    policyNumber: "",
    coveragePeriod: "",
    companyName: "",
    phoneNumber: "",
    zipCode: "",
    emailAddress: "",
    city: "",
    address: "",
    clientName: "",
    clientPhone: "",
    clientEmail: "",
    clientCity: "",
    clientState: "",
    clientAddress: "",
    itemDescription1: "",
    itemDescription2: "",
    quantity1: "",
    quantity2: "",
    price1: "",
    price2: "",
    total: "",
    signature: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData({
      ...formData,
      signature: file, // store file object
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Invoice Data Submitted:", formData);
  };

  return (
    <div className="create-invoice-wrapper">
      {/* Invoice Information Form */}
      <div className="form-container">
        <div className="form-header">
          <h2>MONTHLY COVERAGE INVOICE</h2>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="invoiceDate">Invoice Date</label>
            <input
              type="date"
              id="invoiceDate"
              name="invoiceDate"
              value={formData.invoiceDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="dueDate">Due Date</label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="policyNumber">Policy Number</label>
            <input
              type="text"
              id="policyNumber"
              name="policyNumber"
              value={formData.policyNumber}
              placeholder="Enter Policy Number"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="coveragePeriod">Coverage Period</label>
            <input
              type="text"
              id="coveragePeriod"
              name="coveragePeriod"
              value={formData.coveragePeriod}
              placeholder="Enter Coverage Period"
              onChange={handleChange}
            />
          </div>
        </form>
      </div>

      {/* Company Information Form */}
      <div className="form-container">
        <div className="form-header">
          <h2>Company Information</h2>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="companyName">Company Name</label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              placeholder="Enter Company Name"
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
              placeholder="Enter Phone Number"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="zipCode">ZIP Code</label>
            <input
              type="text"
              id="zipCode"
              name="zipCode"
              value={formData.zipCode}
              placeholder="Enter ZIP Code"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="emailAddress">Email Address</label>
            <input
              type="email"
              id="emailAddress"
              name="emailAddress"
              value={formData.emailAddress}
              placeholder="Enter Email Address"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              placeholder="Enter City"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              placeholder="Enter Address"
              onChange={handleChange}
            />
          </div>
        </form>
      </div>

      {/* Bill To Information Form */}
      <div className="form-container">
        <div className="form-header">
          <h2>Bill To</h2>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="clientName">Client Name</label>
            <input
              type="text"
              id="clientName"
              name="clientName"
              value={formData.clientName}
              placeholder="Enter Client Name"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="clientPhone">Phone Number</label>
            <input
              type="text"
              id="clientPhone"
              name="clientPhone"
              value={formData.clientPhone}
              placeholder="Enter Phone Number"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="clientEmail">Email Address</label>
            <input
              type="email"
              id="clientEmail"
              name="clientEmail"
              value={formData.clientEmail}
              placeholder="Enter Email Address"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="clientZipCode">ZIP Code</label>
            <input
              type="text"
              id="clientZipCode"
              name="clientZipCode"
              value={formData.clientZipCode}
              placeholder="Enter ZIP Code"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="clientCity">City</label>
            <input
              type="text"
              id="clientCity"
              name="clientCity"
              value={formData.clientCity}
              placeholder="Enter City"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="clientState">State</label>
            <input
              type="text"
              id="clientState"
              name="clientState"
              value={formData.clientState}
              placeholder="Enter State"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="clientAddress">Billing Address</label>
            <input
              type="text"
              id="clientAddress"
              name="clientAddress"
              value={formData.clientAddress}
              placeholder="Enter Billing Address"
              onChange={handleChange}
            />
          </div>
        </form>
      </div>

      {/* Description of Coverage & Services Form */}
      <div className="form-container">
        <div className="form-header">
          <h2>Description of Coverage / Services</h2>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="itemDescription1">Item Description 1</label>
            <input
              type="text"
              id="itemDescription1"
              name="itemDescription1"
              value={formData.itemDescription1}
              placeholder="Enter Description"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="quantity1">Quantity</label>
            <input
              type="number"
              id="quantity1"
              name="quantity1"
              value={formData.quantity1}
              placeholder="Enter Quantity"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="price1">Price Per Unit</label>
            <input
              type="number"
              id="price1"
              name="price1"
              value={formData.price1}
              placeholder="Enter Price"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="itemDescription2">Item Description 2</label>
            <input
              type="text"
              id="itemDescription2"
              name="itemDescription2"
              value={formData.itemDescription2}
              placeholder="Enter Description"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="quantity2">Quantity</label>
            <input
              type="number"
              id="quantity2"
              name="quantity2"
              value={formData.quantity2}
              placeholder="Enter Quantity"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="price2">Price Per Unit</label>
            <input
              type="number"
              id="price2"
              name="price2"
              value={formData.price2}
              placeholder="Enter Price"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="total">TOTAL</label>
            <input
              type="number"
              id="total"
              name="total"
              value={formData.total}
              placeholder="Enter Total"
              onChange={handleChange}
            />
          </div>
        </form>
      </div>

      {/* Upload Digital Signature Form */}
      <div className="form-container">
        <div className="form-header">
          <h2>Upload Digital Signature</h2>
        </div>

        <form onSubmit={handleSubmit} className="form">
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

          <div className="form-group create-btn-wrapper">
            <button type="submit" className="btn">
              Create Invoice
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateInvoice;