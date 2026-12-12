import { Shell, rootMetadata, rootViewport } from "@/lib/shell";

export const metadata = rootMetadata("ar");
export const viewport = rootViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Shell lang="ar">{children}</Shell>;
}
