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
  head: () => meta("Biiftu Music Center — Dembi Dollo", "Music lessons, training and instrument rental in Dembi Dollo, Oromia, Ethiopia."),
  component: Index,
});

function Index() {
  const { t } = useLang();
  const { heroImage } = usePalette();
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]:not(.is-visible)");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-visible")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return (
    <>
      <section id="top" className="bg-hero relative scroll-mt-20 overflow-hidden border-b border-border px-4 py-20 text-center sm:py-28">
        <img src={heroImage} onError={(e) => { if (!e.currentTarget.src.endsWith("/images/hero-studio.jpg")) e.currentTarget.src = "/images/hero-studio.jpg"; }} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="hero-tint absolute inset-0" aria-hidden="true" />
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-sweep" aria-hidden="true" />
        <LogoMark priority className="logo-float relative mx-auto h-64 w-64 sm:h-80 sm:w-80" />
        <h1 className="hero-rise relative mt-6 font-display text-4xl font-semibold tracking-[0.2em] text-primary sm:text-6xl">BIIFTU MUSIC CENTER</h1>
        <p className="hero-rise relative mx-auto mt-4 max-w-xl text-white/85" style={{ animationDelay: "0.15s" }}>{t("hero.subtitle")}</p>
        <div className="hero-rise relative mt-8 flex flex-wrap justify-center gap-3" style={{ animationDelay: "0.3s" }}>
          <Link to="/" hash="courses" className={btn}>{t("hero.seeCourses")}</Link>
          <Link to="/register" search={{}} className={btnOutline}>{t("hero.registerNow")}</Link>
        </div>
      </section>

      <section id="about" data-reveal className="mx-auto grid max-w-6xl scroll-mt-20 items-center gap-10 px-4 py-20 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-primary">{t("about.eyebrow")}</p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl">{t("about.title")}</h2>
          <div className="mt-4 h-px w-16 bg-primary" />
          <p className="mt-6 text-muted-foreground">{t("about.p1")}</p>
          <p className="mt-3 text-muted-foreground">{t("about.p2")}</p>
          <p className="mt-3 text-muted-foreground">{t("about.p3")}</p>
        </div>
        <div>
          <img src="/images/about-teacher-student.jpg" alt={t("about.imageAlt")} className="w-full border border-border object-cover" loading="lazy" />
        </div>
      </section>

      <section data-reveal className="border-y border-border px-4 py-20 text-center">
        <p className="font-display text-5xl text-primary">“</p>
        <blockquote className="mx-auto max-w-3xl font-display text-2xl italic text-foreground sm:text-4xl">{t("quote.text")}</blockquote>
        <p className="mt-4 text-xs uppercase tracking-[0.3em] text-primary">— Hans Christian Andersen</p>
      </section>

      <section id="courses" className="scroll-mt-20 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle eyebrow={t("courses.eyebrow")} title={t("courses.title")} />
          <CourseCards />
        </div>
      </section>

      <section id="announcements" data-reveal className="scroll-mt-20 border-t border-border px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle eyebrow={t("ann.eyebrow")} title={t("ann.title")} />
          <AnnouncementsList />
        </div>
      </section>

      <section data-reveal className="bg-hero border-t border-border px-4 py-24 text-center">
        <h2 className="font-display text-4xl sm:text-6xl">{t("sound.title")}</h2>
        <div className="mx-auto mt-4 h-px w-24 bg-primary" />
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">{t("sound.body")}</p>
        <Link to="/" hash="contact" className={`${btn} mt-8`}>{t("sound.contactUs")}</Link>
      </section>

      <Contact />
    </>
  );
}

function Contact() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border px-4 py-20">
      <SectionTitle eyebrow={t("contact.eyebrow")} title={t("contact.title")} />
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <div className="flex gap-4"><Icon name="pin" /><div><p className="font-display text-xl">{t("contact.address")}</p><p className="text-muted-foreground">{t("location")}</p></div></div>
          <div className="flex gap-4"><Icon name="calendar" /><div><p className="font-display text-xl">{t("contact.open")}</p><p className="text-muted-foreground">{t("contact.hours")}</p></div></div>
        </div>
        {sent ? (
          <div className="border border-primary p-6"><p className="font-display text-2xl text-primary">{t("contact.thanks")}</p><p className="mt-2 text-muted-foreground">{t("contact.demoNote")}</p></div>
        ) : (
          <form className="space-y-3 border border-border p-6" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <input required className={field} placeholder={t("contact.yourName")} aria-label={t("contact.yourName")} />
            <input className={field} placeholder={t("contact.phoneOrEmail")} aria-label={t("contact.phoneOrEmail")} />
            <textarea required rows={4} className={field} placeholder={t("contact.yourMessage")} aria-label={t("contact.yourMessage")} />
            <button className={btn}>{t("contact.send")}</button>
          </form>
        )}
      </div>
    </section>
  );
}
