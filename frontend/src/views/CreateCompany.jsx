"use client";

import React, { useState } from "react";
import "./CreateCompany.css"; // Import the CSS file

const CreateCompany = () => {
  const [formData, setFormData] = useState({
    companyName: "",
    person1: "",
    person2: "",
    contact1:"",
    contact2:"",
    city: "",
    area: "",
    address: "",
    email1: "",
    email2: "",
    url: "",
    country: "",
    state: ""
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
        <h2>Create Company</h2>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="companyName">COMPANY FULL NAME</label>
          <input
            type="text"
            id="companyName"
            name="companyName"
            value={formData.companyName}
            placeholder="Enter company full name"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="person1">CONTACT PERSON 1</label>
          <input
            type="text"
            id="person1"
            name="person1"
            value={formData.person1}
            placeholder="Enter name"
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="person2">CONTACT PERSON 2</label>
          <input
            type="text"
            id="person2"
            name="person2"
            value={formData.person2}
            placeholder="Enter name"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email1">EMAIL(PERSON 1)</label>
          <input
            type="email"
            id="email1"
            name="email1"
            value={formData.email1}
            placeholder="Enter email"
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="email2">EMAIL(PERSON 2)</label>
          <input
            type="email"
            id="email2"
            name="email2"
            value={formData.email2}
            placeholder="Enter email"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact1">CONTACT NO (PERSON 1)</label>
          <input
            type="tel"
            id="contact1"
            name="contact1"
            value={formData.contact1}
            placeholder="Enter contact number"
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="contact2">CONTACT NO (PERSON 2)</label>
          <input
            type="tel"
            id="contact2"
            name="contact2"
            value={formData.country}
            placeholder="Enter country"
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
          <label htmlFor="state">STATE / PROVINCE</label>
          <input
            type="text"
            id="state"
            name="state"
            value={formData.state}
            placeholder="Enter State/Province"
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
          <label htmlFor="area">AREA</label>
          <input
            type="text"
            id="area"
            name="area"
            value={formData.area}
            placeholder="Enter area"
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

        <div className="form-group create-btn-wrapper">
          <button type="submit" className="btn">
            Create
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateCompany;
