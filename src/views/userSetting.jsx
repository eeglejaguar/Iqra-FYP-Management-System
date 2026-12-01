"use client";

import { Button, Form, Input, InputNumber, message, Select } from "antd";
import FormModal from "../components/modal/formModal/FormModal";
import { useEffect, useState, useMemo } from "react";
import baseURL from "../globals/config/url.var";
import DataTable from "../components/table/DataTable";
import { getSecureItem } from "../secureStorage";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";

const UserSettings = () => {
  const [selectedRoleFilter, setSelectedRoleFilter] = useState(null);
  const [form] = Form.useForm();
  const variant = Form.useWatch("variant", form);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [roles, setRoles] = useState([]);
  const [data, setData] = useState([]);
  const auth = JSON.parse(localStorage.getItem("auth"));
  const user = auth?.user;
  const [loading, setLoading] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };
  const showEditModal = () => {
    setIsEditModalOpen(true);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  const handleEditModalCancel = () => {
    setIsEditModalOpen(false);
  };

  const fallbackHeaders = {
    Email: "",
    Name: "",
    "Login Attempt": "",
  };

  const columns = useMemo(() => {
    // ACTION COLUMN (shared)
    const actionsColumn = {
      id: "actions",
      header: "Actions",
      Cell: ({ row }) => (
        <IconButton
          size="small"
          onClick={() => {
            // alert(`Edit clicked for ID: ${row.original?.id}`);
            setIsEditModalOpen(true);
          }}
        >
          <EditIcon fontSize="small" />
        </IconButton>
      ),
    };

    // FALLBACK HEADERS (no data)
    if (!data || data.length === 0) {
      return [
        ...Object.keys(fallbackHeaders).map((key) => ({
          accessorKey: key,
          header: key,
        })),
        actionsColumn,
      ];
    }

    // NORMAL DATA HEADERS
    const excludedKeys = ["id", "companyId"];

    const dynamicColumns = Object.keys(data[0])
      .filter((key) => !excludedKeys.includes(key))
      .map((key) => ({
        accessorKey: key,
        header: key
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (str) => str.toUpperCase()),
      }));

    console.log("action --", actionsColumn);

    return [actionsColumn, ...dynamicColumns];
  }, [data, fallbackHeaders]);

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
    try {
      setLoading(true);

      const res = await fetch(`http://10.0.115.75:3003/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth?.token}`,
        },
        body: JSON.stringify({
          email: values.email,
          name: values.name,
          username: values.username,
          status: "true",
          role_id: Number(values.role_id),
          company_id: 1, // 👈 Always 1
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        message.error(data.message || "Something went wrong");
        return;
      }

      message.success(data.message || "User Created Successfully");
      handleCancel();
      form.resetFields();
      fetchUsers();
    } catch (error) {
      console.error(error);
      message.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  const onFinishEdit = async (values) => {
    console.log(
      "All data: ",
      values,
      ", companyId: ",
      user?.companyId,
      ", token:",
      auth?.token,
    );
  };
  const fetchRoles = async () => {
    try {
      const response = await fetch(`http://10.0.115.75:3003/role/1`);
      const result = await response.json();

      if (result.code === 1) {
        // Only Active roles
        const activeRoles = result.object.filter(
          (role) => role.status === "Active",
        );

        setRoles(activeRoles);
      }
    } catch (error) {
      console.error("Error fetching roles", error);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await fetch(`http://10.0.115.75:3003/auth/users/1/1`);

      const getUsers = await response.json();

      if (getUsers.code === 200) {
        setData(getUsers.object);
      } else {
        message.error(getUsers.message || "Failed to fetch users");
      }
    } catch (error) {
      console.error(error);
      message.error("Error fetching users");
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchRoles();
  }, []);

  return (
    <>
      <FormModal
        isModalOpen={isModalOpen}
        handleCancel={handleCancel}
        showModal={showModal}
        modalName="CREATE USER"
      >
        <Form
          form={form}
          layout="vertical"
          style={{
            width: "100%",
            padding: "4px 8px 0px 8px",
          }}
          onFinish={onFinish}
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please enter name!" }]}
          >
            <Input
              style={{
                height: "32px",
                padding: "4px 8px",
              }}
            />
          </Form.Item>
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: "Please enter username!" }]}
          >
            <Input
              style={{
                height: "32px",
                padding: "4px 8px",
              }}
            />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter email!" },
              { type: "email", message: "Please enter a valid email address!" },
            ]}
          >
            <Input
              style={{
                height: "32px",
                padding: "4px 8px",
              }}
            />
          </Form.Item>
          <Form.Item
            label="Role"
            name="role_id"
            rules={[{ required: true, message: "Please select a role!" }]}
          >
            <Select placeholder="Select Role">
              {roles.map((role) => (
                <Select.Option key={role.role_id} value={role.role_id}>
                  {role.roleName}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item label={null}>
            <Button
              style={{ background: "#BF2A30", color: "white", border: "none" }}
              disabled={loading ? true : false}
              htmlType="submit"
            >
              {loading ? "Loading..." : "Create"}
            </Button>
          </Form.Item>
        </Form>
      </FormModal>
      <FormModal
        isModalOpen={isEditModalOpen}
        handleCancel={handleEditModalCancel}
        showModal={showEditModal}
        modalName="EDIT USER"
      >
        <Form
          {...formItemLayout}
          form={form}
          variant={"outlined"}
          style={{ maxWidth: 600 }}
          initialValues={{ variant: "filled" }}
          onFinish={onFinishEdit}
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please enter name!" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item label={null}>
            <Button
              style={{ background: "#BF2A30", color: "white", border: "none" }}
              disabled={loading ? true : false}
              htmlType="submit"
            >
              {loading ? "Loading..." : "Update"}
            </Button>
          </Form.Item>
        </Form>
      </FormModal>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "1rem 0rem 0rem 1rem",
        }}
      >
        <h2>User Settings</h2>
      </div>

      <div>
        <DataTable
          columns={columns}
          data={
            selectedRoleFilter
              ? data.filter((user) => user.roleid === selectedRoleFilter)
              : data
          }
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0rem 1rem",
              marginBottom: "10px",
            }}
          >
            <div style={{ display: "flex", gap: "10px" }}>
              <Select
                placeholder="Filter by Role"
                allowClear
                style={{ width: 200 }}
                onChange={(value) => setSelectedRoleFilter(value)}
                options={roles.map((role) => ({
                  label: role.roleName,
                  value: role.role_id,
                }))}
              />
            </div>

            <Button
              style={{
                background: "#0f5721",
                color: "white",
                fontWeight: "600",
              }}
              onClick={showModal}
            >
              Create User
            </Button>
          </div>
        </DataTable>
      </div>
    </>
  );
};

export default UserSettings;
