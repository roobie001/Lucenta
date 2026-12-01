import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact | Lucentaa",
  description:
    "Contact the Lucentaa team about becoming a pilot partner, a collaboration, or any other question.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about your imaging department."
        description="Ask about becoming a pilot partner, a collaboration, or anything else. Someone on our team will read your message."
      />

      <section className="py-24">
        <Container>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <Eyebrow>Details</Eyebrow>
              <h2 className="text-2xl font-bold text-ink">Reach us directly</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">
                We typically respond within one to two business days.
              </p>

              <div className="mt-8 space-y-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-ink/45">
                    Registered Company
                  </span>
                  <p className="mt-1 text-sm font-semibold text-ink/90">
                    Lucentaa Ltd
                  </p>
                </div>
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-ink/45">
                    Email
                  </span>
                  <p className="mt-1 text-sm text-ink/80">admin@lucentaa.com</p>
                </div>
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-ink/45">
                    Pilot Inquiries
                  </span>
                  <p className="mt-1 text-sm text-ink/80">admin@lucentaa.com</p>
                </div>
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-ink/45">
                    Business Address
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-ink/80">
                    52 Isaac John Street, Ikeja GRA, Lagos State 101233, Nigeria
                  </p>
                </div>
              </div>
              <p className="mt-6 text-sm text-ink/65">
                <a href="https://www.linkedin.com/company/lucentaa/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">Find us on LinkedIn</a>
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
