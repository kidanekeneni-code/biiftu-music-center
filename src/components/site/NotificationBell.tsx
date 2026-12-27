import { useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  clearNotifications,
  deleteNotification,
  markAllNotificationsRead,
  markNotificationRead,
  unreadCount,
  useCurrentUser,
  useData,
} from "@/lib/store";
import { notificationText, useLang } from "@/lib/i18n";

/**
 * Notification bell. It only renders for a signed-in user — signed-out visitors
 * never see it, not on the landing page and nowhere else.
 * Rules (same as mange-dealer): opening the list does NOT clear the count;
 * only opening a notification, or "Mark all as read", marks it read.
 * Badge shows the unread count, "9+" for 10 or more, and hides at 0.
 */
export function NotificationBell() {
  const user = useCurrentUser();
  const data = useData();
  const nav = useNavigate();
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!user) return null;

  const mine = data.notifications
    .filter((n) => n.userId === user.id)
    .sort((a, b) => b.createdAt - a.createdAt);
  const unread = unreadCount(user.id);
  const badge = unread > 9 ? "9+" : String(unread);

  const openOne = (id: string, target?: "dashboard" | "announcements") => {
    markNotificationRead(id);
    setOpen(false);
    if (target === "announcements") void nav({ to: "/", hash: "announcements" });
    else void nav({ to: "/dashboard" });
  };

  return (
    <div ref={boxRef} className="relative">
      <button
        type="button"
        aria-label={t("bell.title")}
        title={t("bell.title")}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`icon-btn ${unread > 0 ? "bell-unread" : ""}`}
        data-icon-btn="bell"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5m6 0v1a3 3 0 1 1-6 0v-1m6 0H9"
          />
        </svg>
        {unread > 0 && (
          <span
            key={unread}
            className="badge-pop absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold leading-none text-destructive-foreground shadow-[0_0_10px_color-mix(in_oklch,var(--destructive)_70%,transparent)]"
          >
            {badge}
          </span>
        )}
      </button>

      {open && (
        <div className="glass-panel absolute right-0 top-full z-50 mt-2.5 w-[calc(100vw-2rem)] max-w-sm overflow-hidden sm:w-96">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border px-4 py-3">
            <p className="text-xs font-semibold text-primary">{t("bell.title")}</p>
            <div className="flex gap-3">
              {unread > 0 && (
                <button
                  type="button"
                  onClick={() => markAllNotificationsRead(user.id)}
                  className="text-xs text-primary hover:underline"
                >
                  {t("bell.markAllRead")}
                </button>
              )}
              {mine.length > 0 && (
                <button
                  type="button"
                  onClick={() => clearNotifications(user.id)}
                  className="text-xs text-destructive hover:underline"
                >
                  {t("bell.clearAll")}
                </button>
              )}
            </div>
          </div>
          {mine.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-muted-foreground">{t("bell.empty")}</p>
          ) : (
            <ul className="stagger max-h-96 overflow-y-auto">
              {mine.map((n) => {
                const text = notificationText(n, data.courses, lang);
                return (
                  <li
                    key={n.id}
                    className={`border-b border-border/50 last:border-b-0 ${n.read ? "" : "bg-primary/5"}`}
                  >
                    <div className="flex items-start gap-2 px-4 py-3">
                      <button
                        type="button"
                        onClick={() => openOne(n.id, n.target)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <span className="flex items-center gap-2">
                          {!n.read && (
                            <span
                              className="h-2 w-2 shrink-0 rounded-full bg-primary"
                              aria-label={t("bell.unread")}
                            />
                          )}
                          <span
                            className={`truncate text-sm ${n.read ? "text-foreground/80" : "font-semibold text-foreground"}`}
                          >
                            {text.title}
                          </span>
                        </span>
                        <span className="mt-1 block text-sm text-muted-foreground">
                          {text.body}
                        </span>
                        <span className="mt-1 block text-xs text-muted-foreground">{n.date}</span>
                      </button>
                      <button
                        type="button"
                        aria-label={t("bell.deleteOne", { title: text.title })}
                        title={t("bell.delete")}
                        onClick={() => deleteNotification(n.id)}
                        className="shrink-0 rounded-sm px-1.5 py-0.5 text-lg leading-none text-muted-foreground hover:text-destructive"
                      >
                        ×
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
