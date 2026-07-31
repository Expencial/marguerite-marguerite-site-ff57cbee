import type { SiteConfig } from "../types";
import { SectionHeading } from "./SectionHeading";

type ProcessProps = Pick<SiteConfig, "process">;

export function Process({ process }: ProcessProps) {
  return (
    <section className="process section" id="parcours" aria-labelledby="process-title">
      <div className="shell process-inner">
        <div id="process-title" className="process-copy">
          <SectionHeading eyebrow={process.eyebrow} title={process.title} />
          <p className="process-note">{process.note}</p>
        </div>
        <ol className="process-list">
          {process.steps.map((step) => (
            <li key={step.label}>
              <span>{step.label}</span>
              <strong>{step.value}</strong>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
