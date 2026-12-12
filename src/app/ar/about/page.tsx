import type { Metadata } from "next";
import About, { metadata as buildMetadata } from "@/views/about";

export const metadata: Metadata = buildMetadata("ar");

export default function Page() {
  return <About lang="ar" />;
}
