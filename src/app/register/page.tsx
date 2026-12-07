import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import { PageHero } from "@/components/PageParts";
import { Section, Benefits, Process, Faq } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Register Your Interest | Modon Reem Island, Abu Dhabi",
  description: "Register your interest in a new Modon development on Reem Island, Abu Dhabi, and receive launch updates as they become available.",
  alternates: { canonical: "/register" },
};

export default function Register() {
  return (
    <>
      <PageHero
        kicker="Pre-Launch Enquiries"
        title="Be Among the First to Know"
        lead="Register your interest today and receive updates, project information and launch announcements as they become available."
      />
      <section className="section section--sand">
        <div className="container">
          <Reveal className="register__form register__form--center"><EnquiryForm /></Reveal>
        </div>
      </section>
      <Section kicker="What You Receive" title="What Registering Gives You">
        <Benefits />
      </Section>
      <Section kicker="What Happens Next" title="From Interest to Launch" className="section--dark">
        <Process />
      </Section>
      <Section kicker="Common Questions" title="Before You Register" className="section--sand">
        <Faq limit={5} />
      </Section>
    </>
  );
}
