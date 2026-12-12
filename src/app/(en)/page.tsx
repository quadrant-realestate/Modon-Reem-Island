import type { Metadata } from "next";
import Home, { metadata as buildMetadata } from "@/views/home";

export const metadata: Metadata = buildMetadata("en");

export default function Page() {
  return <Home lang="en" />;
}
