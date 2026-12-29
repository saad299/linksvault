import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import { getUserTags, TEMP_USER_ID } from "@/lib/links";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  // TODO(Phase C): replace TEMP_USER_ID with session.user.id
  const tags = await getUserTags(TEMP_USER_ID);

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-[#e8e8e8]">
      <Navbar tags={tags} activeTag="all" />
      <main className="mx-auto max-w-6xl px-6 py-6">{children}</main>
    </div>
  );
}
