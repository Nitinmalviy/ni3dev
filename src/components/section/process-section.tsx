import { DATA } from "@/data/resume";
import { ArrowRight } from "lucide-react";
import { Fragment } from "react";

export default function ProcessSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <div className="flex flex-col gap-y-2">
        <h2 className="text-xl font-bold">How I work</h2>
        <p className="text-muted-foreground text-sm text-pretty">
          No open-ended retainers. Three steps from first call to shipped code.
        </p>
      </div>
      <div className="flex flex-col md:flex-row md:items-stretch gap-3">
        {DATA.process.map((step, idx) => (
          <Fragment key={step.step}>
            <div className="flex-1 rounded-xl border border-border bg-background p-5 flex flex-col gap-2">
              <span className="font-mono text-xs text-muted-foreground">
                {step.step}
              </span>
              <h3 className="font-semibold tracking-tight">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                {step.description}
              </p>
            </div>
            {idx < DATA.process.length - 1 && (
              <div
                className="flex items-center justify-center text-muted-foreground"
                aria-hidden
              >
                <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
              </div>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
