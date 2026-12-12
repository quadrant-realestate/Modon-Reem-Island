import type { Metadata } from "next";
import Residences, { metadata as buildMetadata } from "@/views/residences";

export const metadata: Metadata = buildMetadata("en");

export default function Page() {
  return <Residences lang="en" />;
}
