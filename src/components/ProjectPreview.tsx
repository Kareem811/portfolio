"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "./providers";
import { ui, t } from "@/lib/i18n";
import { ExternalLinkIcon } from "./icons";

/**
 * A browser-chrome framed live preview of a project.
 * The <iframe> only mounts once it scrolls into view, so the page doesn't try
 * to load every project site at once. Falls back gracefully when no URL exists
 * or when the target site refuses to be embedded.
 */
export function ProjectPreview({ url, title }: { url: string; title: string }) {
  const { locale } = useApp();
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !url) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [url]);

  const host = url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "";

  return (
    <div
      ref={ref}
      className="card group/preview overflow-hidden shadow-xl shadow-black/5 transition-transform duration-300 hover:-translate-y-1"
    >
      {/* Browser chrome bar */}
      <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
          <span className="h-3 w-3 rounded-full bg-green-400/80" />
        </span>
        <div className="mx-auto flex max-w-[70%] items-center gap-1.5 truncate rounded-md bg-background px-3 py-1 text-xs text-muted">
          <span className="text-accent">🔒</span>
          <span className="truncate" dir="ltr">{host || "—"}</span>
        </div>
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(ui.project.openNewTab, locale)}
            title={t(ui.project.openNewTab, locale)}
            className="text-muted transition-colors hover:text-accent"
          >
            <ExternalLinkIcon width={16} height={16} />
          </a>
        ) : null}
      </div>

      {/* Viewport */}
      <div className="relative aspect-[4/3] w-full bg-background sm:aspect-[16/10]">
        {url ? (
          <>
            {inView ? (
              <iframe
                src={url}
                title={`${title} — ${t(ui.project.livePreview, locale)}`}
                loading="lazy"
                onLoad={() => setLoaded(true)}
                className="h-full w-full border-0"
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                referrerPolicy="no-referrer"
              />
            ) : null}
            {!loaded ? (
              <div className="absolute inset-0 grid place-items-center bg-surface">
                <div className="flex flex-col items-center gap-3 text-muted">
                  <span className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent" />
                  <span className="text-sm">{t(ui.project.loadingPreview, locale)}</span>
                </div>
              </div>
            ) : null}
          </>
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-surface px-6 text-center">
            <p className="max-w-xs text-sm text-muted">{t(ui.project.noPreview, locale)}</p>
          </div>
        )}
      </div>
    </div>
  );
}
