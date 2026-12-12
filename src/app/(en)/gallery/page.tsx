import type { Metadata } from "next";
import Gallery, { metadata as buildMetadata } from "@/views/gallery";

export const metadata: Metadata = buildMetadata("en");

export default function Page() {
  return <Gallery lang="en" />;
}
