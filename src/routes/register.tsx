import { createFileRoute, Navigate, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, btn, field, meta } from "@/components/site/Layout";
import { registerStudent, useCurrentUser, useData } from "@/lib/store";
import { courseName, coursePrice, useLang, type TKey } from "@/lib/i18n";

export const Route = createFileRoute("/register")({
  validateSearch: (s: Record<string, unknown>): { course?: string } =>
    typeof s["course"] === "string" ? { course: s["course"] } : {},
  head: () =>
    meta("Register — Biiftu Music Center", "Register as a student at Biiftu Music Center."),
  component: Register,
});

function Register() {
  const { course } = Route.useSearch();
  const { courses } = useData();
  const currentUser = useCurrentUser();
  const { lang, t } = useLang();
  const open = courses.filter((c) => c.status === "open");
  const soon = courses.filter((c) => c.status === "soon");
  // Only pre-select the course from the link if it is actually open.
  const initialCourse = open.some((c) => c.id === course) ? course : "";
  const nav = useNavigate();
  const [f, setF] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    courseId: initialCourse ?? "",
  });
  const [error, setError] = useState("");
  // Already signed in? Go to the dashboard, don't show the form again.
  if (currentUser) return <Navigate to="/dashboard" />;
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) =>
    setF({ ...f, [k]: e.target.value });
  return (
    <>
      <PageHero eyebrow={t("register.eyebrow")} title={t("register.title")} />
      <section className="mx-auto max-w-lg px-4 py-16">
        <form
          className="space-y-3 border border-border p-6"
          onSubmit={(e) => {
            e.preventDefault();
            const r = registerStudent(f);
            if (r.ok) void nav({ to: "/dashboard" });
            else setError(t(r.error as TKey));
          }}
        >
          <label className="block text-xs text-primary">
            {t("form.fullName")}
            <input
              autoComplete="name"
              required
              className={`${field} mt-1`}
              value={f.name}
              onChange={set("name")}
            />
          </label>
          <label className="block text-xs text-primary">
            {t("form.email")}
            <input
              type="email"
              autoComplete="email"
              required
              className={`${field} mt-1`}
              value={f.email}
              onChange={set("email")}
            />
          </label>
          <label className="block text-xs text-primary">
            {t("form.phone")}
            <input
              type="tel"
              autoComplete="tel"
              className={`${field} mt-1`}
              value={f.phone}
              onChange={set("phone")}
            />
          </label>
          <label className="block text-xs text-primary">
            {t("form.password")}
            <input
              type="password"
              autoComplete="new-password"
              required
              minLength={6}
              className={`${field} mt-1`}
              value={f.password}
              onChange={set("password")}
            />
          </label>
          <p className="text-xs text-muted-foreground">{t("error.password")}</p>
          <label className="block text-xs text-primary">
            {t("form.course")}
            <select
              required
              className={`${field} mt-1`}
              value={f.courseId}
              onChange={set("courseId")}
            >
              <option value="">{t("register.chooseCourse")}</option>
              {open.map((c) => (
                <option key={c.id} value={c.id}>
                  {courseName(c, lang)} — {coursePrice(c, lang)}
                </option>
              ))}
              {soon.map((c) => (
                <option key={c.id} value={c.id} disabled>
                  {courseName(c, lang)} — {t("courses.comingSoon")}
                </option>
              ))}
            </select>
          </label>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button className={btn}>{t("register.button")}</button>
        </form>
      </section>
    </>
  );
}
