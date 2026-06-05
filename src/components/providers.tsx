"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Locale } from "@/lib/types";

type Theme = "light" | "dark";

interface AppState {
  locale: Locale;
  theme: Theme;
  dir: "ltr" | "rtl";
  toggleLocale: () => void;
  toggleTheme: () => void;
  setLocale: (l: Locale) => void;
  setTheme: (t: Theme) => void;
}

const AppContext = createContext<AppState | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  // Read persisted prefs after mount (avoids hydration mismatch).
  useEffect(() => {
    const storedLocale = (localStorage.getItem("locale") as Locale) || "en";
    const storedTheme =
      (localStorage.getItem("theme") as Theme) ||
      (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    setLocaleState(storedLocale);
    setThemeState(storedTheme);
    setMounted(true);
  }, []);

  // Reflect state onto <html> and persist.
  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "ar" ? "rtl" : "ltr";
    root.classList.toggle("dark", theme === "dark");
    localStorage.setItem("locale", locale);
    localStorage.setItem("theme", theme);
  }, [locale, theme, mounted]);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);
  const setTheme = useCallback((tval: Theme) => setThemeState(tval), []);
  const toggleLocale = useCallback(
    () => setLocaleState((p) => (p === "en" ? "ar" : "en")),
    []
  );
  const toggleTheme = useCallback(
    () => setThemeState((p) => (p === "dark" ? "light" : "dark")),
    []
  );

  const value = useMemo<AppState>(
    () => ({
      locale,
      theme,
      dir: locale === "ar" ? "rtl" : "ltr",
      toggleLocale,
      toggleTheme,
      setLocale,
      setTheme,
    }),
    [locale, theme, toggleLocale, toggleTheme, setLocale, setTheme]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within <Providers>");
  return ctx;
}
