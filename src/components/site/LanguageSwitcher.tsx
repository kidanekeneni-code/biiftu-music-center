import { useEffect, useRef, useState } from "react";
import { LANGUAGES, useLang } from "@/lib/i18n";

/**
 * Language switcher for the top bar: Afaan Oromoo (default), አማርኛ, English.
 * Compact globe button so the header never overflows on a phone; the open
 * list shows the full language names.
 */
export function LanguageSwitcher() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0]!;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={boxRef} className="relative">
      <button
        type="button"
        aria-label={t("lang.label")}
        title={t("lang.label")}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="icon-btn"
        data-icon-btn="language"
      >
        <svg
          viewBox="0 0 24 24"
          className="lang-globe"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </svg>
        <span className="lang-code">{current.short}</span>
      </button>

      {open && (
        <div className="glass-panel stagger absolute right-0 top-full z-50 mt-2.5 w-48 overflow-hidden p-1.5">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              aria-pressed={lang === l.code}
              onClick={() => {
                setLang(l.code);
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-primary/10 ${lang === l.code ? "bg-primary/10 font-semibold text-primary" : "text-foreground/90"}`}
            >
              <span>{l.label}</span>
              {lang === l.code && <span aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
