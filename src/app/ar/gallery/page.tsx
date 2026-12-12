import type { Metadata } from "next";
import Gallery, { metadata as buildMetadata } from "@/views/gallery";

export const metadata: Metadata = buildMetadata("ar");

export default function Page() {
  return <Gallery lang="ar" />;
}
