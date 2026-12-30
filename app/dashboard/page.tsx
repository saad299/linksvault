import type { Metadata } from "next";
import LinksGrid from "@/components/LinksGrid";
import {
  computeVaultStats,
  getLinksByUser,
  TEMP_USER_ID,
} from "@/lib/links";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  // TODO(Phase C): replace TEMP_USER_ID with session.user.id
  const links = await getLinksByUser(TEMP_USER_ID);
  const stats = computeVaultStats(links);

  return (
    <div className="space-y-6">
      <section
        aria-label="Vault statistics"
        className="grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        <div className="rounded-[8px] border border-[#222] bg-[#161616] px-4 py-3">
          <p className="font-mono text-[22px] font-medium text-[#c8f04a]">
            {stats.totalLinks}
          </p>
          <p className="mt-0.5 text-[11px] text-[#555]">links saved</p>
        </div>

        <div className="rounded-[8px] border border-[#222] bg-[#161616] px-4 py-3">
          <p className="font-mono text-[22px] font-medium text-[#c8f04a]">
            {stats.uniqueTags}
          </p>
          <p className="mt-0.5 text-[11px] text-[#555]">tags used</p>
        </div>

        <div className="rounded-[8px] border border-[#222] bg-[#161616] px-4 py-3">
          <p className="font-mono text-[22px] font-medium text-[#c8f04a]">
            {stats.uniqueDomains}
          </p>
          <p className="mt-0.5 text-[11px] text-[#555]">collections</p>
        </div>
      </section>

      <LinksGrid links={links} showSavedToast={saved === "1"} />
    </div>
  );
}
