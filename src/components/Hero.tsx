"use client";

import { useApp } from "./providers";
import { ui, t } from "@/lib/i18n";
import type { Profile, Stat } from "@/lib/types";
import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  ArrowRightIcon,
  DownloadIcon,
} from "./icons";

export function Hero({ profile, stats }: { profile: Profile; stats: Stat[] }) {
  const { locale } = useApp();

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-accent-strong/10 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.4] dark:opacity-[0.25]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--color-border) 1px, transparent 0)",
            backgroundSize: "32px 32px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 0%, black 40%, transparent 100%)",
          }}
        />
      </div>

      <div className="container-px mx-auto max-w-6xl">
        <div className="animate-[fade-in_0.8s_ease-out_both] inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {t(ui.hero.available, locale)}
        </div>

        <h1 className="animate-[fade-up_0.6s_ease-out_both] mt-6 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
          <span className="text-muted">{t(ui.hero.greeting, locale)} </span>
          <span className="text-gradient">{t(profile.name, locale)}</span>
        </h1>

        <p className="animate-[fade-up_0.7s_ease-out_both] mt-4 text-xl font-semibold text-foreground/90 sm:text-2xl">
          {t(profile.title, locale)}
        </p>

        <p className="animate-[fade-up_0.8s_ease-out_both] mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {t(profile.tagline, locale)}
        </p>

        <div className="animate-[fade-up_0.9s_ease-out_both] mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPinIcon width={16} height={16} /> {t(profile.location, locale)}
          </span>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
          >
            <MailIcon width={16} height={16} /> {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
          >
            <GithubIcon width={16} height={16} /> {profile.githubLabel}
          </a>
          {profile.linkedin ? (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <LinkedinIcon width={16} height={16} /> {profile.linkedinLabel}
            </a>
          ) : null}
        </div>

        <div className="animate-[fade-up_1s_ease-out_both] mt-9 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-accent to-accent-strong px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-transform hover:-translate-y-0.5"
          >
            {t(ui.hero.cta, locale)}
            <ArrowRightIcon
              width={18}
              height={18}
              className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-6 py-3.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            {t(ui.hero.contactCta, locale)}
          </a>
          {profile.resumeUrl ? (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-6 py-3.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              <DownloadIcon width={18} height={18} /> CV
            </a>
          ) : null}
        </div>

        {/* Stats */}
        <div className="animate-[fade-up_1.1s_ease-out_both] mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.id} className="bg-surface px-5 py-6 text-center sm:text-start">
              <div className="text-3xl font-extrabold text-gradient">{s.value}</div>
              <div className="mt-1 text-xs font-medium text-muted">
                {t(s.label, locale)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
