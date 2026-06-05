"use client";

import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      {eyebrow ? (
        <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent">
          <span className="h-px w-6 bg-accent" />
          {eyebrow}
        </div>
      ) : null}
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle ? (
        <p className="mt-3 text-base leading-relaxed text-muted">{subtitle}</p>
      ) : null}
    </Reveal>
  );
}
