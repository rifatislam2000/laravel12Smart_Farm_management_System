import type { ReactNode } from "react";
import { DashboardLayout } from "@admin/layouts/dashboard-layout";
import { PageEffects } from "@admin/layouts/page-effects";
import { PageMeta } from "@admin/layouts/page-meta";

/** Smart Farm's persistent AdminKit layout for Inertia React pages. */
export function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageMeta />
      <PageEffects />
      <DashboardLayout>{children}</DashboardLayout>
    </>
  );
}
