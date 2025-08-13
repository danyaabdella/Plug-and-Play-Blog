"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect immediately when the page loads
    router.push("/admin/login");
  }, [router]);

  return null; // No UI since we're redirecting
}
