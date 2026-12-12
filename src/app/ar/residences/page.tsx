import type { Metadata } from "next";
import Residences, { metadata as buildMetadata } from "@/views/residences";

export const metadata: Metadata = buildMetadata("ar");

export default function Page() {
  return <Residences lang="ar" />;
}
