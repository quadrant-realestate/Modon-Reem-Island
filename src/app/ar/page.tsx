import type { Metadata } from "next";
import Home, { metadata as buildMetadata } from "@/views/home";

export const metadata: Metadata = buildMetadata("ar");

export default function Page() {
  return <Home lang="ar" />;
}
