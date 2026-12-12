import type { Metadata } from "next";
import FaqPage, { metadata as buildMetadata } from "@/views/faq";

export const metadata: Metadata = buildMetadata("ar");

export default function Page() {
  return <FaqPage lang="ar" />;
}
