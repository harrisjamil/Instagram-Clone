import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Instagram",
  description: "Instagram home feed",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/");
  }

  return (
    <DashboardShell username={user.username} fullName={user.fullName} />
  );
}
