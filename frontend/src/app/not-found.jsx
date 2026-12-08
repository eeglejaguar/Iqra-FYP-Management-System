"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Unknown URLs go to the login page, same as the original app's "*" route.
export default function NotFound() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/login");
  }, [router]);
  return null;
}
