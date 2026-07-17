import type { Metadata } from "next";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Explore the ambiance, cuisine, and celebration spaces at ${site.name}.`
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
