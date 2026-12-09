import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, btn, field, meta } from "@/components/site/Layout";
import { registerStudent, useData } from "@/lib/store";

export const Route = createFileRoute("/register")({
  validateSearch: (s: Record<string, unknown>): { course?: string } => (typeof s["course"] === "string" ? { course: s["course"] } : {}),
  head: () => meta("Register — Biiftu Music Center", "Register as a student at Biiftu Music Center."),
  component: Register,
});

function Register() {
  const { course } = Route.useSearch();
  const { courses } = useData();
  const open = courses.filter((c) => c.status === "open");
  const soon = courses.filter((c) => c.status === "soon");
  const nav = useNavigate();
  const [f, setF] = useState({ name: "", email: "", phone: "", password: "", courseId: course ?? "" });
  const [error, setError] = useState("");
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  return (
    <>
      <PageHero eyebrow="Join us" title="Student Registration" />
      <section className="mx-auto max-w-lg px-4 py-16">
        <form className="space-y-3 border border-border p-6" onSubmit={(e) => {
          e.preventDefault();
          const r = registerStudent(f);
          if (r.ok) void nav({ to: "/dashboard" }); else setError(r.error);
        }}>
          <label className="block text-xs uppercase tracking-widest text-primary">Full name<input required className={`${field} mt-1`} value={f.name} onChange={set("name")} /></label>
          <label className="block text-xs uppercase tracking-widest text-primary">Email<input type="email" required className={`${field} mt-1`} value={f.email} onChange={set("email")} /></label>
          <label className="block text-xs uppercase tracking-widest text-primary">Phone<input className={`${field} mt-1`} value={f.phone} onChange={set("phone")} /></label>
          <label className="block text-xs uppercase tracking-widest text-primary">Password<input type="password" required minLength={4} className={`${field} mt-1`} value={f.password} onChange={set("password")} /></label>
          <label className="block text-xs uppercase tracking-widest text-primary">Course
            <select required className={`${field} mt-1`} value={f.courseId} onChange={set("courseId")}>
              <option value="">Choose a course</option>
              {open.map((c) => <option key={c.id} value={c.id}>{c.name} — {c.price}</option>)}
              {soon.map((c) => <option key={c.id} value={c.id} disabled>{c.name} — Coming soon</option>)}
            </select>
          </label>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button className={btn}>Register</button>
        </form>
      </section>
    </>
  );
}
