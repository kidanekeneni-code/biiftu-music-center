import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { PageHero, btn, btnOutline, field, meta } from "@/components/site/Layout";
import { LogoMark } from "@/components/site/Logo";
import { AnnouncementsList } from "@/components/site/AnnouncementsList";
import {
  postAnnouncement,
  resetDemo,
  seed,
  uid,
  update,
  useCurrentUser,
  useData,
  type Announcement,
  type Teacher,
  type User,
} from "@/lib/store";
import { usePalette } from "@/lib/palette";
import {
  courseDuration,
  courseName,
  courseNameById,
  coursePrice,
  dayName,
  planNote,
  useLang,
  type TKey,
} from "@/lib/i18n";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    ...meta("Dashboard — Biiftu Music Center", "Your Biiftu Music Center dashboard."),
    meta: [
      ...meta("Dashboard — Biiftu Music Center", "Your dashboard.").meta,
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Dashboard,
});

const todayStr = () => new Date().toISOString().slice(0, 10);

function Dashboard() {
  const user = useCurrentUser();
  const { t } = useLang();
  const { heroImage } = usePalette();
  // Not signed in? Go to Sign in — the dashboard is only for signed-in users.
  if (!user) return <Navigate to="/signin" />;
  return (
    <>
      <PageHero
        eyebrow={t("dash.eyebrow", { role: t(`role.${user.role}` as TKey) })}
        title={t("dash.welcome", { name: user.name })}
      />
      <div className="relative h-40 overflow-hidden border-b border-border sm:h-48">
        <img
          src={heroImage}
          onError={(e) => {
            if (!e.currentTarget.src.endsWith("/images/hero-studio.jpg"))
              e.currentTarget.src = "/images/hero-studio.jpg";
          }}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
        <div className="hero-tint absolute inset-0" aria-hidden="true" />
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="absolute inset-0 flex items-center px-4">
          <div className="mx-auto flex w-full max-w-6xl items-center gap-4">
            <LogoMark className="h-16 w-16 shrink-0 sm:h-20 sm:w-20" />
            <div>
              <p className="font-display text-2xl text-white">BIIFTU MUSIC CENTER</p>
              <p className="text-sm text-white/80">{t("location")}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-12">
        {user.role === "student" && <StudentView user={user} />}
        {user.role === "teacher" && <TeacherView user={user} />}
        {user.role === "admin" && <AdminView />}
      </div>
    </>
  );
}

function Tabs({
  tabs,
  children,
}: {
  tabs: { id: string; label: string }[];
  children: (t: string) => ReactNode;
}) {
  const [t, setT] = useState(tabs[0]?.id ?? "");
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2 border-b border-border pb-3">
        {tabs.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={t === x.id}
            onClick={() => setT(x.id)}
            className={`px-3 py-1.5 text-xs ${t === x.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-primary"}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      {children(t)}
    </>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="border border-border bg-background p-5 text-center">
      <p className="font-display text-4xl text-primary">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border border-border p-6">
      <h3 className="mb-4 font-display text-2xl text-primary">{title}</h3>
      {children}
    </div>
  );
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  const { t } = useLang();
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr>
            {head.map((h, i) => (
              <th
                key={i}
                scope="col"
                className="border-b border-border px-2 py-2 text-xs text-primary"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={head.length} className="px-2 py-4 text-muted-foreground">
                {t("dash.nothingYet")}
              </td>
            </tr>
          ) : (
            rows.map((r, i) => (
              <tr key={i} className="border-b border-border/50">
                {r.map((c, j) => (
                  <td key={j} className="px-2 py-2 align-top">
                    {c}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------- Student ---------------- */
function StudentView({ user }: { user: User }) {
  const d = useData();
  const { lang, t } = useLang();
  const course = d.courses.find((c) => c.id === user.courseId);
  const plans = d.plans.filter((p) => p.courseId === user.courseId);
  const att = d.attendance.filter((a) => a.studentId === user.id);
  const present = att.filter((a) => a.status === "Present").length;
  return (
    <>
      <div className="mb-8 grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-4">
        <Stat label={t("student.myCourse")} value={course ? courseName(course, lang) : "—"} />
        <Stat label={t("student.sessionsPlanned")} value={plans.length} />
        <Stat label={t("student.classesAttended")} value={present} />
        <Stat label={t("student.classesRecorded")} value={att.length} />
      </div>
      <Tabs
        tabs={[
          { id: "courses", label: t("student.myCourses") },
          { id: "schedule", label: t("dash.schedule") },
          { id: "attendance", label: t("dash.attendance") },
          { id: "announcements", label: t("ann.title") },
        ]}
      >
        {(tab) => (
          <>
            {tab === "courses" && (
              <Panel title={t("student.myCourses")}>
                {course ? (
                  <div data-testid="my-course">
                    <p className="font-display text-3xl">{courseName(course, lang)}</p>
                    <p className="mt-2 text-muted-foreground">{coursePrice(course, lang)}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t("student.duration", { duration: courseDuration(course, lang) })}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t("student.registered", { date: user.registeredAt })}
                    </p>
                  </div>
                ) : (
                  <p className="text-muted-foreground">{t("student.noCourse")}</p>
                )}
              </Panel>
            )}
            {tab === "schedule" && (
              <Panel title={t("dash.schedulePlanning")}>
                <p className="mb-4 text-sm text-muted-foreground">{t("dash.demoScheduleNote")}</p>
                <Table
                  head={[t("dash.day"), t("dash.time"), t("dash.plan")]}
                  rows={plans.map((p) => [dayName(p.day, lang), p.time, planNote(p, lang)])}
                />
              </Panel>
            )}
            {tab === "attendance" && (
              <Panel title={t("dash.attendance")}>
                <p className="mb-4 text-sm text-muted-foreground">
                  {t("student.presentOf", { present, total: att.length })}
                </p>
                <Table
                  head={[t("dash.date"), t("dash.status")]}
                  rows={att.map((a) => [
                    a.date,
                    <span className={a.status === "Present" ? "text-primary" : "text-destructive"}>
                      {a.status === "Present" ? t("attendance.present") : t("attendance.absent")}
                    </span>,
                  ])}
                />
              </Panel>
            )}
            {tab === "announcements" && <AnnouncementsList />}
          </>
        )}
      </Tabs>
    </>
  );
}

/* ---------------- Teacher ---------------- */
function TeacherView({ user }: { user: User }) {
  const d = useData();
  const { lang, t } = useLang();
  const teacher = d.teachers.find((x) => x.email.toLowerCase() === user.email.toLowerCase());
  const courseIds = teacher?.courseIds ?? [];
  const myCourses = d.courses.filter((c) => courseIds.includes(c.id));
  const myStudents = d.users.filter(
    (u) => u.role === "student" && u.courseId && courseIds.includes(u.courseId),
  );
  const myPlans = d.plans.filter((p) => courseIds.includes(p.courseId));
  return (
    <>
      <div className="mb-8 grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-3">
        <Stat label={t("teacher.myClasses")} value={myCourses.length} />
        <Stat label={t("teacher.myStudents")} value={myStudents.length} />
        <Stat label={t("student.sessionsPlanned")} value={myPlans.length} />
      </div>
      <Tabs
        tabs={[
          { id: "classes", label: t("teacher.myClasses") },
          { id: "attendance", label: t("dash.attendance") },
          { id: "planning", label: t("dash.planning") },
          { id: "announcements", label: t("ann.title") },
        ]}
      >
        {(tab) => (
          <>
            {tab === "classes" && (
              <div className="grid gap-4 md:grid-cols-2">
                {myCourses.length === 0 && (
                  <p className="text-muted-foreground">{t("teacher.noClasses")}</p>
                )}
                {myCourses.map((c) => {
                  const st = d.users.filter((u) => u.role === "student" && u.courseId === c.id);
                  return (
                    <Panel key={c.id} title={courseName(c, lang)}>
                      <p className="text-sm text-muted-foreground">
                        {t("teacher.studentCount", { count: st.length })}
                      </p>
                      <ul className="mt-2 text-sm">
                        {st.map((s) => (
                          <li key={s.id}>• {s.name}</li>
                        ))}
                      </ul>
                    </Panel>
                  );
                })}
              </div>
            )}
            {tab === "attendance" && <MarkAttendance courseIds={courseIds} />}
            {tab === "planning" && <PlanEditor courseIds={courseIds} />}
            {tab === "announcements" && (
              <AnnouncementEditor author={user.name} authorId={user.id} allowGraduation={false} />
            )}
          </>
        )}
      </Tabs>
    </>
  );
}

function MarkAttendance({ courseIds }: { courseIds: string[] }) {
  const d = useData();
  const { lang, t } = useLang();
  const courses = d.courses.filter((c) => courseIds.includes(c.id));
  const [courseId, setCourseId] = useState(courses[0]?.id ?? "");
  const [date, setDate] = useState(todayStr());
  const students = d.users.filter((u) => u.role === "student" && u.courseId === courseId);
  const existing = (sid: string) =>
    d.attendance.find((a) => a.studentId === sid && a.courseId === courseId && a.date === date)
      ?.status;
  const [marks, setMarks] = useState<Record<string, "Present" | "Absent">>({});
  const [saved, setSaved] = useState(false);
  const save = () => {
    update((s) => {
      const rest = s.attendance.filter(
        (a) => !(a.courseId === courseId && a.date === date && marks[a.studentId]),
      );
      const add = Object.entries(marks).map(([studentId, status]) => ({
        id: uid(),
        studentId,
        courseId,
        date,
        status,
      }));
      return { ...s, attendance: [...rest, ...add] };
    });
    setSaved(true);
  };
  return (
    <Panel title={t("teacher.markAttendance")}>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <select
          aria-label={t("dash.class")}
          className={field}
          value={courseId}
          onChange={(e) => {
            setCourseId(e.target.value);
            setMarks({});
            setSaved(false);
          }}
        >
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {courseName(c, lang)}
            </option>
          ))}
        </select>
        <input
          aria-label={t("dash.date")}
          type="date"
          className={field}
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setMarks({});
            setSaved(false);
          }}
        />
      </div>
      <Table
        head={[t("dash.student"), t("dash.status")]}
        rows={students.map((s) => {
          const v = marks[s.id] ?? existing(s.id);
          return [
            s.name,
            <div className="flex gap-2">
              {(["Present", "Absent"] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => {
                    setMarks({ ...marks, [s.id]: st });
                    setSaved(false);
                  }}
                  className={`border px-3 py-1 text-xs ${v === st ? (st === "Present" ? "border-primary bg-primary text-primary-foreground" : "border-destructive bg-destructive text-destructive-foreground") : "border-border text-muted-foreground"}`}
                >
                  {st === "Present" ? t("attendance.present") : t("attendance.absent")}
                </button>
              ))}
            </div>,
          ];
        })}
      />
      <div className="mt-4 flex items-center gap-3">
        <button className={btn} disabled={Object.keys(marks).length === 0} onClick={save}>
          {t("teacher.saveAttendance")}
        </button>
        {saved && <span className="text-sm text-primary">{t("teacher.attendanceSaved")}</span>}
      </div>
    </Panel>
  );
}

function PlanEditor({ courseIds }: { courseIds?: string[] }) {
  const d = useData();
  const { lang, t } = useLang();
  const courses = d.courses.filter(
    (c) => c.status === "open" && (!courseIds || courseIds.includes(c.id)),
  );
  const [f, setF] = useState({ courseId: courses[0]?.id ?? "", day: "Monday", time: "", note: "" });
  const plans = d.plans.filter((p) => courses.some((c) => c.id === p.courseId));
  return (
    <Panel title={t("dash.planningSchedule")}>
      <p className="mb-4 text-sm text-muted-foreground">{t("dash.demoScheduleNote")}</p>
      <form
        className="mb-6 grid gap-3 sm:grid-cols-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (!f.courseId) return;
          update((s) => ({ ...s, plans: [...s.plans, { id: uid(), ...f }] }));
          setF({ ...f, time: "", note: "" });
        }}
      >
        <select
          aria-label={t("form.course")}
          className={field}
          value={f.courseId}
          onChange={(e) => setF({ ...f, courseId: e.target.value })}
        >
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {courseName(c, lang)}
            </option>
          ))}
        </select>
        <select
          aria-label={t("dash.day")}
          className={field}
          value={f.day}
          onChange={(e) => setF({ ...f, day: e.target.value })}
        >
          {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(
            (x) => (
              <option key={x} value={x}>
                {dayName(x, lang)}
              </option>
            ),
          )}
        </select>
        <input
          aria-label={t("dash.time")}
          required
          placeholder="16:00 – 17:30"
          className={field}
          value={f.time}
          onChange={(e) => setF({ ...f, time: e.target.value })}
        />
        <input
          aria-label={t("dash.plan")}
          required
          placeholder={t("dash.whatWeWillDo")}
          className={field}
          value={f.note}
          onChange={(e) => setF({ ...f, note: e.target.value })}
        />
        <button className={btn}>{t("dash.add")}</button>
      </form>
      <Table
        head={[t("form.course"), t("dash.day"), t("dash.time"), t("dash.plan"), ""]}
        rows={plans.map((p) => [
          courseNameById(d.courses, p.courseId, lang),
          dayName(p.day, lang),
          p.time,
          planNote(p, lang),
          <button
            className="text-xs text-destructive"
            onClick={() => update((s) => ({ ...s, plans: s.plans.filter((x) => x.id !== p.id) }))}
          >
            {t("dash.remove")}
          </button>,
        ])}
      />
    </Panel>
  );
}

function AnnouncementEditor({
  author,
  authorId,
  allowGraduation,
}: {
  author: string;
  authorId?: string;
  allowGraduation: boolean;
}) {
  const d = useData();
  const { t } = useLang();
  const [f, setF] = useState<{ title: string; body: string; kind: Announcement["kind"] }>({
    title: "",
    body: "",
    kind: allowGraduation ? "graduation" : "general",
  });
  return (
    <Panel title={t("annEditor.title")}>
      <form
        className="mb-6 space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          postAnnouncement({ ...f, author, ...(authorId ? { authorId } : {}) });
          setF({ ...f, title: "", body: "" });
        }}
      >
        {allowGraduation && (
          <select
            aria-label={t("annEditor.type")}
            className={field}
            value={f.kind}
            onChange={(e) => setF({ ...f, kind: e.target.value as Announcement["kind"] })}
          >
            <option value="graduation">{t("annEditor.graduation")}</option>
            <option value="general">{t("annEditor.general")}</option>
          </select>
        )}
        <input
          aria-label={t("annEditor.titleField")}
          required
          placeholder={t("annEditor.titleField")}
          className={field}
          value={f.title}
          onChange={(e) => setF({ ...f, title: e.target.value })}
        />
        <textarea
          aria-label={t("annEditor.message")}
          required
          rows={3}
          placeholder={t("annEditor.message")}
          className={field}
          value={f.body}
          onChange={(e) => setF({ ...f, body: e.target.value })}
        />
        <button className={btn}>{t("annEditor.post")}</button>
      </form>
      <Table
        head={[t("dash.date"), t("annEditor.type"), t("annEditor.titleField"), ""]}
        rows={d.announcements.map((a) => [
          a.date,
          t(`annKind.${a.kind}` as TKey),
          a.title,
          allowGraduation || a.author === author ? (
            <button
              className="text-xs text-destructive"
              onClick={() =>
                update((s) => ({
                  ...s,
                  announcements: s.announcements.filter((x) => x.id !== a.id),
                }))
              }
            >
              {t("dash.remove")}
            </button>
          ) : (
            ""
          ),
        ])}
      />
    </Panel>
  );
}

/* ---------------- Admin ---------------- */
function AdminView() {
  const d = useData();
  const { t } = useLang();
  const adminUser = useCurrentUser();
  const students = d.users.filter((u) => u.role === "student").length;
  const openCourses = d.courses.filter((c) => c.status === "open").length;
  return (
    <>
      <div className="mb-8 grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-4">
        <Stat label={t("admin.students")} value={students} />
        <Stat label={t("admin.teachers")} value={d.teachers.length} />
        <Stat label={t("admin.coursesOpen")} value={openCourses} />
        <Stat label={t("ann.title")} value={d.announcements.length} />
      </div>
      <Tabs
        tabs={[
          { id: "registrations", label: t("admin.registrations") },
          { id: "students", label: t("admin.students") },
          { id: "teachers", label: t("admin.teachers") },
          { id: "courses", label: t("nav.courses") },
          { id: "planning", label: t("dash.planning") },
          { id: "announcements", label: t("ann.title") },
        ]}
      >
        {(tab) => (
          <>
            {tab === "registrations" && <Registrations />}
            {tab === "students" && <Students />}
            {tab === "teachers" && <Teachers />}
            {tab === "courses" && <Courses />}
            {tab === "planning" && <PlanEditor />}
            {tab === "announcements" && (
              <AnnouncementEditor
                author="Admin"
                {...(adminUser ? { authorId: adminUser.id } : {})}
                allowGraduation
              />
            )}
            <div className="mt-10 text-right">
              <button
                className="text-xs text-muted-foreground hover:text-destructive"
                onClick={() => {
                  if (confirm(t("admin.resetConfirm"))) resetDemo();
                }}
              >
                {t("admin.resetDemo")}
              </button>
            </div>
          </>
        )}
      </Tabs>
    </>
  );
}

function Registrations() {
  const d = useData();
  const { lang, t } = useLang();
  const st = [...d.users.filter((u) => u.role === "student")].sort((a, b) =>
    b.registeredAt.localeCompare(a.registeredAt),
  );
  return (
    <Panel title={t("admin.registrations")}>
      <Table
        head={[t("dash.date"), t("dash.name"), t("form.email"), t("form.phone"), t("form.course")]}
        rows={st.map((s) => [
          s.registeredAt,
          s.name,
          s.email,
          s.phone ?? "—",
          courseNameById(d.courses, s.courseId, lang),
        ])}
      />
    </Panel>
  );
}

function Students() {
  const d = useData();
  const { lang, t } = useLang();
  const open = d.courses.filter((c) => c.status === "open");
  const st = d.users.filter((u) => u.role === "student");
  return (
    <Panel title={t("admin.students")}>
      <Table
        head={[t("dash.name"), t("form.email"), t("form.course"), ""]}
        rows={st.map((s) => [
          s.name,
          s.email,
          <select
            aria-label={t("admin.courseFor", { name: s.name })}
            className={field}
            value={s.courseId ?? ""}
            onChange={(e) =>
              update((x) => ({
                ...x,
                users: x.users.map((u) => (u.id === s.id ? { ...u, courseId: e.target.value } : u)),
              }))
            }
          >
            {open.map((c) => (
              <option key={c.id} value={c.id}>
                {courseName(c, lang)}
              </option>
            ))}
          </select>,
          <button
            className="text-xs text-destructive"
            onClick={() => update((x) => ({ ...x, users: x.users.filter((u) => u.id !== s.id) }))}
          >
            {t("dash.remove")}
          </button>,
        ])}
      />
    </Panel>
  );
}

const emptyTeacher = { name: "", subject: "", email: "", courseIds: [] as string[] };
function Teachers() {
  const d = useData();
  const { lang, t } = useLang();
  const [f, setF] = useState<Omit<Teacher, "id">>(emptyTeacher);
  const [editId, setEditId] = useState<string | null>(null);
  const open = d.courses.filter((c) => c.status === "open");
  const submit = () => {
    update((s) =>
      editId
        ? { ...s, teachers: s.teachers.map((t) => (t.id === editId ? { ...t, ...f } : t)) }
        : { ...s, teachers: [...s.teachers, { id: uid(), ...f }] },
    );
    setF(emptyTeacher);
    setEditId(null);
  };
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
      <Panel title={editId ? t("teachers.edit") : t("teachers.addNew")}>
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <input
            aria-label={t("teachers.name")}
            required
            placeholder={t("dash.name")}
            className={field}
            value={f.name}
            onChange={(e) => setF({ ...f, name: e.target.value })}
          />
          <input
            aria-label={t("teachers.subject")}
            required
            placeholder={t("teachers.subjectPlaceholder")}
            className={field}
            value={f.subject}
            onChange={(e) => setF({ ...f, subject: e.target.value })}
          />
          <input
            aria-label={t("teachers.email")}
            type="email"
            placeholder={t("teachers.emailPlaceholder")}
            className={field}
            value={f.email}
            onChange={(e) => setF({ ...f, email: e.target.value })}
          />
          <fieldset className="text-sm">
            <legend className="mb-1 text-xs text-primary">{t("teachers.classes")}</legend>
            {open.map((c) => (
              <label key={c.id} className="mr-3 inline-flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={f.courseIds.includes(c.id)}
                  onChange={(e) =>
                    setF({
                      ...f,
                      courseIds: e.target.checked
                        ? [...f.courseIds, c.id]
                        : f.courseIds.filter((x) => x !== c.id),
                    })
                  }
                />
                {courseName(c, lang)}
              </label>
            ))}
          </fieldset>
          <div className="flex gap-2">
            <button className={btn}>
              {editId ? t("teachers.saveChanges") : t("teachers.add")}
            </button>
            {editId && (
              <button
                type="button"
                className={btnOutline}
                onClick={() => {
                  setEditId(null);
                  setF(emptyTeacher);
                }}
              >
                {t("dash.cancel")}
              </button>
            )}
          </div>
          <p className="text-xs text-muted-foreground">{t("teachers.note")}</p>
        </form>
      </Panel>
      <Panel title={t("admin.teachers")}>
        <Table
          head={[t("dash.name"), t("teachers.subject"), t("teachers.classes"), ""]}
          rows={d.teachers.map((tc) => [
            tc.name === "Teacher — to be added" ? t("teachers.placeholderName") : tc.name,
            (() => {
              const c = d.courses.find((x) => x.name === tc.subject);
              return c ? courseName(c, lang) : tc.subject;
            })(),
            tc.courseIds.map((id) => courseNameById(d.courses, id, lang)).join(", "),
            <div className="flex gap-3">
              <button
                className="text-xs text-primary"
                onClick={() => {
                  setEditId(tc.id);
                  setF({
                    name: tc.name,
                    subject: tc.subject,
                    email: tc.email,
                    courseIds: tc.courseIds,
                  });
                }}
              >
                {t("dash.edit")}
              </button>
              <button
                className="text-xs text-destructive"
                onClick={() =>
                  update((s) => ({ ...s, teachers: s.teachers.filter((x) => x.id !== tc.id) }))
                }
              >
                {t("dash.remove")}
              </button>
            </div>,
          ])}
        />
      </Panel>
    </div>
  );
}

function Courses() {
  const d = useData();
  const { lang, t } = useLang();
  const set = (
    id: string,
    patch: Partial<{ price: string; duration: string; status: "open" | "soon" }>,
  ) =>
    update((s) => ({
      ...s,
      courses: s.courses.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  return (
    <Panel title={t("nav.courses")}>
      <Table
        head={[
          t("form.course"),
          t("coursesAdmin.price"),
          t("coursesAdmin.duration"),
          t("dash.status"),
        ]}
        rows={d.courses.map((c) => [
          courseName(c, lang),
          <input
            aria-label={t("coursesAdmin.priceFor", { name: courseName(c, lang) })}
            required
            className={field}
            value={c.price}
            onChange={(e) => set(c.id, { price: e.target.value })}
            onBlur={(e) => {
              if (!e.target.value.trim())
                set(c.id, { price: seed.courses.find((x) => x.id === c.id)?.price ?? c.price });
            }}
          />,
          <input
            aria-label={t("coursesAdmin.durationFor", { name: courseName(c, lang) })}
            required
            className={field}
            value={c.duration}
            onChange={(e) => set(c.id, { duration: e.target.value })}
            onBlur={(e) => {
              if (!e.target.value.trim())
                set(c.id, {
                  duration: seed.courses.find((x) => x.id === c.id)?.duration ?? c.duration,
                });
            }}
          />,
          <select
            aria-label={t("coursesAdmin.statusFor", { name: courseName(c, lang) })}
            className={field}
            value={c.status}
            onChange={(e) => set(c.id, { status: e.target.value as "open" | "soon" })}
          >
            <option value="open">{t("coursesAdmin.available")}</option>
            <option value="soon">{t("courses.comingSoon")}</option>
          </select>,
        ])}
      />
    </Panel>
  );
}
