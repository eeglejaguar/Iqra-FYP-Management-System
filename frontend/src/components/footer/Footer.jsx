"use client";

import { memo, useContext } from "react"
import { ToggleSidebarContext } from "../../globals/context/toggleSidebar"
import { useMediaQuery } from "@mui/material";

const Footer = () => {
    const collapseBar = useContext(ToggleSidebarContext);
    const isMobile = useMediaQuery('(max-width:768px)');

    return (
        <footer className="footer" style={{ bottom: "0px", marginLeft: isMobile ? "0rem" : "-25px", marginRight: isMobile ? "0rem" : "-25px", boxSizing: "border-box", width: "100vw", marginTop: "1vh" }}>
            <div className="d-sm-flex justify-content-center justify-content-sm-between p-1 align-items-center"
                style={{
                    marginLeft: isMobile ? "0rem" : collapseBar ? "7rem" : "16.5rem",
                    height: '8vh',
                    textAlign:"center"
                }}
            >
                <span style={{ margin: collapseBar.collapseSidebar ? "0rem 0rem 0rem 0rem" : "0rem 0rem 0rem 12rem", transition: "all 0.3s ease" }} className="text-muted text-center text-sm-left">Copyright © 2026. All rights reserved.</span>
                <span className="float-none float-sm-right d-block mt-1 mt-sm-0 text-center pe-md-3">Powered by Digital Team</span>
            </div>
        </footer>
    )
}

export default memo(Footer)