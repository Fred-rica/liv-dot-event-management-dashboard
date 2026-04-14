"use client";

import { useRouter } from "next/navigation";
import { ComingSoon } from "@/components/ComingSoon";

export default function TeamPage() {
  const router = useRouter();
  return (
    <ComingSoon
      title="Team"
      description="Manage your production crew, assign roles, and coordinate across events."
      onBack={() => router.push("/")}
    />
  );
}
