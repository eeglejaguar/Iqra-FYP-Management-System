"use client";

import { Card, Descriptions, Avatar, Input, message } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useState } from "react";
import "./settings.css"; // Import the custom CSS

const Settings = () => {
  // Static user data
  const user = {
    name: "User Buyer", // Default name for Buyer
    email: "userbuyer@hmb.com", // Default email for Buyer
    username: "user_buyer", // Default username for Buyer
    role: "Buyer", // Default role
    balance: 1200, // Static balance
  };

  // Change user settings for Supplier role
  const userSupplier = {
    name: "User Supplier", // Name for Supplier
    email: "usersupplier@hmb.com", // Email for Supplier
    username: "usersupplier", // Username for Supplier
    role: "Supplier", // Role changed to Supplier
    balance: 1500, // Static balance for Supplier (or different if needed)
  };

  // Use state to manage the current user (conditional user)
  // const currentUser = user.role === "Buyer" ? user : userSupplier;

  // console.log("ponkaa",);

  const currentUser =
  JSON.parse(localStorage.getItem("auth")).role === "supplier"
    ? userSupplier
    : user;

  const [username, setUsername] = useState(currentUser.username);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
  };

  const handleSaveChanges = () => {
    if (newPassword !== confirmPassword) {
      setPasswordMessage("Passwords do not match!");
      return;
    }

    setPasswordMessage("Changes saved successfully!");
    // You can add logic to handle saving username/password here (e.g., localStorage)
  };

  return (
    <div className="settings-container">
      <h2>Account Settings</h2>

      <div className="settings-grid">
        {/* HEADER (Gradient Profile) */}
        <div className="settings-header">
          <Card className="profile-header">
            <div className="profile-header-content">
              <Avatar
                size={64}
                icon={<UserOutlined />}
                style={{ backgroundColor: "#186020", color: "#fff" }} // Green profile image
              />
              <div>
                <h3>{currentUser.name}</h3>
                <p>{currentUser.role}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* LEFT: PROFILE INFORMATION */}
        <div className="settings-profile">
          <Card title="Profile Information" className="settings-card">
            <Descriptions
              column={1}
              bordered
              size="middle"
              labelStyle={{ fontWeight: "600", width: "30%" }}
            >
              <Descriptions.Item label="Username">
                {currentUser.username}
              </Descriptions.Item>
              <Descriptions.Item label="Email">
                {currentUser.email}
              </Descriptions.Item>
            </Descriptions>

            {/* Edit Username and Password Section */}
            <div className="form-group">
              <label htmlFor="username">Change Username</label>
              <Input
                value={username}
                onChange={handleUsernameChange}
                placeholder="Enter new username"
              />
            </div>

            <div className="form-group">
              <label htmlFor="newPassword">New Password</label>
              <Input.Password
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm New Password</label>
              <Input.Password
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
              />
            </div>

            <button onClick={handleSaveChanges}>Save Changes</button>
            {passwordMessage && <p>{passwordMessage}</p>}
          </Card>
        </div>

        {/* RIGHT: RECENT TRANSACTIONS */}
        {/* Placeholder for recent transactions */}
        {/* <div className="settings-transactions">
          <Card title="Recent Transactions" className="settings-card">
            <RecentTransactions limit={4} />
          </Card>
        </div> */}
      </div>
    </div>
  );
};

export default Settings;
