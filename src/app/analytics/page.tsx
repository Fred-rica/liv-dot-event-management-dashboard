"use client";

import { useRouter } from "next/navigation";
import { ComingSoon } from "@/components/ComingSoon";

export default function AnalyticsPage() {
  const router = useRouter();
  return (
    <ComingSoon
      title="Analytics"
      description="Event performance metrics, viewer engagement data, and revenue breakdowns — all in one place."
      onBack={() => router.push("/")}
    />
  );
}
