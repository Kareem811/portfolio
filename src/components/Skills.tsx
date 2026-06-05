"use client";

import { useApp } from "./providers";
import { ui, t } from "@/lib/i18n";
import type { SkillGroup } from "@/lib/types";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Skills({ skills }: { skills: SkillGroup[] }) {
  const { locale } = useApp();

  return (
    <section
      id="skills"
      className="border-y border-border bg-surface/40 scroll-mt-20 py-20 md:py-28"
    >
      <div className="container-px mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="02"
          title={t(ui.sections.skillsTitle, locale)}
          subtitle={t(ui.sections.skillsSubtitle, locale)}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.id} delay={i * 70}>
              <div className="card h-full p-6 transition-colors hover:border-accent">
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-accent">
                  {t(group.category, locale)}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:border-accent hover:text-accent"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
