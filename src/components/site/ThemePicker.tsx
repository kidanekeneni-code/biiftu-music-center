import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { PALETTES, usePalette } from "@/lib/palette";

/** Palette list with swatches + check mark. Used inside the mobile menu
 *  and inside the desktop settings dropdown — never crowding the top bar. */
export function ThemePickerList({ onPick }: { onPick?: () => void }) {
  const { t } = useLang();
  const { palette, setPalette } = usePalette();
  return (
    <div role="radiogroup" aria-label={t("palette.title")} className="stagger grid gap-1.5">
      {PALETTES.map((p) => {
        const active = p.id === palette;
        return (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={active}
            data-palette-option={p.id}
            onClick={() => {
              setPalette(p.id);
              onPick?.();
            }}
            className={`flex items-center gap-3 rounded-xl border px-3 py-2 text-left text-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_18px_color-mix(in_oklch,var(--primary)_30%,transparent)] ${active ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:border-primary hover:text-foreground"}`}
          >
            <span
              className="flex shrink-0 overflow-hidden rounded-full border border-border"
              aria-hidden="true"
            >
              {p.swatches.map((c) => (
                <span key={c} className="h-5 w-3.5" style={{ backgroundColor: c }} />
              ))}
            </span>
            <span className="flex-1">{t(p.nameKey)}</span>
            {active && (
              <span aria-hidden="true" className="font-bold text-primary">
                ✓
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/** Desktop settings button: one small palette icon opening the picker panel. */
export function ThemeSettingsButton() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <div ref={ref} className="relative hidden lg:block">
      <button
        type="button"
        aria-label={t("palette.title")}
        title={t("palette.title")}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="icon-btn"
        data-icon-btn="palette"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.9 2-2 0-.6-.2-1-.6-1.4-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.9-1.8H17a4.5 4.5 0 0 0 4.5-4.5C21.5 6 17.2 3 12 3z" />
          <circle cx="7.5" cy="10.5" r="1" fill="currentColor" />
          <circle cx="12" cy="7.5" r="1" fill="currentColor" />
          <circle cx="16.5" cy="10.5" r="1" fill="currentColor" />
        </svg>
      </button>
      {open && (
        <div className="glass-panel absolute right-0 top-full z-50 mt-2.5 w-72 p-3">
          <p className="mb-2 text-xs font-semibold text-primary">{t("palette.title")}</p>
          <ThemePickerList onPick={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}
