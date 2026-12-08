"use client";

import {
  Button,
  DatePicker,
  Divider,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
  Space,
  Upload,
} from "antd";
import DataTable from "../components/table/DataTable";
import { useState, useMemo } from "react";
import { gradientColor } from "../globals/variables/colors";
import "./senderInvoiceDiscounting.css";
import TextArea from "antd/es/input/TextArea";
import GenerateOfferModal from "../components/modal/offerModal/GenerateOfferModal";
import RatingModal from "../components/modal/ratingModal/RatingModal";
import { getAuthUser } from "../utils/auth";

const ManageDiscounting = () => {
  const user = getAuthUser();
  const isOperations = user?.role === "operations";
  const [data, setData] = useState([
    {
      invoiceNumber: "INV-1200",
      requestDate: "2026-01-25",
      dueDate: "2026-03-25",
      invoiceTo: "ABC Trading LLC",
      amount: "120,000",
      invoiceStatus: "Open",
      senderConfirmation: "-",
      receiverConfirmation: "Confirmed",
    },
    {
      invoiceNumber: "INV-1200",
      requestDate: "2026-01-25",
      dueDate: "2026-03-25",
      invoiceTo: "ABC Trading LLC",
      amount: "120,000",
      invoiceStatus: "Open",
      senderConfirmation: "Confirmed",
      receiverConfirmation: "Confirmed",
    },
    {
      invoiceNumber: "INV-1200",
      requestDate: "2026-01-25",
      dueDate: "2026-03-25",
      invoiceTo: "ABC Trading LLC",
      amount: "120,000",
      invoiceStatus: "Open",
      senderConfirmation: "Pending",
      receiverConfirmation: "Confirmed",
    },
    {
      invoiceNumber: "INV-1200",
      requestDate: "2026-01-25",
      dueDate: "2026-03-25",
      invoiceTo: "ABC Trading LLC",
      amount: "120,000",
      invoiceStatus: "Open",
      senderConfirmation: "-",
      receiverConfirmation: "Pending",
    },
    {
      invoiceNumber: "INV-1200",
      requestDate: "2026-01-25",
      dueDate: "2026-03-25",
      invoiceTo: "ABC Trading LLC",
      amount: "120,000",
      invoiceStatus: "Open",
      senderConfirmation: "-",
      receiverConfirmation: "-",
    },
    {
      invoiceNumber: "INV-1200",
      requestDate: "2026-01-25",
      dueDate: "2026-03-25",
      invoiceTo: "ABC Trading LLC",
      amount: "120,000",
      invoiceStatus: "Open",
      senderConfirmation: "-",
      receiverConfirmation: "Rejected",
      receiverRemarks: "Fake invoice",
    },
    {
      invoiceNumber: "INV-1300",
      requestDate: "2026-01-23",
      dueDate: "2026-03-25",
      invoiceTo: "XYZ Services Pvt Ltd",
      amount: "100,000",
      invoiceStatus: "Open",
      senderConfirmation: "Rejected",
      receiverConfirmation: "Confirmed",
      senderRemarks: "offer amount too low",
    },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isReceiverModalOpen, setIsReceiverModalOpen] = useState(false);
  const [newReceiver, setNewReceiver] = useState("");

  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [rejectRemarks, setRejectRemarks] = useState("");

  const [form] = Form.useForm();

  const receivers = [
    { id: 1, name: "ABC Trading LLC" },
    { id: 2, name: "XYZ Services Pvt Ltd" },
  ];

  const fallbackHeaders = {
    "Invoice Number": "",
    "Request Date": "",
    "Invoice To": "",
    Amount: "",
    Status: "",
  };
  const rulesColumns = useMemo(() => {
    // VIEW PRODUCT COLUMN
    const viewProductColumn = {
      id: "offer",
      header: "Actions",
      minSize: 120,
      enableSorting: false,
      enableColumnFilter: false,
      Cell: ({ row }) => (
        <>
          {row.original.receiverConfirmation === "Confirmed" &&
            row.original.senderConfirmation === "Pending" && (
              <span style={{ color: "#0A4027" }}>
                Waiting for sender approval
              </span>
            )}
          {row.original.receiverConfirmation === "Pending" &&
            row.original.senderConfirmation === "-" && (
              <span style={{ color: "#0A4027" }}>
                Waiting for receiver approval
              </span>
            )}
          {row.original.receiverConfirmation === "Confirmed" &&
            row.original.senderConfirmation === "Confirmed" && (
              <Button
                size="small"
                onClick={() => {
                  console.log(row.original);
                  setSelectedOffer(row.original);
                  setIsRatingModalOpen(true);
                }}
                style={{
                  // fontFamily: "monospace",
                  letterSpacing: "0.5px",
                  height: "2rem",
                  background: gradientColor,
                  color: "white",
                  borderRadius: "10px",
                  padding: "1rem",
                }}
              >
                Rating
              </Button>
            )}
          {row.original.receiverConfirmation === "Confirmed" &&
            row.original.senderConfirmation === "-" && (
              <Button
                size="small"
                onClick={() => {
                  console.log(row.original);
                  setSelectedOffer(row.original);
                  setIsOfferModalOpen(true);
                }}
                style={{
                  // fontFamily: "monospace",
                  letterSpacing: "0.5px",
                  height: "2rem",
                  background: gradientColor,
                  color: "white",
                  borderRadius: "10px",
                  padding: "1rem",
                }}
              >
                Generate Offer
              </Button>
            )}
          {row.original.receiverConfirmation === "-" &&
            row.original.senderConfirmation === "-" && (
              <Button
                size="small"
                onClick={() => {
                  console.log(row.original);
                  handleSendForVerification(row.original);
                  // setSelectedOffer(row.original);
                  // setIsOfferModalOpen(true);
                }}
                style={{
                  // fontFamily: "monospace",
                  letterSpacing: "0.5px",
                  height: "2rem",
                  background: gradientColor,
                  color: "white",
                  borderRadius: "10px",
                  padding: "1rem",
                }}
              >
                Send for Verification
              </Button>
            )}
          {row.original.receiverConfirmation === "Rejected" &&
            row.original.senderConfirmation === "-" && (
              <Button
                size="small"
                onClick={() => {
                  console.log(row.original);
                  // setSelectedOffer(row.original);
                  // setIsOfferModalOpen(true);
                }}
                style={{
                  // fontFamily: "monospace",
                  letterSpacing: "0.5px",
                  height: "2rem",
                  background: gradientColor,
                  color: "white",
                  borderRadius: "10px",
                  padding: "1rem",
                }}
              >
                Receiver Remarks
              </Button>
            )}
          {row.original.receiverConfirmation === "Confirmed" &&
            row.original.senderConfirmation === "Rejected" && (
              <Button
                size="small"
                onClick={() => {
                  console.log(row.original);
                  // setSelectedOffer(row.original);
                  // setIsOfferModalOpen(true);
                }}
                style={{
                  // fontFamily: "monospace",
                  letterSpacing: "0.5px",
                  height: "2rem",
                  background: gradientColor,
                  color: "white",
                  borderRadius: "10px",
                  padding: "1rem",
                }}
              >
                Sender Remarks
              </Button>
            )}
        </>
      ),
    };

    // FALLBACK HEADERS
    if (!data || data.length === 0) {
      return [
        ...Object.keys(fallbackHeaders).map((key) => ({
          accessorKey: key,
          header: key,
          minSize: Math.max(key.length * 10, 120),
        })),
        viewProductColumn,
      ];
    }

    const excludedKeys = ["id", "offerStatus"];

    const dynamicColumns = Object.keys(data[0])
      .filter((key) => !excludedKeys.includes(key))
      .map((key) => {
        const headerText = key
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (str) => str.toUpperCase());

        return {
          accessorKey: key,
          header: headerText,
          minSize: Math.max(headerText.length * 10, 120),

          // FORMAT VALUES SAFELY
          Cell: ({ cell }) => {
            const value = cell.getValue();

            // if (key === 'isActive') {
            //     return value ? 'Active' : 'Disabled';
            // }

            if (key === "amount") {
              return `Rs. ${value}`;
            }

            return value;
          },
        };
      });

    if (isOperations) {
      return [...dynamicColumns, viewProductColumn];
    }

    return dynamicColumns;
  }, [data, fallbackHeaders, isOperations]);

  const showModal = async () => {
    setIsModalOpen(true);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const formItemLayout = {
    labelCol: {
      xs: { span: 24 },
      sm: { span: 6 },
    },
    wrapperCol: {
      xs: { span: 24 },
      sm: { span: 14 },
    },
  };

  const handleSendForVerification = (record) => {
    Modal.confirm({
      title: "Send for Verification",
      content: (
        <>
          <p>Are you sure you want to send this invoice for verification?</p>
          <p>
            <b>Invoice Number:</b> {record.invoiceNumber}
          </p>
          <p>
            <b>Amount:</b> Rs. {record.amount}
          </p>
        </>
      ),
      okText: "Yes, Send",
      cancelText: "Cancel",
      okButtonProps: {
        style: { background: gradientColor },
      },
      onOk: () => {
        console.log("Sent for verification:", record);

        // 👉 API call goes here
        // sendForVerification(record.id);

        // Optional UI update
        // setData(prev =>
        //   prev.map(row =>
        //     row.invoiceNumber === record.invoiceNumber
        //       ? { ...row, receiverConfirmation: "Pending" }
        //       : row
        //   )
        // );
      },
    });
  };

  return (
    <div>
      {/* Generate Offer Modal */}
      <GenerateOfferModal
        isOfferModalOpen={isOfferModalOpen}
        setIsOfferModalOpen={setIsOfferModalOpen}
        selectedOffer={selectedOffer}
      />

      {/* Rating  */}
      <RatingModal
        open={isRatingModalOpen}
        invoiceData={selectedOffer}
        onCancel={() => setIsRatingModalOpen(false)}
        onSubmit={(data) => {
          console.log("Rating Submitted:", data);
          setIsRatingModalOpen(false);
        }}
      />

      {/* Reject Offer Modal */}
      <Modal
        title="Reject Offer"
        open={isRejectModalOpen}
        onCancel={() => setIsRejectModalOpen(false)}
        onOk={() => {
          if (!rejectRemarks.trim()) {
            message.error("Remarks are required");
            return;
          }
          console.log(
            "Offer rejected:",
            selectedOffer,
            "Remarks:",
            rejectRemarks,
          );
          setRejectRemarks("");
          setIsRejectModalOpen(false);
        }}
        okText="Submit"
      >
        <Form layout="vertical">
          <Form.Item label="Remarks" required>
            <TextArea
              rows={4}
              value={rejectRemarks}
              onChange={(e) => setRejectRemarks(e.target.value)}
              placeholder="Enter rejection remarks"
            />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Add New Receiver"
        open={isReceiverModalOpen}
        onOk={() => {
          // API call or state update here
          console.log("New Receiver:", newReceiver);
          setIsReceiverModalOpen(false);
          setNewReceiver("");
        }}
        onCancel={() => setIsReceiverModalOpen(false)}
      >
        <Input
          placeholder="Receiver name"
          value={newReceiver}
          onChange={(e) => setNewReceiver(e.target.value)}
        />
      </Modal>

      {/* ------------------------------------------------------------------------------------------------- */}
      <h4>Manage Discounting</h4>

      <DataTable columns={rulesColumns} data={data}>
        {/* <Button style={{ background: gradientColor, color: "white", fontSize: "medium", fontWeight: "600", height: "40px" }} onClick={showModal}>Request Discounting</Button> */}
      </DataTable>
    </div>
  );
};

export default ManageDiscounting;
