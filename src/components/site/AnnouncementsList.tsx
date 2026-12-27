import { useData, type Announcement } from "@/lib/store";
import { announcementBody, announcementTitle, authorName, useLang } from "@/lib/i18n";

export function AnnouncementsList() {
  const { announcements } = useData();
  const { t } = useLang();
  const grads = announcements.filter((a) => a.kind === "graduation");
  const general = announcements.filter((a) => a.kind === "general");
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="rounded-2xl border border-border bg-card/50 p-7">
        <h3 className="font-display text-2xl text-primary">{t("ann.graduations")}</h3>
        <div className="my-3 h-px bg-border" />
        {grads.length === 0 ? (
          <p data-testid="no-graduates" className="text-muted-foreground">
            {t("ann.noGraduates")}
          </p>
        ) : (
          <ul className="space-y-4">
            {grads.map((a) => (
              <Item key={a.id} {...a} />
            ))}
          </ul>
        )}
      </div>
      <div className="rounded-2xl border border-border bg-card/50 p-7">
        <h3 className="font-display text-2xl text-primary">{t("ann.news")}</h3>
        <div className="my-3 h-px bg-border" />
        {general.length === 0 ? (
          <p className="text-muted-foreground">{t("ann.noNews")}</p>
        ) : (
          <ul className="space-y-4">
            {general.map((a) => (
              <Item key={a.id} {...a} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function Item(a: Announcement) {
  const { lang } = useLang();
  return (
    <li>
      <p className="font-semibold text-foreground">{announcementTitle(a, lang)}</p>
      <p className="text-sm text-muted-foreground">{announcementBody(a, lang)}</p>
      <p className="mt-1 text-sm text-primary/80">
        {a.date}, {authorName(a.author, lang)}
      </p>
    </li>
  );
}
