import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";

export const THEME_KEY = "biiftu-theme";

export function ThemeToggle() {
  const [light, setLight] = useState(false);
  const { t } = useLang();
  useEffect(() => { setLight(document.documentElement.classList.contains("light")); }, []);
  const toggle = () => {
    const next = !light;
    setLight(next);
    const el = document.documentElement;
    el.classList.toggle("light", next);
    el.classList.toggle("dark", !next);
    try { localStorage.setItem(THEME_KEY, next ? "light" : "dark"); } catch { /* ignore */ }
  };
  return (
    <button type="button" onClick={toggle} aria-label={light ? t("theme.toDark") : t("theme.toBright")} title={light ? t("theme.dark") : t("theme.bright")} className="rounded-sm border border-primary/50 p-1.5 text-primary hover:bg-primary hover:text-primary-foreground">
      {light ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      )}
    </button>
  );
}
