import { Container } from "./ui/Container";
import { Eyebrow } from "./ui/Eyebrow";
import { Pill } from "./ui/Pill";

const layers = [
  {
    label: "01 / Intake",
    title: "Imaging Intake",
    description:
      "Studies arrive via DICOM upload or hospital PACS intake, with identifying details stripped and images normalized so radiology teams keep their existing acquisition workflow.",
    tags: ["PACS Integration", "DICOM Parsing", "Auto De-identification"],
  },
  {
    label: "02 / Analysis",
    title: "AI Analysis Engine",
    description:
      "Detection models analyze CT and X-ray series, localize candidate pathology regions, and attach confidence scores to prioritize urgent studies on the worklist.",
    tags: ["Multi-Modality Models", "Region Detection", "Confidence Scoring"],
  },
  {
    label: "03 / Review",
    title: "Clinical Review Layer",
    description:
      "Flagged findings open in our interactive web viewer alongside a prioritized worklist and bounding-box overlays. The radiologist confirms or dismisses each flag before report sign-off.",
    tags: ["Prioritized Worklist", "Annotated Overlays", "Audit Trail"],
  },
];

export function PlatformLayers() {
  return (
    <section className="border-b border-white/10 py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Platform Architecture</Eyebrow>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Three stages between the scanner and the report.
          </h2>
          <p className="mt-4 text-balance text-ink/70">
            Each stage has one job: studies enter intake, models surface
            candidate findings, and a radiologist verifies what enters the final
            report. Explore stage 03 live in our interactive prototype.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl space-y-6">
          {layers.map((layer) => (
            <div
              key={layer.title}
              className="group relative rounded-xl border border-white/10 bg-white/[0.02] p-6 transition-all hover:border-teal/40 hover:shadow-glow-teal sm:p-8"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-teal-light">
                    {layer.label}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-ink sm:text-2xl">
                    {layer.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/65">
                    {layer.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {layer.tags.map((tag) => (
                  <Pill key={tag}>{tag}</Pill>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
