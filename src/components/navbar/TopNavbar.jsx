"use client";

import { memo, useContext, useState } from "react";
import { ToggleSidebarContext } from "../../globals/context/toggleSidebar";
import { useMediaQuery } from "@mui/material";
import Clock from "../clock/Clock";
import menuIconImg from "../../assets/Circled Menu-dark.png";
const menuIcon = menuIconImg.src;
import bankLogoImg from "../../assets/HMB_Logo.png";
const bankLogo = bankLogoImg.src;
import "./navbar.css";
import { getAuthUser } from "../../utils/auth";
import { FaUserCircle } from "react-icons/fa";

const TopNavbar = () => {
  const { collapseSidebar, setCollapeSidebar } =
    useContext(ToggleSidebarContext);
  const [openDropdown, setOpenDropdown] = useState(false);

  const isMobile = useMediaQuery("(max-width:768px)");

  const date = new Date();
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const month = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const actualDate = `${weekday[date.getDay()]}, ${date.getDate()} ${
    month[date.getMonth()]
  } ${date.getFullYear()}`;

  const authUser = getAuthUser();

  const userName = authUser?.username?.toUpperCase() || "—";

  const role = authUser?.role?.toUpperCase() || "—";

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <header
      className={`top-navbar ${collapseSidebar ? "collapsed" : "expanded"}`}
    >
      {/* LEFT */}
      <div className="topnav-left">
        {!isMobile && (
          <img
            src={menuIcon}
            alt="toggle"
            className="toggle-btn"
            onClick={() => setCollapeSidebar((prev) => !prev)}
          />
        )}

        <div className="user-info">
          <span className="user-name">{userName}</span>
          <span className="user-role">{role}</span>
        </div>
      </div>

      {/* RIGHT */}
      {/* RIGHT SIDE */}
      <div className="topnav-right">
        <div className="time-date">
          <Clock />
          <span className="date-text">{actualDate}</span>
        </div>

        <div className="nav-divider" />

        {/* <img src={bankLogo} alt="bank" className="bank-logo" /> */}

        {/* Profile Dropdown */}
        <div
          className="profile-dropdown"
          onClick={() => setOpenDropdown((prev) => !prev)}
        >
          <FaUserCircle size={32} color="#0a3d2e" />

          {openDropdown && (
            <div
              style={{
                position: "absolute",
                top: "33px",
                right: "0",
                background: "lightgray",
                padding: "1rem",
                borderRadius: "15px",
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.15)",
              }}
            >
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default memo(TopNavbar);
