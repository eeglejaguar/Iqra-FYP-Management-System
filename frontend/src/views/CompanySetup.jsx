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
import FormModal from "../components/modal/FormModal";
import {
  MinusCircleOutlined,
  PlusOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import "./companySetup.css";
import TextArea from "antd/es/input/TextArea";

const CompanySetup = () => {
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
        modalName="Request Invoice Discounting"
      >
        <Form
          {...formItemLayout}
          form={form}
          labelWrap
          variant={"outlined"}
          style={{ width: "100%" }}
          initialValues={{ variant: "filled" }}
          onFinish={onFinish}
        >
          {/* =========================
        COMPANY REGISTRATION (KYB)
        ========================= */}

          <Form.Item
            label="NTN:"
            name="taxRegistrationNumber"
            rules={[
              {
                required: true,
                message: "Please enter tax registration number!",
              },
            ]}
          >
            <Input
              style={{ width: "100%" }}
              placeholder="NTN / GST / VAT etc."
            />
          </Form.Item>

          <Form.Item
            label="Company Legal Name"
            name="companyLegalName"
            rules={[
              { required: true, message: "Please enter company legal name!" },
            ]}
          >
            <Input style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            label="Company Type"
            name="companyType"
            rules={[{ required: true, message: "Please select company type!" }]}
          >
            <Select placeholder="Select company type" style={{ width: "100%" }}>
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
            </Select>
          </Form.Item>

          <Form.Item
            label="Registration Number"
            name="registrationNumber"
            rules={[
              { required: true, message: "Please enter registration number!" },
            ]}
          >
            <Input style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            label="Country of Registration"
            name="countryOfRegistration"
            rules={[{ required: true, message: "Please select country!" }]}
          >
            <Select placeholder="Select country" style={{ width: "100%" }}>
              <Select.Option value="Pakistan">Pakistan</Select.Option>
              <Select.Option value="UAE">UAE</Select.Option>
              <Select.Option value="UK">UK</Select.Option>
              <Select.Option value="Other">Other</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Date of Incorporation"
            name="incorporationDate"
            rules={[
              { required: true, message: "Please select incorporation date!" },
            ]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            label="Registered Address"
            name="registeredAddress"
            rules={[
              { required: true, message: "Please enter registered address!" },
            ]}
          >
            <TextArea
              showCount
              maxLength={200}
              placeholder="Registered address..."
              style={{ height: 70, resize: "none" }}
            />
          </Form.Item>

          <Form.Item
            label="Company Email"
            name="companyEmail"
            rules={[
              { required: true, message: "Please enter company email!" },
              { type: "email", message: "Please enter a valid email!" },
            ]}
          >
            <Input style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            label="Company Phone"
            name="companyPhone"
            rules={[{ required: true, message: "Please enter company phone!" }]}
          >
            <Input style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item label="Company Website" name="companyWebsite">
            <Input
              style={{ width: "100%" }}
              placeholder="https:// (optional)"
            />
          </Form.Item>

          {/* =========================
        AUTHORIZED REPRESENTATIVE
        ========================= */}

          <Form.Item
            label="Authorized Person Name"
            name="authorizedPersonName"
            rules={[
              {
                required: true,
                message: "Please enter authorized person name!",
              },
            ]}
          >
            <Input style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            label="Designation"
            name="authorizedPersonDesignation"
            rules={[{ required: true, message: "Please enter designation!" }]}
          >
            <Input
              style={{ width: "100%" }}
              placeholder="Director / Manager / Owner"
            />
          </Form.Item>

          <Form.Item
            label="Authorized Email"
            name="authorizedPersonEmail"
            rules={[
              { required: true, message: "Please enter authorized email!" },
              { type: "email", message: "Please enter a valid email!" },
            ]}
          >
            <Input style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            label="Authorized Phone"
            name="authorizedPersonPhone"
            rules={[
              { required: true, message: "Please enter authorized phone!" },
            ]}
          >
            <Input style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            label="Authorized ID No."
            name="authorizedPersonIdNumber"
            rules={[
              {
                required: true,
                message: "Please enter CNIC/Passport/ID number!",
              },
            ]}
          >
            <Input style={{ width: "100%" }} />
          </Form.Item>

          {/* =========================
        BANK / SETTLEMENT DETAILS
        ========================= */}

          <Form.Item
            label="Account Title"
            name="accountTitle"
            rules={[{ required: true, message: "Please enter account title!" }]}
          >
            <Input style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            label="IBAN / Account Number"
            name="ibanOrAccountNumber"
            rules={[
              { required: true, message: "Please enter IBAN/Account number!" },
            ]}
          >
            <Input style={{ width: "100%" }} />
          </Form.Item>

          {/* =========================
        ATTACHMENTS (KYB + INVOICE PROOF)
        ========================= */}

          <Form.List name="attachments">
            {(fields, { add, remove }) => (
              <>
                <label style={{ marginLeft: "30px" }}>Attachments:</label>

                {fields.length > 0 && (
                  <div
                    style={{
                      background: "#ebebeb",
                      padding: "10px",
                      borderRadius: "10px",
                    }}
                  >
                    {fields.map(({ key, name, ...restField }) => (
                      <Space
                        key={key}
                        align="start"
                        style={{
                          display: "flex",
                          width: "100%",
                          maxWidth: "100%",
                          overflow: "hidden",
                        }}
                      >
                        {/* File Upload */}
                        <Form.Item
                          {...restField}
                          name={[name, "file"]}
                          valuePropName="fileList"
                          getValueFromEvent={(e) => e?.fileList}
                          rules={[
                            { required: true, message: "Please upload a file" },
                          ]}
                          style={{ width: 200 }}
                        >
                          <Upload
                            className="attachment-upload"
                            beforeUpload={() => false}
                            maxCount={1}
                            style={{ width: "100%" }}
                          >
                            <Button
                              icon={<UploadOutlined />}
                              style={{ width: "180px" }}
                            >
                              Upload
                            </Button>
                          </Upload>
                        </Form.Item>

                        {/* Description */}
                        <Form.Item
                          {...restField}
                          name={[name, "description"]}
                          rules={[
                            {
                              required: true,
                              message: "Description is required",
                            },
                          ]}
                        >
                          <Input
                            placeholder="e.g. Certificate of Incorporation / Tax Cert / Invoice Copy"
                            style={{ width: 220 }}
                          />
                        </Form.Item>

                        {/* Remove Button */}
                        <MinusCircleOutlined
                          onClick={() => remove(name)}
                          style={{ marginTop: 8, color: "#ff4d4f" }}
                        />
                      </Space>
                    ))}
                  </div>
                )}

                {/* Add Attachment Button */}
                <Form.Item
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "0.5rem",
                  }}
                >
                  <Button
                    type="dashed"
                    onClick={() => add()}
                    block
                    style={{ width: "max-content" }}
                    icon={<PlusOutlined />}
                  >
                    Add Attachment
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>

          {/* =========================
        SUBMIT
        ========================= */}
          <Form.Item
            label={null}
            style={{ display: "flex", justifyContent: "center" }}
          >
            <Button
              style={{
                background: gradientColor,
                color: "white",
                border: "none",
                fontSize: "medium",
              }}
              disabled={loading ? true : false}
              htmlType="submit"
            >
              {loading ? "Loading..." : "Submit"}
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
      <h5>Company Setup</h5>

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
          Register Company
        </Button>
      </DataTable>
    </div>
  );
};

export default CompanySetup;
