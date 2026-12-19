import type { Metadata } from "next";

import { NotFound as PageNotFound } from "@/components/not-found";
import { SiteFooterCad } from "@/components/site-footer-cad";
import { SiteHeader } from "@/components/site-header";
import { USER } from "@/features/portfolio/data/user";

export const metadata: Metadata = {
  title: `Page Not Found - ${USER.displayName}`,
};

export default function NotFound() {
  return (
    <div className="group/layout relative isolate flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex max-w-screen flex-1 flex-col overflow-x-clip px-2">
        <PageNotFound />
      </main>
      <SiteFooterCad />
    </div>
  );
}
