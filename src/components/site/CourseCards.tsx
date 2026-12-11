import { Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { useData } from "@/lib/store";
import { courseName, coursePrice, useLang } from "@/lib/i18n";
import { Icon } from "./Icon";

export function CourseCards({ showPrice = true }: { showPrice?: boolean }) {
  const { courses } = useData();
  const { lang, t } = useLang();
  return (
    <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((c, i) => (
        <div key={c.id} data-reveal style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as CSSProperties} className={`course-card flex flex-col overflow-hidden bg-background ${i === courses.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}>
          {c.image && (
            <div className="h-40 overflow-hidden"><img src={c.image} alt="" className="h-full w-full object-cover" loading="lazy" /></div>
          )}
          <div className="flex flex-1 flex-col p-7">
            <Icon name={c.icon} className="course-icon h-10 w-10" />
            <h3 className="mt-4 font-display text-2xl">{courseName(c, lang)}</h3>
            {c.status === "soon" ? (
              <span className="mt-3 w-fit border border-primary/60 px-2 py-0.5 text-xs uppercase tracking-widest text-primary">{t("courses.comingSoon")}</span>
            ) : showPrice ? (
              <p className="mt-3 text-sm text-muted-foreground">{coursePrice(c, lang)}</p>
            ) : null}
            {c.status === "open" && (
              <Link to="/register" search={{ course: c.id }} className="mt-auto pt-5 text-xs uppercase tracking-[0.2em] text-primary hover:underline">
                {c.id === "rental" ? t("courses.enquire") : t("courses.register")}
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
