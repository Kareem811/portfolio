"use client";

import { useApp } from "./providers";
import { ui, t } from "@/lib/i18n";
import type { Profile } from "@/lib/types";
import { GithubIcon, LinkedinIcon, MailIcon } from "./icons";

export function Footer({ profile }: { profile: Profile }) {
  const { locale } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container-px mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-muted">
          © {year} {t(profile.name, locale)}. {t(ui.footer.rights, locale)}
        </p>
        <p className="text-xs text-muted">{t(ui.footer.built, locale)}</p>
        <div className="flex gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-border p-2 transition-colors hover:border-accent hover:text-accent"
          >
            <GithubIcon width={18} height={18} />
          </a>
          {profile.linkedin ? (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-border p-2 transition-colors hover:border-accent hover:text-accent"
            >
              <LinkedinIcon width={18} height={18} />
            </a>
          ) : null}
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="rounded-lg border border-border p-2 transition-colors hover:border-accent hover:text-accent"
          >
            <MailIcon width={18} height={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
