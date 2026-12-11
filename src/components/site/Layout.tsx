import { Link } from "@tanstack/react-router";
import { useState, type CSSProperties, type ReactNode } from "react";
import { LogoMark } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { NotificationBell } from "./NotificationBell";
import { ThemeToggle } from "./ThemeToggle";
import { ThemePickerList, ThemeSettingsButton } from "./ThemePicker";
import { signOut, useCurrentUser } from "@/lib/store";
import { useLang, type TKey } from "@/lib/i18n";

const nav: { hash: string; labelKey: TKey }[] = [
  { hash: "top", labelKey: "nav.home" },
  { hash: "about", labelKey: "nav.about" },
  { hash: "courses", labelKey: "nav.courses" },
  { hash: "announcements", labelKey: "nav.announcements" },
  { hash: "contact", labelKey: "nav.contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const user = useCurrentUser();
  const { t } = useLang();
  return (
    <header className="site-header sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-2">
          <LogoMark className="h-10 w-10 shrink-0" />
          <span className="hidden truncate font-display text-lg font-semibold tracking-widest text-primary min-[420px]:block lg:hidden min-[1400px]:block">BIIFTU</span>
        </Link>
        <nav className="hidden items-center gap-4 lg:flex xl:gap-6">
          {nav.map((n) => (
            <Link key={n.hash} to="/" hash={n.hash} className="relative whitespace-nowrap py-1 text-xs uppercase tracking-[0.12em] text-foreground/80 transition-colors duration-300 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:shadow-[0_0_8px_var(--primary)] after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100 xl:tracking-[0.2em]">
              {t(n.labelKey)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher />
          <ThemeSettingsButton />
          <ThemeToggle />
          {user ? (
            <>
              <NotificationBell />
              <Link to="/dashboard" className="hidden rounded-xl border border-primary px-3.5 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_color-mix(in_oklch,var(--primary)_35%,transparent)] text-xs uppercase tracking-widest text-primary hover:bg-primary hover:text-primary-foreground lg:block">{t("nav.dashboard")}</Link>
              <button onClick={signOut} className="hidden px-1 text-xs uppercase tracking-widest text-muted-foreground transition-colors duration-300 hover:text-primary lg:block">{t("nav.signOut")}</button>
            </>
          ) : (
            <>
              <Link to="/register" search={{}} className="hidden rounded-xl bg-primary px-3.5 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_color-mix(in_oklch,var(--primary)_40%,transparent)] text-xs uppercase tracking-widest text-primary-foreground hover:bg-primary/85 lg:block">{t("nav.register")}</Link>
              <Link to="/signin" className="hidden rounded-xl border border-primary px-3.5 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_color-mix(in_oklch,var(--primary)_35%,transparent)] text-xs uppercase tracking-widest text-primary hover:bg-primary hover:text-primary-foreground lg:block">{t("nav.signIn")}</Link>
            </>
          )}
          <button type="button" aria-label={t("nav.menu")} aria-expanded={open} onClick={() => setOpen(!open)} className="icon-btn lg:hidden" data-icon-btn="menu">
            <span className="burger" aria-hidden="true"><span /><span /><span /></span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-menu border-t border-border bg-background/90 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="menu-item mb-3 grid grid-cols-2 gap-2 border-b border-border pb-4" style={{ "--i": 0 } as CSSProperties}>
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setOpen(false)} className="rounded-xl bg-primary px-3 py-2.5 transition-all duration-300 active:scale-95 text-center text-xs font-semibold uppercase tracking-widest text-primary-foreground hover:bg-primary/85">{t("nav.dashboard")}</Link>
                <button onClick={() => { signOut(); setOpen(false); }} className="rounded-xl border border-primary px-3 py-2.5 transition-all duration-300 active:scale-95 text-center text-xs font-semibold uppercase tracking-widest text-primary hover:bg-primary hover:text-primary-foreground">{t("nav.signOut")}</button>
              </>
            ) : (
              <>
                <Link to="/register" search={{}} onClick={() => setOpen(false)} className="rounded-xl bg-primary px-3 py-2.5 transition-all duration-300 active:scale-95 text-center text-xs font-semibold uppercase tracking-widest text-primary-foreground hover:bg-primary/85">{t("nav.register")}</Link>
                <Link to="/signin" onClick={() => setOpen(false)} className="rounded-xl border border-primary px-3 py-2.5 transition-all duration-300 active:scale-95 text-center text-xs font-semibold uppercase tracking-widest text-primary hover:bg-primary hover:text-primary-foreground">{t("nav.signIn")}</Link>
              </>
            )}
          </div>
          {nav.map((n, i) => (
            <Link key={n.hash} to="/" hash={n.hash} onClick={() => setOpen(false)} style={{ "--i": i + 1 } as CSSProperties} className="menu-item block rounded-lg px-2 py-2.5 text-sm uppercase tracking-[0.2em] text-foreground/90 transition-colors duration-300 hover:bg-primary/10 hover:text-primary">{t(n.labelKey)}</Link>
          ))}
          <div className="menu-item mt-3 border-t border-border pt-4" style={{ "--i": nav.length + 1 } as CSSProperties}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t("palette.title")}</p>
            <ThemePickerList />
          </div>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  const { t } = useLang();
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-12 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border">
        <div className="flex items-start gap-3 sm:pr-8">
          <LogoMark className="h-14 w-14 shrink-0" />
          <div>
            <p className="font-display text-xl tracking-widest text-primary">BIIFTU MUSIC CENTER</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("footer.centre")}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("footer.tagline")}</p>
          </div>
        </div>
        <div className="text-sm text-muted-foreground sm:px-8">
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-primary">{t("footer.visitUs")}</p>
          <p>{t("location")}</p>
          <p className="mt-1">{t("footer.openHours")}</p>
        </div>
        <div className="flex flex-col gap-1 text-sm sm:pl-8">
          <p className="mb-1 text-xs uppercase tracking-[0.2em] text-primary">{t("footer.pages")}</p>
          {nav.map((n) => <Link key={n.hash} to="/" hash={n.hash} className="text-muted-foreground hover:text-primary">{t(n.labelKey)}</Link>)}
          <Link to="/register" search={{}} className="text-muted-foreground hover:text-primary">{t("nav.register")}</Link>
          <Link to="/signin" className="text-muted-foreground hover:text-primary">{t("nav.signIn")}</Link>
        </div>
      </div>
      <p className="border-t border-border py-4 text-center text-xs text-muted-foreground">{t("footer.rights")}</p>
    </footer>
  );
}

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="bg-hero border-b border-border px-4 py-16 text-center sm:py-20">
      <p className="text-xs uppercase tracking-[0.35em] text-primary">{eyebrow}</p>
      <h1 className="mt-3 font-display text-4xl text-foreground sm:text-6xl">{title}</h1>
      <div className="mx-auto mt-4 h-px w-24 bg-primary" />
      {children && <div className="mx-auto mt-5 max-w-2xl text-muted-foreground">{children}</div>}
    </section>
  );
}

export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10 text-center">
      <p className="text-xs uppercase tracking-[0.35em] text-primary">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl sm:text-5xl">{title}</h2>
      <div className="mx-auto mt-4 h-px w-16 bg-primary" />
    </div>
  );
}

export const field = "w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-hidden";
export const btn = "inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/85 hover:shadow-[0_8px_26px_color-mix(in_oklch,var(--primary)_40%,transparent)] active:scale-95 disabled:opacity-50";
export const btnOutline = "inline-flex items-center justify-center rounded-xl border border-primary bg-background/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_8px_26px_color-mix(in_oklch,var(--primary)_35%,transparent)] active:scale-95";

export function meta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
