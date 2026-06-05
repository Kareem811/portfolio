"use client";

import { useApp } from "./providers";
import { ui, t } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { ProjectPreview } from "./ProjectPreview";
import { ArrowRightIcon, CheckIcon, ExternalLinkIcon } from "./icons";

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const { locale } = useApp();
  const reversed = index % 2 === 1;

  return (
    <Reveal as="article" className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
      {/* Text */}
      <div className={reversed ? "lg:order-2" : ""}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent">
            {t(ui.project.featured, locale)}
          </span>
          <span className="text-sm font-medium text-muted">
            {t(project.category, locale)} · {project.year}
          </span>
        </div>

        <h3 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
          {project.title}
        </h3>

        <p className="mt-4 text-base leading-relaxed text-foreground/85">
          {t(project.description, locale)}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {t(project.longDescription, locale)}
        </p>

        {project.highlights?.length ? (
          <ul className="mt-5 space-y-2">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/85">
                <CheckIcon width={18} height={18} className="mt-0.5 shrink-0 text-accent" />
                {t(h, locale)}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-accent to-accent-strong px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-transform hover:-translate-y-0.5"
          >
            {t(ui.project.visit, locale)}
            <ArrowRightIcon
              width={18}
              height={18}
              className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </a>
        ) : null}
      </div>

      {/* Live preview */}
      <div className={reversed ? "lg:order-1" : ""}>
        <ProjectPreview url={project.url} title={project.title} />
      </div>
    </Reveal>
  );
}

function MiniProjectCard({ project }: { project: Project }) {
  const { locale } = useApp();
  return (
    <Reveal as="article" className="h-full">
      <div className="card flex h-full flex-col p-6 transition-all hover:-translate-y-1 hover:border-accent">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            {t(project.category, locale)}
          </span>
          <span className="text-xs text-muted">{project.year}</span>
        </div>
        <h4 className="mt-3 text-lg font-bold">{project.title}</h4>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {t(project.description, locale)}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-background px-2 py-0.5 text-xs text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
          >
            {t(ui.project.visit, locale)}
            <ExternalLinkIcon width={15} height={15} />
          </a>
        ) : null}
      </div>
    </Reveal>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  const { locale } = useApp();
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="container-px mx-auto max-w-6xl scroll-mt-20 py-20 md:py-28">
      <SectionHeading
        eyebrow="03"
        title={t(ui.sections.projectsTitle, locale)}
        subtitle={t(ui.sections.projectsSubtitle, locale)}
      />

      <div className="space-y-20 md:space-y-28">
        {featured.map((p, i) => (
          <FeaturedProject key={p.id} project={p} index={i} />
        ))}
      </div>

      {rest.length ? (
        <div className="mt-24">
          <Reveal className="mb-10">
            <h3 className="text-2xl font-bold tracking-tight">
              {t(ui.sections.moreProjectsTitle, locale)}
            </h3>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <MiniProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
