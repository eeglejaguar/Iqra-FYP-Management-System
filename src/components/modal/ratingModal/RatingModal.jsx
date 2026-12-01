"use client";

import { Modal, Form, Rate, Input, Divider, Space, Button } from "antd";
import { gradientColor } from "../../../globals/variables/colors";

const { TextArea } = Input;

const RatingModal = ({
  open,
  onCancel,
  onSubmit,
  invoiceData,
  loading = false,
}) => {
  const [form] = Form.useForm();

  return (
    <Modal
      title="Rating"
      open={open}
      onCancel={() => {
        form.resetFields();
        onCancel();
      }}
      footer={null}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={(values) => {
            // console.log("test",values);
            
          onSubmit({
            invoiceNumber: invoiceData?.invoiceNumber,
            ...values,
          });
          form.resetFields();
        }}
      >
        {/* Receiver Rating */}
        <Divider orientation="left">Rate Receiver</Divider>

        <Form.Item
          label="Receiver Rating"
          name="receiverRating"
          rules={[{ required: true, message: "Please rate the receiver" }]}
        >
          <Rate />
        </Form.Item>

        <Form.Item
          label="Receiver Remarks"
          name="receiverRemarks"
        //   rules={[{ required: true, message: "Please enter remarks" }]}
        >
          <TextArea rows={2} maxLength={200} showCount />
        </Form.Item>

        {/* Sender Rating */}
        <Divider orientation="left">Rate Sender</Divider>

        <Form.Item
          label="Sender Rating"
          name="senderRating"
          rules={[{ required: true, message: "Please rate the sender" }]}
        >
          <Rate />
        </Form.Item>

        <Form.Item
          label="Sender Remarks"
          name="senderRemarks"
        //   rules={[{ required: true, message: "Please enter remarks" }]}
        >
          <TextArea rows={2} maxLength={200} showCount />
        </Form.Item>

        <Space style={{ width: "100%", justifyContent: "flex-end" }}>
          <Button onClick={onCancel}>Cancel</Button>
          <Button
            style={{background:gradientColor, color:"white"}}
            htmlType="submit"
            loading={loading}
          >
            Submit Rating
          </Button>
        </Space>
      </Form>
    </Modal>
  );
};

export default RatingModal;
