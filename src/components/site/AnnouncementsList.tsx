import { NO_GRADUATES, useData } from "@/lib/store";

export function AnnouncementsList() {
  const { announcements } = useData();
  const grads = announcements.filter((a) => a.kind === "graduation");
  const general = announcements.filter((a) => a.kind === "general");
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="border border-border p-6">
        <h3 className="font-display text-2xl text-primary">Graduations</h3>
        <div className="my-3 h-px bg-border" />
        {grads.length === 0 ? (
          <p data-testid="no-graduates" className="text-muted-foreground">{NO_GRADUATES}</p>
        ) : (
          <ul className="space-y-4">{grads.map((a) => <Item key={a.id} {...a} />)}</ul>
        )}
      </div>
      <div className="border border-border p-6">
        <h3 className="font-display text-2xl text-primary">News</h3>
        <div className="my-3 h-px bg-border" />
        {general.length === 0 ? <p className="text-muted-foreground">No news yet.</p> : <ul className="space-y-4">{general.map((a) => <Item key={a.id} {...a} />)}</ul>}
      </div>
    </div>
  );
}

function Item({ title, body, date, author }: { title: string; body: string; date: string; author: string }) {
  return (
    <li>
      <p className="font-semibold text-foreground">{title}</p>
      <p className="text-sm text-muted-foreground">{body}</p>
      <p className="mt-1 text-xs uppercase tracking-widest text-primary/80">{date} · {author}</p>
    </li>
  );
}
