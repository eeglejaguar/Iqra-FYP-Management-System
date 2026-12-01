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
import {
  FloatingInput,
  FloatingTextArea,
  FloatingNumber,
  FloatingSelect,
  FloatingDatePicker,
} from "../components/inputs/FloatingInputs";
import DataTable from "../components/table/DataTable";
import { useState, useMemo } from "react";
import { gradientColor } from "../globals/variables/colors";
import FormModal from "../components/modal/FormModal";
import {
  MinusCircleOutlined,
  PlusOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import "./companySetup.css";
import TextArea from "antd/es/input/TextArea";

const SupplierOnboarding = () => {
  const [data, setData] = useState([
    {
      id: 1,
      companyLegalName: "ABC Trading LLC",
      companyType: "Private Limited",
      registrationNumber: "SECP-987654",
      taxRegistrationNumber: "NTN-1234567",
      countryOfRegistration: "Pakistan",
      incorporationDate: "2022-06-15",
      companyEmail: "info@abctrading.com",
      companyPhone: "+92-300-1234567",
      authorizedPersonName: "Ali Khan",
      accountTitle: "ABC Trading LLC",
      ibanOrAccountNumber: "PK36SCBL0000001234567890",
      createdAt: "2026-01-28",
    },
    {
      id: 2,
      companyLegalName: "XYZ Services Pvt Ltd",
      companyType: "Public Limited",
      registrationNumber: "UAE-554433",
      taxRegistrationNumber: "VAT-998877",
      countryOfRegistration: "UAE",
      incorporationDate: "2021-03-10",
      companyEmail: "contact@xyzservices.ae",
      companyPhone: "+971-55-8899776",
      authorizedPersonName: "Omar Al Faisal",
      accountTitle: "XYZ Services Pvt Ltd",
      ibanOrAccountNumber: "AE070331234567890123456",
      createdAt: "2026-01-27",
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isReceiverModalOpen, setIsReceiverModalOpen] = useState(false);
  const [newReceiver, setNewReceiver] = useState("");

  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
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
    Receiver: "",
    Amount: "",
    Status: "",
  };
  const rulesColumns = useMemo(() => {
    if (!data || data.length === 0) return [];

    const excludedKeys = ["id"];

    const columns = Object.keys(data[0])
      .filter((key) => !excludedKeys.includes(key))
      .map((key) => ({
        accessorKey: key,
        header: key
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (str) => str.toUpperCase()),
        minSize: 150,
        Cell: ({ cell }) => {
          const value = cell.getValue();

          if (key === "incorporationDate" || key === "createdAt") {
            return new Date(value).toLocaleDateString();
          }

          return value;
        },
      }));

    return columns;
  }, [data]);

  const showModal = async () => {
    setIsModalOpen(true);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const formItemLayout = {
    labelCol: {
      xs: { span: 24 },
      sm: { span: 12 },
    },
    wrapperCol: {
      xs: { span: 24 },
      sm: { span: 14 },
    },
  };

  const onFinish = async (values) => {
    const newCompany = {
      id: Date.now(), // temporary ID (API will replace later)
      companyLegalName: values.companyLegalName,
      companyType: values.companyType,
      registrationNumber: values.registrationNumber,
      taxRegistrationNumber: values.taxRegistrationNumber,
      countryOfRegistration: values.countryOfRegistration,
      incorporationDate: values.incorporationDate.format("YYYY-MM-DD"),
      companyEmail: values.companyEmail,
      companyPhone: values.companyPhone,
      authorizedPersonName: values.authorizedPersonName,
      accountTitle: values.accountTitle,
      ibanOrAccountNumber: values.ibanOrAccountNumber,
      createdAt: new Date().toISOString().split("T")[0],
    };

    setData((prev) => [...prev, newCompany]);

    form.resetFields();
    setIsModalOpen(false);
  };

  return (
    <div>
      {/* Offer Details Modal */}
      <Modal
        title="Offer Details"
        open={isOfferModalOpen}
        onCancel={() => setIsOfferModalOpen(false)}
        footer={null}
      >
        {selectedOffer && (
          <>
            <Space direction="vertical" size="middle" style={{ width: "100%" }}>
              <div>
                <b>Discount valid till (days):</b> 15
              </div>
              <div>
                <b>Payment given in (days):</b> 10
              </div>
              <div>
                <b>Payment % to be given:</b> 90%
              </div>
              <div>
                <b>Additional % offer:</b> 2%
              </div>
              <div>
                <b>Total payment amount:</b> Rs. {selectedOffer.amount * 0.92}
              </div>
            </Space>

            <Divider />

            <Space style={{ width: "100%", justifyContent: "flex-end" }}>
              <Button
                danger
                onClick={() => {
                  setIsOfferModalOpen(false);
                  setIsRejectModalOpen(true);
                }}
              >
                Reject Offer
              </Button>

              <Button
                type="primary"
                style={{ background: gradientColor }}
                onClick={() => {
                  Modal.confirm({
                    title: "Confirm Acceptance",
                    content: "Are you sure you want to accept this offer?",
                    onOk: () => {
                      console.log("Offer accepted:", selectedOffer);
                      setIsOfferModalOpen(false);
                    },
                  });
                }}
              >
                Accept Offer
              </Button>
            </Space>
          </>
        )}
      </Modal>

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

      {/* Request Invoice Discounting Modal */}
      <FormModal
        zIndex="2000"
        style={{ width: "100%" }}
        isModalOpen={isModalOpen}
        handleCancel={handleCancel}
        modalName="Supplier Onboarding"
      >
        <Form
          form={form}
          layout="vertical"
          style={{ width: "100%" }}
          onFinish={onFinish}
        >
          {/* =========================
     COMPANY REGISTRATION (KYB)
  ========================= */}

          <Form.Item
            name="taxRegistrationNumber"
            rules={[
              {
                required: true,
                message: "Tax registration number is required",
              },
            ]}
          >
            <FloatingInput label="NTN / GST / VAT" />
          </Form.Item>

          <Form.Item
            name="companyLegalName"
            rules={[
              { required: true, message: "Company legal name is required" },
            ]}
          >
            <FloatingInput label="Company Legal Name" />
          </Form.Item>

          <Form.Item
            name="companyType"
            rules={[{ required: true, message: "Select company type" }]}
          >
            <FloatingSelect label="Company Type">
              <Select.Option value="Private Limited">
                Private Limited
              </Select.Option>
              <Select.Option value="Public Limited">
                Public Limited
              </Select.Option>
              <Select.Option value="Partnership">Partnership</Select.Option>
              <Select.Option value="Sole Proprietor">
                Sole Proprietor
              </Select.Option>
            </FloatingSelect>
          </Form.Item>

          <Form.Item
            name="registrationNumber"
            rules={[
              { required: true, message: "Registration number is required" },
            ]}
          >
            <FloatingInput label="Registration Number" />
          </Form.Item>

          <Form.Item
            name="countryOfRegistration"
            rules={[{ required: true, message: "Select country" }]}
          >
            <FloatingSelect label="Country of Registration">
              <Select.Option value="Pakistan">Pakistan</Select.Option>
              <Select.Option value="UAE">UAE</Select.Option>
              <Select.Option value="UK">UK</Select.Option>
              <Select.Option value="Other">Other</Select.Option>
            </FloatingSelect>
          </Form.Item>

          <Form.Item
            name="incorporationDate"
            rules={[{ required: true, message: "Select incorporation date" }]}
          >
            <FloatingDatePicker label="Date of Incorporation" />
          </Form.Item>

          <Form.Item
            name="registeredAddress"
            rules={[
              { required: true, message: "Registered address is required" },
            ]}
          >
            <FloatingTextArea
              label="Registered Address"
              rows={3}
              maxLength={200}
            />
          </Form.Item>

          <Form.Item
            name="companyEmail"
            rules={[
              { required: true, message: "Company email is required" },
              { type: "email", message: "Invalid email format" },
            ]}
          >
            <FloatingInput label="Company Email" />
          </Form.Item>

          <Form.Item
            name="companyPhone"
            rules={[{ required: true, message: "Company phone is required" }]}
          >
            <FloatingInput label="Company Phone" />
          </Form.Item>

          <Form.Item name="companyWebsite">
            <FloatingInput label="Company Website (optional)" />
          </Form.Item>

          {/* =========================
     AUTHORIZED REPRESENTATIVE
  ========================= */}

          <Form.Item
            name="authorizedPersonName"
            rules={[
              { required: true, message: "Authorized person name is required" },
            ]}
          >
            <FloatingInput label="Authorized Person Name" />
          </Form.Item>

          <Form.Item
            name="authorizedPersonDesignation"
            rules={[{ required: true, message: "Designation is required" }]}
          >
            <FloatingInput label="Designation" />
          </Form.Item>

          <Form.Item
            name="authorizedPersonEmail"
            rules={[
              { required: true, message: "Authorized email is required" },
              { type: "email", message: "Invalid email format" },
            ]}
          >
            <FloatingInput label="Authorized Email" />
          </Form.Item>

          <Form.Item
            name="authorizedPersonPhone"
            rules={[
              { required: true, message: "Authorized phone is required" },
            ]}
          >
            <FloatingInput label="Authorized Phone" />
          </Form.Item>

          <Form.Item
            name="authorizedPersonIdNumber"
            rules={[{ required: true, message: "ID number is required" }]}
          >
            <FloatingInput label="CNIC / Passport / ID Number" />
          </Form.Item>

          {/* =========================
     BANK / SETTLEMENT DETAILS
  ========================= */}

          <Form.Item
            name="accountTitle"
            rules={[{ required: true, message: "Account title is required" }]}
          >
            <FloatingInput label="Account Title" />
          </Form.Item>

          <Form.Item
            name="ibanOrAccountNumber"
            rules={[
              { required: true, message: "IBAN / Account number is required" },
            ]}
          >
            <FloatingInput label="IBAN / Account Number" />
          </Form.Item>

          {/* =========================
     ATTACHMENTS (UNCHANGED)
  ========================= */}

          <Form.List name="attachments">
            {(fields, { add, remove }) => (
              <>
                {/* LABEL */}
                <div style={{ marginBottom: "8px", fontWeight: 600 }}>
                  Attachments
                </div>

                {/* ATTACHMENT ROWS */}
                {fields.map(({ key, name, ...restField }) => (
                  <Space
                    key={key}
                    align="start"
                    style={{
                      display: "flex",
                      marginBottom: "10px",
                    }}
                  >
                    {/* Upload */}
                    <Form.Item
                      {...restField}
                      name={[name, "file"]}
                      valuePropName="fileList"
                      getValueFromEvent={(e) => e?.fileList}
                      rules={[{ required: true, message: "Upload required" }]}
                    >
                      <Upload beforeUpload={() => false} maxCount={1}>
                        <Button icon={<UploadOutlined />}>Upload</Button>
                      </Upload>
                    </Form.Item>

                    {/* Description */}
                    <Form.Item
                      {...restField}
                      name={[name, "description"]}
                      rules={[
                        { required: true, message: "Description required" },
                      ]}
                    >
                      <Input
                        placeholder="Document description"
                        style={{ width: 260 }}
                      />
                    </Form.Item>

                    {/* Remove */}
                    <MinusCircleOutlined
                      onClick={() => remove(name)}
                      style={{ marginTop: 8, color: "#ff4d4f" }}
                    />
                  </Space>
                ))}

                {/* ADD BUTTON — CENTERED & ALWAYS AT BOTTOM */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "12px",
                  }}
                >
                  <Button
                    type="dashed"
                    icon={<PlusOutlined />}
                    onClick={() => add()}
                    style={{
                      borderRadius: "10px",
                      paddingInline: "20px",
                    }}
                  >
                    Add Attachment
                  </Button>
                </div>
              </>
            )}
          </Form.List>

          {/* =========================
     SUBMIT
  ========================= */}

          <Form.Item style={{ textAlign: "center", marginTop: 24 }}>
            <Button
              htmlType="submit"
              style={{
                background: gradientColor,
                color: "#fff",
                border: "none",
                minWidth: 160,
              }}
            >
              Submit
            </Button>
          </Form.Item>
        </Form>
      </FormModal>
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
      <h5>Supplier Onboarding</h5>

      <DataTable columns={rulesColumns} data={data}>
        <Button
          style={{
            background: gradientColor,
            color: "white",
            fontSize: "medium",
            fontWeight: "600",
            height: "40px",
          }}
          onClick={showModal}
        >
          Register Supplier
        </Button>
      </DataTable>
    </div>
  );
};

export default SupplierOnboarding;
