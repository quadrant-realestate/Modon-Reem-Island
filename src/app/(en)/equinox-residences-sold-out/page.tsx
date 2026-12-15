import type { Metadata } from "next";
import ArticlePage, { metadata as buildMetadata } from "@/views/article";

export const metadata: Metadata = buildMetadata("en", "soldOut");

export default function Page() {
  return <ArticlePage lang="en" k="soldOut" />;
}
