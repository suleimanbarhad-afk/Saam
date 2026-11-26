import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Suleiman about software projects and collaboration.",
};

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Connect"
      title="Contact"
      description="Use the form to prepare an email in your mail application, or use the placeholder email fallback below."
    >
      <div className="mt-12 border-t border-white/6 pt-8">
        <p className="text-sm text-zinc-500">
          Email fallback:{" "}
          <span className="text-zinc-300">placeholder@example.com</span>
        </p>
        <p className="mt-3 max-w-2xl text-xs leading-5 text-zinc-600">
          This form does not send data to a server. It validates the fields and
          opens a prepared mailto link in the visitor&apos;s email application.
        </p>
        <ContactForm />
      </div>
    </PageShell>
  );
}
