"use client";

import { useEffect, useState } from "react";
import { useApp } from "./providers";
import { ui, t } from "@/lib/i18n";
import type { Profile } from "@/lib/types";
import { SunIcon, MoonIcon, GlobeIcon, MenuIcon, CloseIcon } from "./icons";

const links = [
  { href: "#about", key: "about" },
  { href: "#skills", key: "skills" },
  { href: "#projects", key: "projects" },
  { href: "#experience", key: "experience" },
  { href: "#contact", key: "contact" },
] as const;

export function Navbar({ profile }: { profile: Profile }) {
  const { locale, theme, toggleLocale, toggleTheme } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const initials = profile.name.en
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-border shadow-sm" : "border-b border-transparent"
      }`}
    >
      <nav className="container-px mx-auto flex h-16 max-w-6xl items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-strong text-sm font-extrabold text-white shadow-md">
            {initials}
          </span>
          <span className="hidden text-sm tracking-tight sm:block">
            {t(profile.name, locale)}
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.key}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
            >
              {t(ui.nav[l.key], locale)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={toggleLocale}
            aria-label={t(ui.a11y.toggleLang, locale)}
            className="flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-2 text-xs font-bold transition-colors hover:border-accent hover:text-accent"
          >
            <GlobeIcon width={16} height={16} />
            {locale === "en" ? "ع" : "EN"}
          </button>
          <button
            onClick={toggleTheme}
            aria-label={t(ui.a11y.toggleTheme, locale)}
            className="rounded-lg border border-border bg-surface p-2 transition-colors hover:border-accent hover:text-accent"
          >
            {theme === "dark" ? <SunIcon width={18} height={18} /> : <MoonIcon width={18} height={18} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={t(ui.a11y.menu, locale)}
            className="rounded-lg border border-border bg-surface p-2 md:hidden"
          >
            {open ? <CloseIcon width={18} height={18} /> : <MenuIcon width={18} height={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass border-t border-border md:hidden">
          <div className="container-px mx-auto flex max-w-6xl flex-col py-2">
            {links.map((l) => (
              <a
                key={l.key}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-muted hover:bg-surface-2 hover:text-foreground"
              >
                {t(ui.nav[l.key], locale)}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
