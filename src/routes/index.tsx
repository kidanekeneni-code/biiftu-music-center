import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Icon } from "@/components/site/Icon";
import { LogoMark } from "@/components/site/Logo";
import { SectionTitle, btn, btnOutline, field, meta } from "@/components/site/Layout";
import { CourseCards } from "@/components/site/CourseCards";
import { AnnouncementsList } from "@/components/site/AnnouncementsList";

export const Route = createFileRoute("/")({
  head: () => meta("Biiftu Music Center — Dembi Dollo", "Music lessons, training and instrument rental in Dembi Dollo, Oromia, Ethiopia."),
  component: Index,
});

function Index() {
  return (
    <>
      <section id="top" className="bg-hero relative scroll-mt-20 overflow-hidden border-b border-border px-4 py-20 text-center sm:py-28">
        <img src="/images/hero-studio.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <LogoMark priority className="relative mx-auto h-64 w-64 sm:h-80 sm:w-80" />
        <h1 className="relative mt-6 font-display text-4xl font-semibold tracking-[0.2em] text-primary sm:text-6xl">BIIFTU MUSIC CENTER</h1>
        <p className="relative mx-auto mt-4 max-w-xl text-white/85">Music and training centre in Dembi Dollo, Oromia, Ethiopia. Learn, practise and make quality sound.</p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" hash="courses" className={btn}>See courses</Link>
          <Link to="/register" search={{}} className={btnOutline}>Register now</Link>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-6xl scroll-mt-20 items-center gap-10 px-4 py-20 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-primary">About us</p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl">A home for music in Dembi Dollo</h2>
          <div className="mt-4 h-px w-16 bg-primary" />
          <p className="mt-6 text-muted-foreground">Biiftu means “sun”. We want music to shine in our town. We teach keyboard, guitar, voice and music arrangement, and we rent sound equipment for your events.</p>
          <p className="mt-3 text-muted-foreground">This is our first round of students. Our teachers help every student step by step.</p>
          <p className="mt-3 text-muted-foreground">We teach keyboard, guitar, vocal training and mixer / music arrangement. We also rent instruments and sound equipment. Saxophone and English language classes are coming soon.</p>
        </div>
        <div>
          <img src="/images/about-teacher-student.jpg" alt="A teacher and student making music together at Biiftu Music Center" className="w-full border border-border object-cover" loading="lazy" />
        </div>
      </section>

      <section className="border-y border-border px-4 py-20 text-center">
        <p className="font-display text-5xl text-primary">“</p>
        <blockquote className="mx-auto max-w-3xl font-display text-2xl italic text-foreground sm:text-4xl">Where words fail, music speaks.</blockquote>
        <p className="mt-4 text-xs uppercase tracking-[0.3em] text-primary">— Hans Christian Andersen</p>
      </section>

      <section id="courses" className="scroll-mt-20 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle eyebrow="What we offer" title="Our Services" />
          <CourseCards />
        </div>
      </section>

      <section id="announcements" className="scroll-mt-20 border-t border-border px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle eyebrow="Latest" title="Announcements" />
          <AnnouncementsList />
        </div>
      </section>

      <section className="bg-hero border-t border-border px-4 py-24 text-center">
        <h2 className="font-display text-4xl sm:text-6xl">Need Quality Sound?</h2>
        <div className="mx-auto mt-4 h-px w-24 bg-primary" />
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">Rent our full sound package for your wedding, church or event. Full day 6,000 ETB, afternoon only 3,500 ETB.</p>
        <Link to="/" hash="contact" className={`${btn} mt-8`}>Contact us</Link>
      </section>

      <Contact />
    </>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border px-4 py-20">
      <SectionTitle eyebrow="Contact" title="Get in Touch" />
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <div className="flex gap-4"><Icon name="pin" /><div><p className="font-display text-xl">Address</p><p className="text-muted-foreground">Dembi Dollo, Oromia, Ethiopia</p></div></div>
          <div className="flex gap-4"><Icon name="calendar" /><div><p className="font-display text-xl">Open</p><p className="text-muted-foreground">Monday – Saturday</p></div></div>
        </div>
        {sent ? (
          <div className="border border-primary p-6"><p className="font-display text-2xl text-primary">Thank you!</p><p className="mt-2 text-muted-foreground">This is a demo form. Please also visit us at the centre.</p></div>
        ) : (
          <form className="space-y-3 border border-border p-6" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <input required className={field} placeholder="Your name" aria-label="Your name" />
            <input className={field} placeholder="Phone or email" aria-label="Phone or email" />
            <textarea required rows={4} className={field} placeholder="Your message" aria-label="Your message" />
            <button className={btn}>Send</button>
          </form>
        )}
      </div>
    </section>
  );
}
