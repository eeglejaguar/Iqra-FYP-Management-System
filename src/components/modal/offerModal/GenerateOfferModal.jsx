"use client";

import { Button, Divider, Form, InputNumber, Modal, Space } from "antd";
import { gradientColor } from "../../../globals/variables/colors";

const GenerateOfferModal = ({isOfferModalOpen, setIsOfferModalOpen, selectedOffer }) => {
    const [offerForm] = Form.useForm();

    return (
        <Modal
            title="Generate Offer"
            open={isOfferModalOpen}
            onCancel={() => setIsOfferModalOpen(false)}
            footer={null}
        >
            {selectedOffer && (
                <Form
                    form={offerForm}
                    layout="vertical"
                    initialValues={{
                        discountValidDays: 15,
                        paymentInDays: 10,
                        paymentPercentage: 90,
                        additionalOfferPercentage: 2,
                    }}
                    onValuesChange={() => {
                        const values = offerForm.getFieldsValue();
                        const baseAmount = selectedOffer.amount;

                        const totalPercent =
                            (values.paymentPercentage || 0) +
                            (values.additionalOfferPercentage || 0);

                        const totalAmount = (baseAmount * totalPercent) / 100;

                        offerForm.setFieldsValue({
                            totalPaymentAmount: totalAmount,
                        });
                    }}
                >
                    <Form.Item
                        label="Discount Valid Till (Days)"
                        name="discountValidDays"
                        rules={[{ required: true }]}
                    >
                        <InputNumber min={1} style={{ width: "100%" }} />
                    </Form.Item>

                    <Form.Item
                        label="Payment Given In (Days)"
                        name="paymentInDays"
                        rules={[{ required: true }]}
                    >
                        <InputNumber min={1} style={{ width: "100%" }} />
                    </Form.Item>

                    <Form.Item
                        label="Payment % To Be Given"
                        name="paymentPercentage"
                        rules={[{ required: true }]}
                    >
                        <InputNumber min={1} max={100} style={{ width: "100%" }} />
                    </Form.Item>

                    <Form.Item
                        label="Additional % Offer"
                        name="additionalOfferPercentage"
                        rules={[{ required: true }]}
                    >
                        <InputNumber min={0} max={100} style={{ width: "100%" }} />
                    </Form.Item>

                    <Form.Item label="Total Payment Amount" name="totalPaymentAmount">
                        <InputNumber
                            style={{ width: "100%" }}
                            disabled
                            formatter={(value) => `Rs. ${value}`}
                        />
                    </Form.Item>

                    <Divider />

                    <Space style={{ width: "100%", justifyContent: "flex-end" }}>
                        {/* <Button
                            danger
                            onClick={() => {
                                setIsOfferModalOpen(false);
                                setIsRejectModalOpen(true);
                            }}
                        >
                            Reject Offer
                        </Button> */}

                        <Button
                            type="primary"
                            style={{ background: gradientColor }}
                            onClick={() => {
                                offerForm
                                    .validateFields()
                                    .then((values) => {
                                        Modal.confirm({
                                            title: "Confirm Offer",
                                            content: "Are you sure you want to submit this offer?",
                                            onOk: () => {
                                                console.log("Generated Offer:", {
                                                    invoice: selectedOffer.invoiceNumber,
                                                    ...values,
                                                });
                                                setIsOfferModalOpen(false);
                                            },
                                        });
                                    });
                            }}
                        >
                            Submit Offer
                        </Button>
                    </Space>
                </Form>
            )}
        </Modal>
    )
}

export default GenerateOfferModal