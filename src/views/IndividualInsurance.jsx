"use client";

import React, { useMemo, useState } from "react";
import AppTable, { ActionIcons } from "../components/table/AppTable";
import "./IndividualInsurance.css";
import { Modal, Button } from "react-bootstrap";

export default function IndividualInsurance() {
  const [rows] = useState([
    {
      id: 1,
      trackingId: "1491",
      name: "Mustafa Hussain",
      email: "mustafa@g..",
      type: "Child Education",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
    },
    {
      id: 2,
      trackingId: "1492",
      name: "Mahad Arshad",
      email: "mahad1@g..",
      type: "Income Continuation",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
    },
    {
      id: 3,
      trackingId: "1493",
      name: "Sheikh Rafay",
      email: "rafay@gma..",
      type: "Natural Death",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
    },
    {
      id: 4,
      trackingId: "1494",
      name: "Syed Moiz",
      email: "moiz@gma..",
      type: "Domestic Travel",
      contactNo: "+973 12345678",
      createdDate: "14 Oct,2024",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const handleGeneratePayOrder = (row) => {
    setSelectedRow(row); // Set the row to display in the modal
    setShowModal(true); // Show the modal
  };

  // const columns = useMemo(
  //   () => [
  //     {
  //       key: "sr",
  //       header: "#",
  //       width: 50,
  //       render: (_row, index) => index + 1,
  //     },
  //     { key: "trackingId", header: "Tracking ID", width: 120 },
  //     { key: "name", header: "Name", width: 200 },
  //     { key: "email", header: "Email", width: 200 },
  //     { key: "type", header: "Type", width: 180 },
  //     { key: "contactNo", header: "Contact No", width: 160 },
  //     { key: "createdDate", header: "Created Date", width: 150 },
  //     {
  //       key: "action",
  //       header: "Action",
  //       width: 120,
  //       render: (row) => (
  //         <>
  //           <ActionIcons
  //             onEdit={() => console.log("edit", row)}
  //             onView={() => console.log("view", row)}
  //             onDelete={() => console.log("delete", row)}
  //           />
  //           <Button
  //             variant="primary"
  //             size="sm"
  //             onClick={() => handleGeneratePayOrder(row)} // Generate Pay Order button
  //           >
  //             Generate Pay Order
  //           </Button>
  //         </>
  //       ),
  //     },
  //   ],
  //   []
  // );
  const columns = useMemo(
    () => [
      {
        key: "sr",
        header: "#",
        width: 50,
        render: (_row, index) => index + 1,
      },
      { key: "trackingId", header: "Tracking ID", width: 120 },
      { key: "name", header: "Name", width: 200 },
      { key: "email", header: "Email", width: 200 },
      { key: "type", header: "Type", width: 180 },
      { key: "contactNo", header: "Contact No", width: 160 },
      { key: "createdDate", header: "Created Date", width: 150 },
      {
        key: "action",
        header: "Action",
        width: 220, // Increased width to accommodate the new button
        render: (row) => (
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <ActionIcons
              onEdit={() => console.log("edit", row)}
              onView={() => console.log("view", row)}
              onDelete={() => console.log("delete", row)}
            />
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleGeneratePayOrder(row)} // Generate Pay Order button
            >
              Sent Pay Order
            </Button>
          </div>
        ),
      },
    ],
    [],
  );

  const handleCloseModal = () => setShowModal(false);

  const handlePrint = () => {
    window.print(); // Print functionality for the modal content
  };

  return (
    <div className="individual-insurance-page">
      <AppTable
        title="INDIVIDUAL INSURANCE"
        searchPlaceholder="Search here"
        createText="Create New"
        onCreate={() => console.log("Create New Insurance")}
        columns={columns}
        data={rows}
        pageSize={6}
      />

      {/* Modal for Generating Pay Order */}
      {/* <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Invoice Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedRow && (
            <div className="invoice-details">
              <p>
                <strong>Tracking ID:</strong> {selectedRow.trackingId}
              </p>
              <p>
                <strong>Name:</strong> {selectedRow.name}
              </p>
              <p>
                <strong>Email:</strong> {selectedRow.email}
              </p>
              <p>
                <strong>Type:</strong> {selectedRow.type}
              </p>
              <p>
                <strong>Contact No:</strong> {selectedRow.contactNo}
              </p>
              <p>
                <strong>Created Date:</strong> {selectedRow.createdDate}
              </p>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
          <Button variant="primary" onClick={handlePrint}>
            Print Invoice
          </Button>
        </Modal.Footer>
      </Modal> */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Pay Order & Send to Insurance</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {selectedRow && (
            <div className="invoice-modal">
              {/* Invoice Details */}
              <h5 className="mb-3">Pay Order Information</h5>

              <div className="row mb-2">
                <div className="col-md-4">
                  <strong>Tracking ID:</strong>
                </div>
                <div className="col-md-8">{selectedRow.trackingId}</div>
              </div>

              <div className="row mb-2">
                <div className="col-md-4">
                  <strong>Customer Name:</strong>
                </div>
                <div className="col-md-8">{selectedRow.name}</div>
              </div>

              <div className="row mb-2">
                <div className="col-md-4">
                  <strong>Email:</strong>
                </div>
                <div className="col-md-8">{selectedRow.email}</div>
              </div>

              <div className="row mb-2">
                <div className="col-md-4">
                  <strong>Insurance Type:</strong>
                </div>
                <div className="col-md-8">{selectedRow.type}</div>
              </div>

              <div className="row mb-2">
                <div className="col-md-4">
                  <strong>Contact No:</strong>
                </div>
                <div className="col-md-8">{selectedRow.contactNo}</div>
              </div>

              <div className="row mb-4">
                <div className="col-md-4">
                  <strong>Created Date:</strong>
                </div>
                <div className="col-md-8">{selectedRow.createdDate}</div>
              </div>

              {/* Select Insurance Company */}
              <div className="mb-4">
                <label className="form-label">
                  <strong>Select Insurance Company</strong>
                </label>
                <select className="form-control">
                  <option>Select Insurance Company</option>
                  <option>Allianz Insurance</option>
                  <option>Takaful Insurance</option>
                  <option>MetLife Insurance</option>
                  <option>Zurich Insurance</option>
                </select>
              </div>

              {/* Attach Documents */}
              <div className="mb-4">
                <label className="form-label">
                  <strong>Attach Supporting Documents</strong>
                </label>
                <input type="file" className="form-control" multiple />
              </div>

              {/* Remarks */}
              <div className="mb-3">
                <label className="form-label">
                  <strong>Remarks</strong>
                </label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Write remarks for the insurance company..."
                />
              </div>
            </div>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Cancel
          </Button>

          <Button variant="success">Confirm & Send Pay Order</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
