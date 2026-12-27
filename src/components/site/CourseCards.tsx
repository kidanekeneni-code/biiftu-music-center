import { Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { useData } from "@/lib/store";
import { courseName, coursePrice, useLang } from "@/lib/i18n";
import { Icon } from "./Icon";

export function CourseCards({ showPrice = true }: { showPrice?: boolean }) {
  const { courses } = useData();
  const { lang, t } = useLang();
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((c, i) => (
        <div
          key={c.id}
          data-reveal
          style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as CSSProperties}
          className={`course-card group flex flex-col overflow-hidden rounded-2xl border border-border bg-card/60 ${i === 0 ? "sm:col-span-2 lg:row-span-2" : ""} ${i === courses.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}
        >
          {c.image && (
            <div className={`${i === 0 ? "h-64 lg:h-80" : "h-40"} overflow-hidden`}>
              <img src={c.image} alt="" className="h-full w-full object-cover" loading="lazy" />
            </div>
          )}
          <div className="flex flex-1 flex-col p-7">
            <Icon name={c.icon} className="course-icon h-10 w-10" />
            <h3 className={`mt-4 font-display font-semibold ${i === 0 ? "text-4xl" : "text-2xl"}`}>
              {courseName(c, lang)}
            </h3>
            {c.status === "soon" ? (
              <span className="mt-3 w-fit rounded-full border border-primary/60 px-3 py-1 text-sm text-primary">
                {t("courses.comingSoon")}
              </span>
            ) : showPrice ? (
              <p className="mt-2 font-display text-xl text-primary">{coursePrice(c, lang)}</p>
            ) : null}
            {c.status === "open" && (
              <Link
                to="/register"
                search={{ course: c.id }}
                className="mt-auto w-fit pt-5 text-sm font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
              >
                {c.id === "rental" ? t("courses.enquire") : t("courses.register")}
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
