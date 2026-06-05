"use client";

import { useApp } from "./providers";
import { ui, t } from "@/lib/i18n";
import type { Profile } from "@/lib/types";
import { Reveal } from "./Reveal";
import {
  MailIcon,
  PhoneIcon,
  GithubIcon,
  LinkedinIcon,
  MapPinIcon,
  ArrowRightIcon,
} from "./icons";

export function Contact({ profile }: { profile: Profile }) {
  const { locale } = useApp();

  const items = [
    { icon: <MailIcon />, label: profile.email, href: `mailto:${profile.email}` },
    { icon: <PhoneIcon />, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: <GithubIcon />, label: profile.githubLabel, href: profile.github },
    ...(profile.linkedin
      ? [{ icon: <LinkedinIcon />, label: profile.linkedinLabel, href: profile.linkedin }]
      : []),
    { icon: <MapPinIcon />, label: t(profile.location, locale), href: "" },
  ];

  return (
    <section id="contact" className="container-px mx-auto max-w-6xl scroll-mt-20 py-20 md:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface to-surface-2 p-8 text-center sm:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent-strong/10 blur-[100px]" />

          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {t(ui.sections.contactTitle, locale)}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-base text-muted">
            {t(ui.sections.contactSubtitle, locale)}
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-accent to-accent-strong px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-transform hover:-translate-y-0.5"
          >
            {t(ui.hero.contactCta, locale)}
            <ArrowRightIcon
              width={18}
              height={18}
              className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </a>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((it, i) => {
              const inner = (
                <div className="card flex items-center gap-3 p-4 text-start transition-colors hover:border-accent">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                    {it.icon}
                  </span>
                  <span className="truncate text-sm font-medium" dir="ltr">
                    {it.label}
                  </span>
                </div>
              );
              return it.href ? (
                <a
                  key={i}
                  href={it.href}
                  target={it.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                >
                  {inner}
                </a>
              ) : (
                <div key={i}>{inner}</div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
