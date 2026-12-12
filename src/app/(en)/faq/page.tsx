import type { Metadata } from "next";
import FaqPage, { metadata as buildMetadata } from "@/views/faq";

export const metadata: Metadata = buildMetadata("en");

export default function Page() {
  return <FaqPage lang="en" />;
}
