import type { Metadata } from "next";

/**
 * Hidden pages: reachable only by typing their exact URL.
 * Not linked from any page, no site tabs, and kept out of search engines.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function HiddenLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-white text-black">{children}</div>;
}
