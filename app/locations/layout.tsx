import type { Metadata } from "next";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Locations",
  description: `Visit ${site.name} in Takli Seem, Nagpur for premium pure veg dining and banquet hospitality.`
};

export default function LocationsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
