import type { Metadata } from "next";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} for reservations, banquet inquiries, and visit details in Nagpur.`
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
