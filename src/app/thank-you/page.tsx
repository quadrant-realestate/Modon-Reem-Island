import type { Metadata } from "next";
import Link from "next/link";
import LeadEvent from "@/components/LeadEvent";
import { PageHero } from "@/components/PageParts";

export const metadata: Metadata = {
  title: "Thank You | Equinox Residences Abu Dhabi",
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return (
    <>
      <LeadEvent />
      <PageHero
        kicker="Enquiry Received"
        title="Thank You for Registering"
        lead="Your enquiry has been received. We will be in touch shortly with the brochure, floor plans, pricing and payment plan."
      />
      <section className="section">
        <div className="container thanks__mark">
          <svg className="tick" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M14 27l8 8 16-17" /></svg>
        </div>
        <div className="container thanks">
          <Link href="/" className="btn btn--ghost">BACK TO HOME</Link>
          <Link href="/gallery" className="btn btn--ghost">VIEW THE GALLERY</Link>
        </div>
      </section>
    </>
  );
}
