"use client";

import { usePathname } from "next/navigation";
import { message } from "antd";
import { useEffect, useRef } from "react";

export function useShowReloadMessage() {
  const pathname = usePathname();
  const shownRef = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const msg = params.get("msg");

    if (msg && !shownRef.current) {
      shownRef.current = true; // prevent double in StrictMode
      message.info(msg);
      window.history.replaceState({}, document.title, window.location.pathname); // remove param from URL after showing
    }
  }, [pathname]);
}
