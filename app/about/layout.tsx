import type { Metadata } from "next";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${site.name}, a premium pure vegetarian restaurant and banquet destination in Nagpur.`
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
