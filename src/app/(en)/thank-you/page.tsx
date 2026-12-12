import type { Metadata } from "next";
import ThankYou, { metadata as buildMetadata } from "@/views/thank-you";

export const metadata: Metadata = buildMetadata("en");

export default function Page() {
  return <ThankYou lang="en" />;
}
