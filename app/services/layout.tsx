import type { Metadata } from "next";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore dining, banquet, and hospitality services offered by ${site.name} in Nagpur.`
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
