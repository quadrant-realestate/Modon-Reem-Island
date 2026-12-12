import type { Metadata } from "next";
import Register, { metadata as buildMetadata } from "@/views/register";

export const metadata: Metadata = buildMetadata("ar");

export default function Page() {
  return <Register lang="ar" />;
}
