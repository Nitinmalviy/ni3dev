import Link from "next/link";
import { Icons } from "@/components/icons";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  return (
    <div className="border rounded-xl p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">Contact</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-balance">
          Available for freelance backend projects
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          Have an API, an accounting system, or a deployment that needs
          building? Tell me what you&apos;re working on and I&apos;ll tell you
          if I can help.
        </p>

        <Link
          href={DATA.contact.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Book a 15-min call
        </Link>

        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-sm text-muted-foreground">
          <Link
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex items-center gap-1.5 hover:text-foreground hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            <Icons.email className="size-4 flex-none" aria-hidden />
            {DATA.contact.email}
          </Link>
          <span className="hidden sm:inline text-border" aria-hidden>
            |
          </span>
          <Link
            href={DATA.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-foreground hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            <Icons.whatsapp className="size-4 flex-none" aria-hidden />
            WhatsApp
          </Link>
        </div>
      </div>
    </div>
  );
}

