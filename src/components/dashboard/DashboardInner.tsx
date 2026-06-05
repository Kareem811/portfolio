"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProjectsManager } from "@/components/dashboard/ProjectsManager";
import { ExperienceManager } from "@/components/dashboard/ExperienceManager";
import { SkillsManager } from "@/components/dashboard/SkillsManager";
import { ProfileEditor } from "@/components/dashboard/ProfileEditor";
import { useApp } from "@/components/providers";
import { ping, API_URL } from "@/lib/api";
import { SunIcon, MoonIcon } from "@/components/icons";

type Tab = "projects" | "experience" | "skills" | "profile";

const tabs: { key: Tab; label: string }[] = [
  { key: "projects", label: "Projects" },
  { key: "experience", label: "Experience" },
  { key: "skills", label: "Skills" },
  { key: "profile", label: "Profile" },
];

function ConnectionBadge() {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    let alive = true;
    const check = () => ping().then((v) => alive && setOk(v));
    check();
    const i = setInterval(check, 5000);
    return () => {
      alive = false;
      clearInterval(i);
    };
  }, []);

  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium"
      title={API_URL}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          ok === null ? "bg-yellow-400" : ok ? "bg-green-500" : "bg-red-500"
        }`}
      />
      {ok === null ? "Checking…" : ok ? "json-server connected" : "json-server offline"}
    </span>
  );
}

export function DashboardInner() {
  const [tab, setTab] = useState<Tab>("projects");
  const { theme, toggleTheme } = useApp();
  const router = useRouter();

  async function signOut() {
    try {
      await fetch("/api/logout", { method: "POST" });
    } finally {
      router.refresh();
    }
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border glass">
        <div className="container-px mx-auto flex h-16 max-w-5xl items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-strong text-sm font-extrabold text-white">
              ⚙
            </span>
            <div>
              <h1 className="text-sm font-bold leading-tight">Content Dashboard</h1>
              <p className="text-xs text-muted">Private · local only</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ConnectionBadge />
            <Link
              href="/"
              className="hidden rounded-lg border border-border bg-surface px-3 py-2 text-xs font-semibold transition-colors hover:border-accent hover:text-accent sm:block"
            >
              View site ↗
            </Link>
            <button
              onClick={toggleTheme}
              className="rounded-lg border border-border bg-surface p-2 transition-colors hover:border-accent hover:text-accent"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <SunIcon width={16} height={16} /> : <MoonIcon width={16} height={16} />}
            </button>
            <button
              onClick={signOut}
              className="rounded-lg border border-border bg-surface px-3 py-2 text-xs font-semibold text-red-500 transition-colors hover:border-red-400"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="container-px mx-auto max-w-5xl py-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {tabs.map((tb) => (
            <button
              key={tb.key}
              onClick={() => setTab(tb.key)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                tab === tb.key
                  ? "bg-gradient-to-br from-accent to-accent-strong text-white shadow-md shadow-accent/25"
                  : "border border-border bg-surface hover:border-accent hover:text-accent"
              }`}
            >
              {tb.label}
            </button>
          ))}
        </div>

        <div className="card p-6">
          {tab === "projects" && <ProjectsManager />}
          {tab === "experience" && <ExperienceManager />}
          {tab === "skills" && <SkillsManager />}
          {tab === "profile" && <ProfileEditor />}
        </div>

        <p className="mt-6 text-center text-xs text-muted">
          Edits are saved to <code className="text-accent">data/db.json</code> via json-server.
          Commit &amp; push to update the live site.
        </p>
      </div>
    </div>
  );
}
