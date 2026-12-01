import Link from "next/link";
import { Container } from "./ui/Container";
import { Wordmark } from "./ui/Wordmark";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "/product" },
      { label: "Technology", href: "/technology" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
      { label: "Lucentaa on LinkedIn", href: "https://www.linkedin.com/company/lucentaa/", external: true },
      { label: "Founder on LinkedIn", href: "https://www.linkedin.com/in/obiajulu-ogbodo-0123451a4/", external: true },
    ],
  },
  {
    title: "Trust & Legal",
    links: [
      { label: "Privacy Policy", href: "/legal#privacy" },
      { label: "Terms of Service", href: "/legal#terms" },
      { label: "Legal", href: "/legal" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-16">
      <Container>
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center">
              <Wordmark className="h-10 w-auto" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink/60">
              AI-assisted radiology review platform for X-ray and CT studies,
              built around radiologist verification. Onboarding pilot partners.
            </p>
            <div className="mt-5 space-y-1.5 font-mono text-xs text-ink/50">
              <p className="font-semibold text-ink/75">Lucentaa Ltd</p>
              <p>admin@lucentaa.com</p>
              <p>52 Isaac John Street, Ikeja GRA, Lagos State 101233, Nigeria</p>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h4 className="font-mono text-xs uppercase tracking-widest text-ink/50">
                {column.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm text-ink/65 transition-colors hover:text-ink">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="text-sm text-ink/65 transition-colors hover:text-ink">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-ink/40">
            © 2026 Lucentaa Ltd. All rights reserved.
          </p>
          <p className="font-mono text-xs text-ink/30">
            Working prototype. Not cleared for standalone clinical diagnosis, and not a substitute for clinical judgment.
          </p>
        </div>
      </Container>
    </footer>
  );
}
