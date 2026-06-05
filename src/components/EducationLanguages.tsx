"use client";

import { useApp } from "./providers";
import { ui, t } from "@/lib/i18n";
import type { EducationItem, LanguageItem } from "@/lib/types";
import { Reveal } from "./Reveal";
import { GraduationIcon } from "./icons";

export function EducationLanguages({
  education,
  languages,
}: {
  education: EducationItem[];
  languages: LanguageItem[];
}) {
  const { locale } = useApp();

  return (
    <section id="education" className="container-px mx-auto max-w-6xl scroll-mt-20 py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Education */}
        <div>
          <Reveal className="mb-8">
            <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent">
              <span className="h-px w-6 bg-accent" />
              05
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">
              {t(ui.sections.educationTitle, locale)}
            </h2>
          </Reveal>

          {education.map((ed) => (
            <Reveal key={ed.id}>
              <div className="card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                  <GraduationIcon />
                </span>
                <h3 className="mt-4 font-bold leading-snug">{t(ed.degree, locale)}</h3>
                <p className="mt-1 font-medium text-accent">{t(ed.school, locale)}</p>
                <p className="mt-1 text-sm text-muted">{ed.period}</p>
                <p className="mt-3 text-sm text-muted">{t(ed.details, locale)}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Languages */}
        <div>
          <Reveal className="mb-8">
            <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent">
              <span className="h-px w-6 bg-accent" />
              06
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">
              {t(ui.sections.languagesTitle, locale)}
            </h2>
          </Reveal>

          <div className="space-y-6">
            {languages.map((lang, i) => (
              <Reveal key={lang.id} delay={i * 80}>
                <div className="card p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold">{t(lang.name, locale)}</h3>
                    <span className="text-sm text-muted">{t(lang.level, locale)}</span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-2">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent to-accent-strong transition-all duration-700"
                      style={{ width: `${lang.value}%` }}
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
