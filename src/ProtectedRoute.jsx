"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAuthUser } from "./utils/auth";

// Auth lives in localStorage, which only exists in the browser, so the check
// runs after mount. Nothing is rendered until the user is confirmed allowed.
const ProtectedRoute = ({ children, allowedRoles }) => {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const user = getAuthUser();

    if (!user) {
      router.replace("/login");
      return;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
      router.replace("/");
      return;
    }

    setAllowed(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allowedRoles?.join(",")]);

  if (!allowed) return null;

  return children;
};

export default ProtectedRoute;
