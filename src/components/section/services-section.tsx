import { HoverEffect } from "@/components/ui/card-hover-effect";
import { DATA } from "@/data/resume";

export default function ServicesSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <div className="flex flex-col gap-y-2">
        <h2 className="text-xl font-bold">Services</h2>
        <p className="text-muted-foreground text-sm text-pretty">
          What I build for clients, and how long it usually takes.
        </p>
      </div>
      <HoverEffect items={DATA.services} />
    </div>
  );
}
