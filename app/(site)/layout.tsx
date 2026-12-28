import { SiteTabs } from "@/components/SiteTabs";

/** Layout for every public page: the site tabs on top. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteTabs />
      {children}
    </>
  );
}
