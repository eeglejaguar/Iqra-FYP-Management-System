"use client";

import { useState } from "react";
import { ToggleSidebarContext } from "../globals/context/toggleSidebar";

export default function Providers({ children }) {
  const [collapseSidebar, setCollapeSidebar] = useState(false);

  return (
    <ToggleSidebarContext.Provider value={{ collapseSidebar, setCollapeSidebar }}>
      {children}
    </ToggleSidebarContext.Provider>
  );
}
