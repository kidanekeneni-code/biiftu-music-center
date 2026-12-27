import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Icon } from "@/components/site/Icon";
import { LogoMark } from "@/components/site/Logo";
import { SectionTitle, btn, btnOutline, field, meta } from "@/components/site/Layout";
import { CourseCards } from "@/components/site/CourseCards";
import { AnnouncementsList } from "@/components/site/AnnouncementsList";
import { useLang } from "@/lib/i18n";
import { usePalette } from "@/lib/palette";

export const Route = createFileRoute("/")({
  head: () =>
    meta(
      "Biiftu Music Center — Dembi Dollo",
      "Music lessons, training and instrument rental in Dembi Dollo, Oromia, Ethiopia.",
    ),
  component: Index,
});

function Index() {
  const { t } = useLang();
  const { heroImage } = usePalette();
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return (
    <>
      {/* Hallmark Darkroom-amber, adapted: warm black, one amber light,
          photograph printed large, type carries the rest. Keneni's glow
          and motion kept. */}
      <section
        id="top"
        className="relative flex min-h-[calc(100svh-4.5rem)] scroll-mt-20 items-center overflow-hidden border-b border-border"
      >
        <img
          src={heroImage}
          onError={(e) => {
            if (!e.currentTarget.src.endsWith("/images/hero-studio.jpg"))
              e.currentTarget.src = "/images/hero-studio.jpg";
          }}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[72%_center] opacity-90"
        />
        <div className="hero-tint absolute inset-0" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-r from-background via-background/82 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-background/30"
          aria-hidden="true"
        />
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-sweep" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-16">
          <LogoMark priority className="logo-float h-36 w-36 sm:h-44 sm:w-44" />
          <h1 className="hero-rise mt-2 max-w-2xl font-display text-6xl font-semibold leading-[0.95] text-foreground sm:text-8xl">
            Biiftu Music Center
          </h1>
          <p
            className="hero-rise mt-5 max-w-xl text-lg text-foreground/85"
            style={{ animationDelay: "0.15s" }}
          >
            {t("hero.subtitle")}
          </p>
          <p
            className="hero-rise mt-5 max-w-xl border-l-2 border-primary pl-4 text-base font-medium text-primary"
            style={{ animationDelay: "0.25s" }}
          >
            {t("hero.fact")}
          </p>
          <div
            className="hero-rise mt-9 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "0.35s" }}
          >
            <Link to="/register" search={{}} className={`${btn} px-7 py-3.5 text-base`}>
              {t("hero.registerNow")}
            </Link>
            <Link
              to="/"
              hash="courses"
              className="text-base font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-8 hover:text-primary"
            >
              {t("hero.seeCourses")}
            </Link>
          </div>
        </div>
      </section>

      <section
        id="about"
        data-reveal
        className="mx-auto grid max-w-6xl scroll-mt-20 items-center gap-12 px-4 py-24 md:grid-cols-[1.05fr_0.95fr]"
      >
        <div>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] sm:text-6xl">
            {t("about.title")}
          </h2>
          <div className="mt-6 h-px w-24 bg-primary shadow-[0_0_12px_var(--primary)]" />
          <p className="mt-7 text-lg text-muted-foreground">{t("about.p1")}</p>
          <p className="mt-4 text-muted-foreground">{t("about.p2")}</p>
          <p className="mt-4 text-muted-foreground">{t("about.p3")}</p>
          <figure className="mt-10 border-l-2 border-primary pl-5">
            <blockquote className="font-display text-2xl italic leading-snug text-foreground">
              {t("quote.text")}
            </blockquote>
            <figcaption className="mt-2 text-sm text-primary">Hans Christian Andersen</figcaption>
          </figure>
        </div>
        <div className="relative">
          <div
            className="absolute -inset-3 rounded-3xl bg-primary/15 blur-2xl"
            aria-hidden="true"
          />
          <img
            src="/images/about-teacher-student.jpg"
            alt={t("about.imageAlt")}
            className="relative aspect-[4/5] w-full rounded-2xl border border-border object-cover"
            loading="lazy"
          />
        </div>
      </section>

      <section id="courses" className="scroll-mt-20 border-t border-border px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <SectionTitle title={t("courses.title")} />
          <CourseCards />
        </div>
      </section>

      <section
        id="announcements"
        data-reveal
        className="scroll-mt-20 border-t border-border px-4 py-24"
      >
        <div className="mx-auto max-w-6xl">
          <SectionTitle title={t("ann.title")} />
          <AnnouncementsList />
        </div>
      </section>

      <section data-reveal className="relative overflow-hidden border-t border-border">
        <img
          src="/images/rental-equipment.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
          loading="lazy"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20"
          aria-hidden="true"
        />
        <div className="hero-aurora" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-28">
          <h2 className="max-w-2xl font-display text-5xl font-semibold leading-[1.02] sm:text-7xl">
            {t("sound.title")}
          </h2>
          <p className="mt-6 max-w-xl text-lg text-foreground/85">{t("sound.body")}</p>
          <Link to="/" hash="contact" className={`${btn} mt-9 px-7 py-3.5 text-base`}>
            {t("sound.contactUs")}
          </Link>
        </div>
      </section>

      <Contact />
    </>
  );
}

function Contact() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-5xl font-semibold leading-[1.02] sm:text-7xl">
          {t("location")}
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div className="space-y-8">
            <div className="flex gap-4">
              <Icon name="pin" />
              <div>
                <p className="font-display text-2xl font-semibold">{t("contact.address")}</p>
                <p className="mt-1 text-muted-foreground">{t("location")}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Icon name="calendar" />
              <div>
                <p className="font-display text-2xl font-semibold">{t("contact.open")}</p>
                <p className="mt-1 text-muted-foreground">{t("contact.hours")}</p>
              </div>
            </div>
            <p className="border-l-2 border-primary pl-4 font-medium text-primary">
              {t("hero.fact")}
            </p>
          </div>
          {sent ? (
            <div className="rounded-2xl border border-primary p-7">
              <p className="font-display text-3xl font-semibold text-primary">
                {t("contact.thanks")}
              </p>
              <p className="mt-2 text-muted-foreground">{t("contact.demoNote")}</p>
            </div>
          ) : (
            <form
              className="space-y-4 rounded-2xl border border-border bg-card/50 p-7"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <label className="block text-sm font-medium">
                {t("contact.yourName")}
                <input
                  autoComplete="name"
                  required
                  className={`${field} mt-1.5`}
                  aria-label={t("contact.yourName")}
                />
              </label>
              <label className="block text-sm font-medium">
                {t("contact.phoneOrEmail")}
                <input
                  autoComplete="email"
                  className={`${field} mt-1.5`}
                  aria-label={t("contact.phoneOrEmail")}
                />
              </label>
              <label className="block text-sm font-medium">
                {t("contact.yourMessage")}
                <textarea
                  required
                  rows={4}
                  className={`${field} mt-1.5`}
                  aria-label={t("contact.yourMessage")}
                />
              </label>
              <button className={`${btn} px-7 py-3 text-base`}>{t("contact.send")}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
