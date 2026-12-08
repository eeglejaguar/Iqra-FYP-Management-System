"use client";

import { Button, DatePicker, Divider, Form, Input, InputNumber, Modal, Select, Space, Upload } from "antd"
import DataTable from "../components/table/DataTable"
import { Steps, Checkbox, message } from "antd";
import { useState, useMemo } from "react";
import { gradientColor } from "../globals/variables/colors";
import FormModal from "../components/modal/formModal/FormModal";
import { MinusCircleOutlined, PlusOutlined, UploadOutlined } from "@ant-design/icons";
import "./senderInvoiceDiscounting.css"
import TextArea from "antd/es/input/TextArea";
import { FloatingDatePicker, FloatingInput, FloatingSelect, FloatingTextArea, FloatingNumber } from "../components/inputs/FloatingInputs";

const SenderInvoiceDiscounting = () => {
    const [data, setData] = useState([
        { invoiceNumber: "INV-1200", requestDate: "2026-01-25", dueDate: "2026-03-25", receiver: "ABC Trading LLC", amount: 120000, status: "Confirmed", offerStatus: "generated" },
        { invoiceNumber: "INV-1250", requestDate: "2026-01-25", dueDate: "2026-03-25", receiver: "XYZ Services Pvt Ltd", amount: 140000, status: "Pending", offerStatus: "pending" },
        { invoiceNumber: "INV-1300", requestDate: "2026-01-23", dueDate: "2026-03-25", receiver: "XYZ Services Pvt Ltd", amount: 100000, status: "Rejected", offerStatus: "pending" },
    ]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isReceiverModalOpen, setIsReceiverModalOpen] = useState(false);
    const [newReceiver, setNewReceiver] = useState("");

    const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [selectedOffer, setSelectedOffer] = useState(null);
    const [rejectRemarks, setRejectRemarks] = useState("");

    const [currentStep, setCurrentStep] = useState(0);
    const [coverLetter, setCoverLetter] = useState("");
    const [termsAccepted, setTermsAccepted] = useState(false);


    const [form] = Form.useForm();

    const receivers = [
        { id: 1, name: "ABC Trading LLC" },
        { id: 2, name: "XYZ Services Pvt Ltd" },
    ];

    const fallbackHeaders = {
        "Invoice Number": "",
        "Request Date": "",
        "Receiver": "",
        "Amount": "",
        "Status": "",
    };
    const rulesColumns = useMemo(() => {
        // VIEW PRODUCT COLUMN
        const viewProductColumn = {
            id: 'offer',
            header: 'Actions',
            minSize: 120,
            enableSorting: false,
            enableColumnFilter: false,
            Cell: ({ row }) => (
                row.original.offerStatus === "generated" && <Button
                    size="small"
                    onClick={() => {
                        console.log(row.original);
                        setSelectedOffer(row.original);
                        setIsOfferModalOpen(true);
                        // showDetailsModal(row.original.product)
                    }}
                    style={{ letterSpacing: "0.5px", height: "2.5rem", background: gradientColor, color: "white", borderRadius: "10px", padding: "1rem" }}
                >
                    View Offer
                </Button>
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

        const excludedKeys = ['id', "offerStatus"];

        const dynamicColumns = Object.keys(data[0])
            .filter((key) => !excludedKeys.includes(key))
            .map((key) => {
                const headerText = key
                    .replace(/([A-Z])/g, ' $1')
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

                        if (key === 'amount') {
                            return `Rs. ${value}`;
                        }

                        return value;
                    },
                };
            });

        return [...dynamicColumns, viewProductColumn];
    }, [data, fallbackHeaders]);

    const showModal = async () => {
        setIsModalOpen(true);
        setCurrentStep(0);

        setCoverLetter(`Date: ${new Date().toISOString().split("T")[0]}

To,
The Manager,
Habib Metro Bank

Subject: Request for Invoice Discounting Facility

Dear Sir/Madam,

We hereby request your good office to process our request for Invoice Discounting / Receivable Financing against the attached invoice(s) issued to our valued customer(s). We confirm that the invoice(s) submitted are genuine, valid, and raised against actual delivery of goods/services.

We request the bank to provide discounting as per applicable terms and conditions. We further confirm that the proceeds received shall be utilized for business purposes only and in accordance with regulatory requirements, including State Bank of Pakistan (SBP) guidelines.

We undertake to provide any additional documentation or clarification required by the bank. Kindly process our request at your earliest convenience.

Yours faithfully,

__________________________
Authorized Signatory
Company Name: [Your Company Name]
NTN: [Your NTN]
Contact: [Phone / Email]`);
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

    const onFinish = async (values) => {
        console.log(values);

        // const getProduct = JSON.parse(values.product);
        // console.log('All data: ', values, ", user id: ", JSON.parse(getSecureItem("user")).object.id, ", token:", JSON.parse(getSecureItem("user")).object.token, " product", getProduct.name);
    };

    const thStyle = {
        border: "1px solid #ddd",
        padding: "10px",
        textAlign: "center",
        fontWeight: "600",
    };

    const tdStyle = {
        border: "1px solid #ddd",
        padding: "8px",
        textAlign: "center",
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
                            <div><b>Discount valid till (days):</b> 15</div>
                            <div><b>Payment given in (days):</b> 10</div>
                            <div><b>Payment % to be given:</b> 90%</div>
                            <div><b>Additional % offer:</b> 2%</div>
                            <div><b>Total payment amount:</b> Rs. {selectedOffer.amount * 0.92}</div>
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
                    console.log("Offer rejected:", selectedOffer, "Remarks:", rejectRemarks);
                    setRejectRemarks("");
                    setIsRejectModalOpen(false);
                }}
                okText="Submit"
            >
                <Form layout="vertical">
                    <Form.Item
                        label="Remarks"
                        required
                    >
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
                zIndex="10"
                isModalOpen={isModalOpen}
                handleCancel={() => {
                    setIsModalOpen(false);
                    setCurrentStep(0);
                    setTermsAccepted(false);
                    form.resetFields();
                }}
                modalName="Request Invoice Discounting"
            >
                <div className="custom-steps">
                    <Steps
                        current={currentStep}
                        style={{ marginBottom: "1.5rem" }}
                        items={[
                            { title: "Cover Letter" },
                            { title: "Invoice Details" },
                            { title: "Terms & Conditions" },
                        ]}
                    />
                </div>

                {/* ---------------- STEP 1: COVER LETTER ---------------- */}
                {currentStep === 0 && (
                    <div>
                        <h6 style={{ marginBottom: "0.5rem" }}>Cover Letter</h6>
                        <p style={{ fontSize: "13px", color: "gray" }}>
                            Please review and edit the request letter before submission.
                        </p>

                        <TextArea
                            value={coverLetter}
                            onChange={(e) => setCoverLetter(e.target.value)}
                            rows={14}
                            style={{ resize: "none" }}
                        />

                        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1rem" }}>
                            <Button
                                type="primary"
                                style={{ background: gradientColor }}
                                onClick={() => setCurrentStep(1)}
                            >
                                Next
                            </Button>
                        </div>
                    </div>
                )}

                {/* ---------------- STEP 2: INVOICE FORM ---------------- */}
                {currentStep === 1 && (
                    <Form
                        form={form}
                        layout="vertical"
                        style={{ maxWidth: 900, textAlign: "left" }}
                        onFinish={(values) => {
                            console.log("Form Values:", values);
                            setCurrentStep(2);
                        }}
                    >
                        <Divider orientation="left">Invoice Information</Divider>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
                            <Form.Item
                                name="invoiceNumber"
                                rules={[{ required: true, message: "Invoice Number is required!" }]}
                            >
                                <FloatingInput label="Invoice Number" />
                            </Form.Item>

                            <Form.Item
                                name="invoiceDate"
                                rules={[{ required: true, message: "Invoice Date is required!" }]}
                            >
                                <FloatingDatePicker label="Invoice Date" />
                            </Form.Item>

                            <Form.Item
                                name="currency"
                                initialValue="PKR"
                                rules={[{ required: true, message: "Currency is required!" }]}
                            >
                                <FloatingSelect label="Currency">
                                    <Select.Option value="PKR">PKR</Select.Option>
                                    <Select.Option value="USD">USD</Select.Option>
                                    <Select.Option value="EUR">EUR</Select.Option>
                                    <Select.Option value="GBP">GBP</Select.Option>
                                </FloatingSelect>
                            </Form.Item>

                            <Form.Item
                                name="invoiceAmount"
                                rules={[{ required: true, message: "Invoice Amount is required!" }]}
                            >
                                <FloatingNumber label="Invoice Amount" />
                            </Form.Item>

                            <Form.Item name="taxAmount">
                                <FloatingNumber label="Tax Amount (Optional)" />
                            </Form.Item>

                            <Form.Item
                                name="netAmount"
                                rules={[{ required: true, message: "Net Invoice Amount is required!" }]}
                            >
                                <FloatingNumber label="Net Invoice Amount" />
                            </Form.Item>
                        </div>

                        <Divider orientation="left">Buyer / Receiver Details</Divider>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
                            <Form.Item
                                name="receiverId"
                                rules={[{ required: true, message: "Please select a receiver!" }]}
                            >
                                <FloatingSelect
                                    label="Select Receiver"
                                    dropdownRender={(menu) => (
                                        <>
                                            {menu}
                                            <Divider style={{ margin: "8px 0" }} />
                                            <Button
                                                type="text"
                                                icon={<PlusOutlined />}
                                                style={{ width: "100%", textAlign: "left" }}
                                                onClick={() => setIsReceiverModalOpen(true)}
                                            >
                                                Add New Receiver
                                            </Button>
                                        </>
                                    )}
                                >
                                    {receivers.map((receiver) => (
                                        <Select.Option key={receiver.id} value={receiver.id}>
                                            {receiver.name}
                                        </Select.Option>
                                    ))}
                                </FloatingSelect>
                            </Form.Item>

                            <Form.Item
                                name="buyerNtn"
                                rules={[{ required: true, message: "Buyer NTN is required!" }]}
                            >
                                <FloatingInput label="Buyer NTN / Registration No" />
                            </Form.Item>

                            <Form.Item
                                name="buyerContactPerson"
                                rules={[{ required: true, message: "Contact person is required!" }]}
                            >
                                <FloatingInput label="Buyer Contact Person" />
                            </Form.Item>

                            <Form.Item
                                name="buyerContactNumber"
                                rules={[{ required: true, message: "Buyer contact number is required!" }]}
                            >
                                <FloatingInput label="Buyer Contact Number" />
                            </Form.Item>
                        </div>

                        <Divider orientation="left">Goods / Services</Divider>

                        <Form.List name="goodsServices">
                            {(fields, { add, remove }) => (
                                <>
                                    <div style={{ overflowX: "auto" }}>
                                        <table
                                            style={{
                                                width: "100%",
                                                borderCollapse: "collapse",
                                                border: "1px solid #ddd",
                                            }}
                                        >
                                            <thead style={{ background: "#f5f5f5" }}>
                                                <tr>
                                                    <th style={thStyle}>Description</th>
                                                    <th style={thStyle}>Qty</th>
                                                    <th style={thStyle}>Rate</th>
                                                    <th style={thStyle}>Amount</th>
                                                    <th style={thStyle}>Action</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {fields.map(({ key, name, ...restField }) => (
                                                    <tr key={key}>
                                                        <td style={tdStyle}>
                                                            <Form.Item
                                                                {...restField}
                                                                name={[name, "description"]}
                                                                rules={[{ required: true, message: "Description required" }]}
                                                                style={{ marginBottom: 0 }}
                                                            >
                                                                <Input placeholder="Goods / Service Description" />
                                                            </Form.Item>
                                                        </td>

                                                        <td style={tdStyle}>
                                                            <Form.Item
                                                                {...restField}
                                                                name={[name, "qty"]}
                                                                rules={[{ required: true, message: "Qty required" }]}
                                                                style={{ marginBottom: 0 }}
                                                            >
                                                                <InputNumber style={{ width: "100%" }} min={1} />
                                                            </Form.Item>
                                                        </td>

                                                        <td style={tdStyle}>
                                                            <Form.Item
                                                                {...restField}
                                                                name={[name, "rate"]}
                                                                rules={[{ required: true, message: "Rate required" }]}
                                                                style={{ marginBottom: 0 }}
                                                            >
                                                                <InputNumber style={{ width: "100%" }} min={0} />
                                                            </Form.Item>
                                                        </td>

                                                        <td style={tdStyle}>
                                                            <Form.Item
                                                                shouldUpdate
                                                                style={{ marginBottom: 0 }}
                                                            >
                                                                {() => {
                                                                    const goods = form.getFieldValue("goodsServices") || [];
                                                                    const row = goods[name] || {};
                                                                    const amount = (row.qty || 0) * (row.rate || 0);

                                                                    return (
                                                                        <InputNumber
                                                                            style={{ width: "100%" }}
                                                                            value={amount}
                                                                            readOnly
                                                                        />
                                                                    );
                                                                }}
                                                            </Form.Item>
                                                        </td>

                                                        <td style={tdStyle}>
                                                            <Button danger onClick={() => remove(name)}>
                                                                Remove
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>

                                    <Button
                                        type="dashed"
                                        style={{ width: "100%", marginTop: "10px" }}
                                        onClick={() => add()}
                                    >
                                        + Add Goods / Service
                                    </Button>
                                </>
                            )}
                        </Form.List>


                        <Divider orientation="left">Discounting Request</Divider>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
                            <Form.Item
                                name="financingPercentage"
                                rules={[{ required: true, message: "Financing percentage is required!" }]}
                            >
                                <FloatingNumber label="Financing %" min={1} max={100} />
                            </Form.Item>

                            <Form.Item
                                name="requestedAmount"
                                rules={[{ required: true, message: "Requested amount is required!" }]}
                            >
                                <FloatingNumber label="Requested Amount" />
                            </Form.Item>

                            <Form.Item
                                name="clearingDate"
                                rules={[{ required: true, message: "Please select clearing date!" }]}
                            >
                                <FloatingDatePicker label="Clearing Date" />
                            </Form.Item>

                            <Form.Item
                                name="paymentDate"
                                rules={[{ required: true, message: "Please select payment date!" }]}
                            >
                                <FloatingDatePicker label="Expected Payment Date" />
                            </Form.Item>
                        </div>

                        <Form.Item
                            name="paymentMode"
                            rules={[{ required: true, message: "Payment mode is required!" }]}
                        >
                            <FloatingSelect label="Payment Mode">
                                <Select.Option value="cheque">Cheque</Select.Option>
                                <Select.Option value="bank_transfer">Bank Transfer</Select.Option>
                                <Select.Option value="ibft">IBFT</Select.Option>
                                <Select.Option value="rtgs">RTGS</Select.Option>
                            </FloatingSelect>
                        </Form.Item>

                        <Divider orientation="left">Settlement Instructions</Divider>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
                            <Form.Item
                                name="beneficiaryTitle"
                                rules={[{ required: true, message: "Account title is required!" }]}
                            >
                                <FloatingInput label="Beneficiary Account Title" />
                            </Form.Item>

                            <Form.Item
                                name="beneficiaryAccount"
                                rules={[{ required: true, message: "IBAN / Acc # is required!" }]}
                            >
                                <FloatingInput label="Beneficiary IBAN / Acc #" />
                            </Form.Item>
                        </div>

                        <Form.Item
                            name="beneficiaryBank"
                            rules={[{ required: true, message: "Bank name is required!" }]}
                        >
                            <FloatingInput label="Bank Name" />
                        </Form.Item>

                        <Divider orientation="left">Remarks</Divider>

                        <Form.Item
                            name="remarks"
                            rules={[{ required: true, message: "Please enter remarks!" }]}
                        >
                            <FloatingTextArea label="Remarks" rows={2} maxLength={300} showCount />
                        </Form.Item>

                        <Divider orientation="left">Attachments</Divider>

                        <Form.List name="attachments">
                            {(fields, { add, remove }) => (
                                <>
                                    {fields.map(({ key, name, ...restField }) => (
                                        <div
                                            key={key}
                                            style={{
                                                display: "flex",
                                                gap: "10px",
                                                alignItems: "center",
                                                marginBottom: "10px",
                                            }}
                                        >
                                            <Form.Item
                                                {...restField}
                                                name={[name, "file"]}
                                                valuePropName="fileList"
                                                getValueFromEvent={(e) => e?.fileList}
                                                rules={[{ required: true, message: "Upload required" }]}
                                                style={{ flex: 1 }}
                                            >
                                                <Upload beforeUpload={() => false} maxCount={1}>
                                                    <Button icon={<UploadOutlined />}>Upload Document</Button>
                                                </Upload>
                                            </Form.Item>

                                            <Form.Item
                                                {...restField}
                                                name={[name, "description"]}
                                                rules={[{ required: true, message: "Description required" }]}
                                                style={{ flex: 2 }}
                                            >
                                                <FloatingInput label="Attachment Description" />
                                            </Form.Item>

                                            <MinusCircleOutlined
                                                onClick={() => remove(name)}
                                                style={{ color: "#ff4d4f" }}
                                            />
                                        </div>
                                    ))}

                                    <Button
                                        type="dashed"
                                        onClick={() => add()}
                                        icon={<PlusOutlined />}
                                        style={{ width: "100%" }}
                                    >
                                        Add Attachment
                                    </Button>
                                </>
                            )}
                        </Form.List>

                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1.5rem" }}>
                            <Button onClick={() => setCurrentStep(0)}>Back</Button>

                            <Button type="primary" style={{ background: gradientColor }} htmlType="submit">
                                Next
                            </Button>
                        </div>
                    </Form>
                )}



                {/* ---------------- STEP 3: TERMS & CONDITIONS ---------------- */}
                {currentStep === 2 && (
                    <div>
                        <h6>Terms & Conditions</h6>

                        <div
                            style={{
                                maxHeight: "250px",
                                overflowY: "auto",
                                background: "#f7f7f7",
                                padding: "12px",
                                borderRadius: "10px",
                                fontSize: "13px",
                                lineHeight: "1.7",
                            }}
                        >
                            <p><b>1. Authenticity of Invoice:</b> The applicant confirms that all invoices submitted are genuine, valid, and issued against actual delivery of goods/services.</p>

                            <p><b>2. Recourse:</b> The bank reserves the right to recover the financed amount from the applicant in case of non-payment, dispute, rejection, or default by the buyer.</p>

                            <p><b>3. Payment Instructions:</b> The applicant agrees that buyer payments shall be routed through designated bank accounts as per facility requirements.</p>

                            <p><b>4. Regulatory Compliance:</b> The applicant undertakes compliance with all applicable regulations, including SBP Prudential Regulations, AML/CFT requirements, and internal bank policies.</p>

                            <p><b>5. Verification Rights:</b> The bank may verify invoices and delivery evidence directly with the buyer or through third parties.</p>

                            <p><b>6. Charges & Deductions:</b> The applicant agrees to all charges including processing fees, markup, penalties, FED, and other applicable taxes.</p>

                            <p><b>7. Dispute Handling:</b> Any dispute raised by the buyer shall be the responsibility of the applicant, and the bank may reverse or adjust financing accordingly.</p>

                            <p><b>8. Early Settlement:</b> The bank may allow early settlement subject to applicable adjustments and bank approval.</p>

                            <p><b>9. Confidentiality:</b> The applicant authorizes the bank to share relevant invoice information with credit bureaus, regulators, and internal risk departments.</p>

                            <p><b>10. Governing Law:</b> This facility shall be governed under the laws of Pakistan and relevant banking regulations. Any dispute shall fall under the jurisdiction of competent courts.</p>
                        </div>

                        <Checkbox
                            checked={termsAccepted}
                            onChange={(e) => setTermsAccepted(e.target.checked)}
                            style={{ marginTop: "1rem" }}
                        >
                            I have read and agree to the Terms & Conditions.
                        </Checkbox>

                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem" }}>
                            <Button onClick={() => setCurrentStep(1)}>Back</Button>

                            <Button
                                type="primary"
                                style={{ background: gradientColor }}
                                disabled={!termsAccepted}
                                onClick={async () => {
                                    try {
                                        const formValues = await form.validateFields();

                                        const payload = {
                                            coverLetter,
                                            ...formValues,
                                            termsAccepted,
                                        };

                                        console.log("FINAL PAYLOAD:", payload);

                                        message.success("Invoice discounting request submitted successfully!");

                                        setIsModalOpen(false);
                                        setCurrentStep(0);
                                        setTermsAccepted(false);
                                        form.resetFields();
                                    } catch (err) {
                                        message.error("Please complete all required fields before submission.");
                                    }
                                }}
                            >
                                Submit Request
                            </Button>
                        </div>
                    </div>
                )}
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
            <h4>INVOICE DISCOUNTING</h4>

            <DataTable columns={rulesColumns} data={data}>
                <Button style={{ background: gradientColor, color: "white", fontSize: "medium", fontWeight: "600", height: "40px" }} onClick={showModal}>Request Discounting</Button>
            </DataTable>
        </div>
    )
}

export default SenderInvoiceDiscounting