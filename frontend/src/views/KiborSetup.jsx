"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Form,
  InputNumber,
  DatePicker,
  Input,
  Button,
  Tag,
  message,
  Row,
  Col,
} from "antd";
import dayjs from "dayjs";
import { gradientColor } from "../globals/variables/colors";
import DataTable from "../components/table/DataTable";

const KiborSetup = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  /* =========================
     MOCK API DATA
  ========================= */
  const lastActiveRate = {
    kiborRate: 10.76,
    bankMargin: 3,
    totalRate: 13.76,
    effectiveFrom: "2026-01-01",
    updatedBy: "Treasury Official (M.Saim)",
    updatedOn: "2026-01-01",
  };

  const kiborHistory = [
    {
      id: 1,
      kiborRate: 22.5,
      bankMargin: 3,
      totalRate: 25.5,
      effectiveFrom: "2026-01-01",
      updatedBy: "Treasury Official (M.Saim)",
    },
    {
      id: 2,
      kiborRate: 21.75,
      bankMargin: 2.8,
      totalRate: 24.55,
      effectiveFrom: "2025-12-01",
      updatedBy: "Treasury Official (M.Saim)",
    },
  ];

  /* =========================
     INITIAL LOAD
  ========================= */
  useEffect(() => {
    form.setFieldsValue({
      kiborRate: lastActiveRate.kiborRate,
      bankMargin: lastActiveRate.bankMargin,
      totalRate: lastActiveRate.totalRate,
      effectiveFrom: dayjs(lastActiveRate.effectiveFrom),
    });

    setHistory(kiborHistory);
  }, []);

  /* =========================
     AUTO CALCULATE TOTAL
  ========================= */
  const handleRateChange = () => {
    const kibor = form.getFieldValue("kiborRate") || 0;
    const margin = form.getFieldValue("bankMargin") || 0;

    form.setFieldsValue({
      totalRate: +(kibor + margin).toFixed(2),
    });
  };

  /* =========================
     SUBMIT
  ========================= */
  const onFinish = async (values) => {
    setLoading(true);

    console.log("KIBOR UPDATE PAYLOAD:", values);

    setTimeout(() => {
      message.success("KIBOR rate updated successfully");
      setLoading(false);
    }, 1000);
  };

  /* =========================
     TABLE COLUMNS
  ========================= */
  // const columns = [
  //   {
  //     title: "KIBOR %",
  //     dataIndex: "kiborRate",
  //   },
  //   {
  //     title: "Bank Margin %",
  //     dataIndex: "bankMargin",
  //   },
  //   {
  //     title: "Total Rate %",
  //     dataIndex: "totalRate",
  //   },
  //   {
  //     title: "Effective From",
  //     dataIndex: "effectiveFrom",
  //   },
  //   {
  //     title: "Status",
  //     dataIndex: "status",
  //     render: (status) =>
  //       status === "Active" ? (
  //         <Tag color="green">ACTIVE</Tag>
  //       ) : (
  //         <Tag color="red">INACTIVE</Tag>
  //       ),
  //   },
  //   {
  //     title: "Updated By",
  //     dataIndex: "updatedBy",
  //   },
  // ];

  const fallbackHeaders = {
    "Invoice Number": "",
    "Request Date": "",
    "Receiver": "",
    "Amount": "",
    "Status": "",
  };
  const columns = useMemo(() => {

    // FALLBACK HEADERS
    if (!kiborHistory || kiborHistory.length === 0) {
      return [
        ...Object.keys(fallbackHeaders).map((key) => ({
          accessorKey: key,
          header: key,
          minSize: Math.max(key.length * 10, 120),
        }))
      ];
    }

    const excludedKeys = ['id', "offerStatus"];

    const dynamicColumns = Object.keys(kiborHistory[0])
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

    return [...dynamicColumns];
  }, [kiborHistory, fallbackHeaders]);

  return (
    <div>
      <h4>KIBOR SETUP</h4>
      <div style={{ display: "flex", justifyContent: "center", marginTop: "1rem" }}>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          style={{ maxWidth: "100%", minWidth: "80%" }}
        >
          {/* Row 1 */}
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="KIBOR Rate (%)"
                name="kiborRate"
                rules={[{ required: true, message: "Enter KIBOR rate" }]}
              >
                <InputNumber
                  min={0}
                  step={0.01}
                  style={{ width: "100%" }}
                  onChange={handleRateChange}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label="Bank Margin (%)"
                name="bankMargin"
                rules={[{ required: true, message: "Enter bank margin" }]}
              >
                <InputNumber
                  min={0}
                  step={0.01}
                  style={{ width: "100%" }}
                  onChange={handleRateChange}
                />
              </Form.Item>
            </Col>
          </Row>

          {/* Row 2 */}
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Total Rate (%)" name="totalRate">
                <InputNumber disabled style={{ width: "100%" }} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label="Effective From"
                name="effectiveFrom"
                rules={[{ required: true, message: "Select effective date" }]}
              >
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </Col>
          </Row>

          {/* Remarks – full row */}
          <Form.Item
            label="Remarks"
            name="remarks"
            rules={[
              { required: true, message: "Remarks are mandatory" },
              { min: 5, message: "Minimum 5 characters required" },
            ]}
          >
            <Input.TextArea
              placeholder="Reason for updating KIBOR rate"
              rows={3}
            />
          </Form.Item>

          <Form.Item style={{ display: "flex", justifyContent: "center" }}>
            <Button
              htmlType="submit"
              loading={loading}
              style={{ width: 200, padding: "1rem", background: gradientColor, color: "white" }}
            >
              Update KIBOR Rate
            </Button>
          </Form.Item>
        </Form>
      </div>


      {/* =========================
          HISTORY TABLE
      ========================= */}
      <h4 style={{ marginTop: "2rem" }}>KIBOR Rate History</h4>

      {/* <Table
        columns={columns}
        dataSource={history}
        pagination={false}
        bordered
      /> */}
      <DataTable columns={columns} data={kiborHistory}>
        {/* <Button style={{ background: gradientColor, color: "white", fontSize: "medium", fontWeight: "600", height: "40px" }} onClick={showModal}>Request Discounting</Button> */}
      </DataTable>
    </div>
  );
};

export default KiborSetup;
