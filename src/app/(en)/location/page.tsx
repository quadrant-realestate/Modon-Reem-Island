import type { Metadata } from "next";
import Location, { metadata as buildMetadata } from "@/views/location";

export const metadata: Metadata = buildMetadata("en");

export default function Page() {
  return <Location lang="en" />;
}
