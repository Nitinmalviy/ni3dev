"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export interface HoverEffectItem {
  title: string;
  description: string;
  timeline?: string;
  technologies?: readonly string[];
}

export function HoverEffect({
  items,
  className,
}: {
  items: readonly HoverEffectItem[];
  className?: string;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-2", className)}>
      {items.map((item, idx) => (
        <div
          key={item.title}
          className="relative group block p-1 h-full w-full"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 h-full w-full bg-muted block rounded-2xl"
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.15 } }}
                exit={{ opacity: 0, transition: { duration: 0.15, delay: 0.2 } }}
              />
            )}
          </AnimatePresence>
          <Card>
            <CardTitle>{item.title}</CardTitle>
            <CardDescription>{item.description}</CardDescription>
            <div className="mt-auto flex flex-col gap-3 pt-4">
              {item.technologies && item.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-medium border border-border rounded-md px-2 py-0.5 text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              {item.timeline && (
                <p className="text-xs text-muted-foreground">
                  Typical timeline:{" "}
                  <span className="text-foreground font-medium">
                    {item.timeline}
                  </span>
                </p>
              )}
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
}

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl h-full w-full p-5 overflow-hidden bg-background border border-border relative z-20",
        className
      )}
    >
      <div className="relative z-50 flex h-full flex-col">{children}</div>
    </div>
  );
}

export function CardTitle({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <h3 className={cn("text-foreground font-semibold tracking-tight", className)}>
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <p
      className={cn(
        "mt-2 text-muted-foreground text-sm leading-relaxed text-pretty",
        className
      )}
    >
      {children}
    </p>
  );
}
