import type { Metadata } from "next";
import Contact, { metadata as buildMetadata } from "@/views/contact";

export const metadata: Metadata = buildMetadata("ar");

export default function Page() {
  return <Contact lang="ar" />;
}
