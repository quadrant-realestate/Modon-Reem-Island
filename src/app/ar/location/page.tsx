import type { Metadata } from "next";
import Location, { metadata as buildMetadata } from "@/views/location";

export const metadata: Metadata = buildMetadata("ar");

export default function Page() {
  return <Location lang="ar" />;
}
