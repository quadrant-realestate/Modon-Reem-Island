import type { Metadata } from "next";
import Contact, { metadata as buildMetadata } from "@/views/contact";

export const metadata: Metadata = buildMetadata("en");

export default function Page() {
  return <Contact lang="en" />;
}
