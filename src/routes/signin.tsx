import { createFileRoute, Link, Navigate, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, btn, field, meta } from "@/components/site/Layout";
import { signIn, useCurrentUser } from "@/lib/store";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/signin")({
  head: () => meta("Sign in — Biiftu Music Center", "Sign in as a student, teacher or admin."),
  component: SignIn,
});

function SignIn() {
  const nav = useNavigate();
  const currentUser = useCurrentUser();
  const { t } = useLang();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  // Already signed in? Go to the dashboard, don't show the form again.
  if (currentUser) return <Navigate to="/dashboard" />;
  const go = (e: string, p: string) => {
    if (signIn(e, p)) void nav({ to: "/dashboard" });
    else setError(t("signin.wrong"));
  };
  return (
    <>
      <PageHero eyebrow={t("signin.eyebrow")} title={t("signin.title")} />
      <section className="mx-auto max-w-lg px-4 py-16">
        <form
          className="space-y-3 border border-border p-6"
          onSubmit={(e) => {
            e.preventDefault();
            go(email, password);
          }}
        >
          <label className="block text-xs text-primary">
            {t("form.email")}
            <input
              type="email"
              autoComplete="email"
              required
              className={`${field} mt-1`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="block text-xs text-primary">
            {t("form.password")}
            <input
              type="password"
              autoComplete="current-password"
              required
              className={`${field} mt-1`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button className={btn}>{t("nav.signIn")}</button>
          <p className="text-sm text-muted-foreground">
            {t("signin.newStudent")}{" "}
            <Link to="/register" search={{}} className="text-primary underline">
              {t("signin.registerHere")}
            </Link>
          </p>
        </form>
      </section>
    </>
  );
}
