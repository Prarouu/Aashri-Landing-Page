import type { Metadata } from "next";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Banquet",
  description: `Host celebrations and events at ${site.name}, a premium pure veg banquet venue in Nagpur.`
};

export default function BanquetLayout({ children }: { children: React.ReactNode }) {
  return children;
}
