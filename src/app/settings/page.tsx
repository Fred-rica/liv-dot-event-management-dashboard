"use client";

import { useRouter } from "next/navigation";
import { ComingSoon } from "@/components/ComingSoon";

export default function SettingsPage() {
  const router = useRouter();
  return (
    <ComingSoon
      title="Settings"
      description="Account preferences, notification controls, billing, and integrations."
      onBack={() => router.push("/")}
    />
  );
}
