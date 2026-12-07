import type { Metadata } from "next";
import Link from "next/link";
import LeadEvent from "@/components/LeadEvent";
import { PageHero } from "@/components/PageParts";

export const metadata: Metadata = {
  title: "Thank You | Modon Reem Island",
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return (
    <>
      <LeadEvent />
      <PageHero
        kicker="Enquiry Received"
        title="Thank You for Registering"
        lead="Your enquiry has been received. We will be in touch with updates and launch announcements as information becomes available."
      />
      <section className="section">
        <div className="container thanks">
          <Link href="/" className="btn btn--ghost">BACK TO HOME</Link>
          <Link href="/gallery" className="btn btn--ghost">VIEW THE GALLERY</Link>
        </div>
      </section>
    </>
  );
}
