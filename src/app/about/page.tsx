import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "About | Lucentaa",
  description:
    "Why Lucentaa Ltd exists and who is behind it: headquartered at 52 Isaac John Street, Ikeja GRA, Lagos State 101233, Nigeria, building an AI-assisted clinical imaging review platform.",
};

const team = [
  {
    name: "Ogbodo Obiajulu Cajetan",
    role: "Co-Founder & CEO",
    bio: "Leads product direction, technical architecture, and AI-assisted radiology workflow design at Lucentaa Ltd.",
    linkedin: "https://www.linkedin.com/in/obiajulu-ogbodo-0123451a4/",
  },
  {
    name: "Ndubuisi Rejoice Chidalu",
    role: "Co-Founder & COO",
    bio: "Leads operations, healthcare provider onboarding, clinical pilot coordination, and regulatory readiness.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Why we're building Lucentaa."
        description="Reading rooms are handling more studies with the same number of people, and the software hasn't changed much to help. That is the problem we're working on."
      />

      <section className="border-b border-white/10 py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Eyebrow>Mission</Eyebrow>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Give radiologists a faster start on every study.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink/70">
              We build tools that fit into the radiology workflow that already
              exists. The goal is not to replace the radiologist — it is to hand
              them a prioritized first pass on each study, so their time goes to
              the complex reads. Every flagged finding requires explicit
              radiologist verification before entering a report.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-white/10 bg-white/[0.015] py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Eyebrow>Our Story</Eyebrow>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Headquartered in Ikeja GRA, Lagos.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink/70">
              Lucentaa Ltd operates from 52 Isaac John Street, Ikeja GRA, Lagos
              State 101233, Nigeria, where imaging backlogs and a shortage of
              radiologists are a daily reality for many hospitals. Lucentaa
              started with one question: how can a small number of radiologists
              work through a growing volume of X-ray, CT, and MRI studies
              without cutting corners?
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/70">
              Our interactive clinical review workspace prototype is live today,
              demonstrating AI-triaged worklists, DICOM-style windowing and
              overlays, and structured report sign-off. We are actively
              onboarding healthcare providers for clinical pilot validation.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Team</Eyebrow>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              The people behind Lucentaa Ltd.
            </h2>
            <p className="mt-4 text-balance text-ink/70">
              Built by our founding team in Ikeja GRA, Lagos, working alongside
              healthcare providers preparing for pilot validation.
            </p>
            <p className="mt-4 text-sm text-ink/65">
              <a
                href="https://www.linkedin.com/company/lucentaa/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                Follow Lucentaa on LinkedIn
              </a>
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-7 text-center transition-all hover:border-teal/40 hover:shadow-glow-teal"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-teal/40 bg-teal/10">
                  <span className="font-mono text-sm font-bold text-teal-light">
                    {member.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">
                  {member.name}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-teal-light">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">
                  {member.bio}
                </p>
                {member.linkedin && (
                  <p className="mt-4 text-sm text-ink/65">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-teal-light transition-colors hover:text-ink"
                    >
                      LinkedIn →
                    </a>
                  </p>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
