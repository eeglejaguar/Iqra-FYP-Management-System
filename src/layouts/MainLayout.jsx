"use client";

import SideNavbar from "../components/navbar/SideNavbar";
import TopNavbar from "../components/navbar/TopNavbar";
import { useContext } from "react";
import { ToggleSidebarContext } from "../globals/context/toggleSidebar";
import Inbox from "../components/inbox/Inbox";
import { getAuthUser } from "../utils/auth";

// In Next.js, the current route's page is passed in as `children`
// (replaces react-router's <Outlet />).
const MainLayout = ({ children }) => {
  const { collapseSidebar } = useContext(ToggleSidebarContext);
  const user = getAuthUser();

  return (
    <>
      <SideNavbar />
      <TopNavbar />

      {/* MAIN CONTENT WRAPPER */}
      <div
        style={{
          position: "fixed",
          top: "90px", // navbar height
          left: collapseSidebar ? "110px" : "290px",
          width: collapseSidebar
            ? "calc(100vw - 110px)"
            : "calc(100vw - 290px)",
          height: "calc(100vh - 90px)",
          overflow: "hidden", // 🚫 layout does NOT scroll
          transition: "left 0.3s ease, width 0.3s ease",
        }}
      >
        {/* ✅ THIS is the ONLY scrollable area */}
        <div
          className="page-scroll"
          style={{
            height: "100%",
            width: "100%",
            overflowY: "auto",
            overflowX: "hidden",
            padding: "1.5rem",
          }}
        >
          {children}
        </div>
      </div>
      {(user?.role === "Buyer" || user?.role === "Supplier & Buyer") && <Inbox />}
    </>
  );
};

export default MainLayout;
