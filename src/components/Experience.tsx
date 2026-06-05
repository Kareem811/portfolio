"use client";

import { useApp } from "./providers";
import { ui, t } from "@/lib/i18n";
import type { ExperienceItem } from "@/lib/types";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { BriefcaseIcon } from "./icons";

export function Experience({ experience }: { experience: ExperienceItem[] }) {
  const { locale } = useApp();

  return (
    <section
      id="experience"
      className="border-y border-border bg-surface/40 scroll-mt-20 py-20 md:py-28"
    >
      <div className="container-px mx-auto max-w-6xl">
        <SectionHeading eyebrow="04" title={t(ui.sections.experienceTitle, locale)} />

        <div className="relative">
          {/* Timeline spine */}
          <div className="absolute bottom-0 top-2 hidden w-px bg-border sm:block ltr:left-[7px] rtl:right-[7px]" />

          <div className="space-y-8">
            {experience.map((job, i) => (
              <Reveal as="div" key={job.id} delay={i * 60} className="relative sm:ps-10">
                <span
                  className={`absolute top-2 hidden h-4 w-4 rounded-full border-2 sm:block ltr:left-0 rtl:right-0 ${
                    job.current
                      ? "border-accent bg-accent shadow-[0_0_0_4px_var(--color-accent-soft)]"
                      : "border-border bg-surface"
                  }`}
                />
                <div className="card p-6 transition-colors hover:border-accent">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="flex items-center gap-2 text-lg font-bold">
                        <BriefcaseIcon width={18} height={18} className="text-accent" />
                        {t(job.role, locale)}
                      </h3>
                      <p className="mt-1 font-medium text-accent">
                        {locale === "ar" ? job.companyAr : job.company}
                      </p>
                    </div>
                    <div className="text-end text-sm text-muted">
                      <div className="rounded-full border border-border bg-background px-3 py-1 font-medium">
                        {locale === "ar" ? job.periodAr : job.period}
                      </div>
                      <div className="mt-1">{t(job.location, locale)}</div>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {job.bullets.map((b, bi) => (
                      <li
                        key={bi}
                        className="relative ps-5 text-sm leading-relaxed text-muted"
                      >
                        <span className="absolute top-2 h-1.5 w-1.5 rounded-full bg-accent ltr:left-0 rtl:right-0" />
                        {t(b, locale)}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
