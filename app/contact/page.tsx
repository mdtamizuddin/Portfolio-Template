import SectionTitle from "@/components/SectionTitle";
import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch to discuss your project or collaboration.",
};

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16">
      <SectionTitle title="Contact" subtitle="Let's work together" />
      <ContactForm />
    </div>
  );
}


