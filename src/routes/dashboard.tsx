import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { PageHero, btn, btnOutline, field, meta } from "@/components/site/Layout";
import { LogoMark } from "@/components/site/Logo";
import { AnnouncementsList } from "@/components/site/AnnouncementsList";
import { resetDemo, uid, update, useCurrentUser, useData, type Announcement, type Teacher, type User } from "@/lib/store";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ ...meta("Dashboard — Biiftu Music Center", "Your Biiftu Music Center dashboard."), meta: [...meta("Dashboard — Biiftu Music Center", "Your dashboard.").meta, { name: "robots", content: "noindex" }] }),
  component: Dashboard,
});

const todayStr = () => new Date().toISOString().slice(0, 10);

function Dashboard() {
  const user = useCurrentUser();
  if (!user) {
    return (
      <>
        <PageHero eyebrow="Dashboard" title="Please sign in" />
        <div className="py-16 text-center"><Link to="/signin" className={btn}>Sign in</Link></div>
      </>
    );
  }
  return (
    <>
      <PageHero eyebrow={`${user.role} dashboard`} title={`Welcome, ${user.name}`} />
      <div className="relative h-40 overflow-hidden border-b border-border sm:h-48">
        <img src="/images/hero-studio.jpg" alt="" aria-hidden="true" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="absolute inset-0 flex items-center px-4">
          <div className="mx-auto flex w-full max-w-6xl items-center gap-4">
            <LogoMark className="h-16 w-16 shrink-0 sm:h-20 sm:w-20" />
            <div>
              <p className="font-display text-2xl tracking-widest text-white">BIIFTU MUSIC CENTER</p>
              <p className="text-sm text-white/80">Dembi Dollo, Oromia, Ethiopia</p>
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

function Tabs({ tabs, children }: { tabs: string[]; children: (t: string) => ReactNode }) {
  const [t, setT] = useState(tabs[0] ?? "");
  return (
    <>
      <div role="tablist" className="mb-8 flex flex-wrap gap-2 border-b border-border pb-3">
        {tabs.map((x) => (
          <button key={x} role="tab" aria-selected={t === x} onClick={() => setT(x)} className={`px-3 py-1.5 text-xs uppercase tracking-[0.2em] ${t === x ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-primary"}`}>{x}</button>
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
      <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return <div className="border border-border p-6"><h3 className="mb-4 font-display text-2xl text-primary">{title}</h3>{children}</div>;
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead><tr>{head.map((h) => <th key={h} className="border-b border-border px-2 py-2 text-xs uppercase tracking-widest text-primary">{h}</th>)}</tr></thead>
        <tbody>{rows.length === 0 ? <tr><td colSpan={head.length} className="px-2 py-4 text-muted-foreground">Nothing here yet.</td></tr> : rows.map((r, i) => <tr key={i} className="border-b border-border/50">{r.map((c, j) => <td key={j} className="px-2 py-2 align-top">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

/* ---------------- Student ---------------- */
function StudentView({ user }: { user: User }) {
  const d = useData();
  const course = d.courses.find((c) => c.id === user.courseId);
  const plans = d.plans.filter((p) => p.courseId === user.courseId);
  const att = d.attendance.filter((a) => a.studentId === user.id);
  const present = att.filter((a) => a.status === "Present").length;
  return (
    <>
      <div className="mb-8 grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-4">
        <Stat label="My course" value={course ? course.name : "—"} />
        <Stat label="Sessions planned" value={plans.length} />
        <Stat label="Classes attended" value={present} />
        <Stat label="Classes recorded" value={att.length} />
      </div>
    <Tabs tabs={["My Courses", "Schedule", "Attendance", "Announcements"]}>
      {(t) => (
        <>
          {t === "My Courses" && (
            <Panel title="My Courses">
              {course ? (<div data-testid="my-course"><p className="font-display text-3xl">{course.name}</p><p className="mt-2 text-muted-foreground">{course.price}</p><p className="mt-1 text-sm text-muted-foreground">Duration: {course.duration}</p><p className="mt-1 text-sm text-muted-foreground">Registered: {user.registeredAt}</p></div>) : <p className="text-muted-foreground">No course yet.</p>}
            </Panel>
          )}
          {t === "Schedule" && <Panel title="Schedule / Planning"><Table head={["Day", "Time", "Plan"]} rows={plans.map((p) => [p.day, p.time, p.note])} /></Panel>}
          {t === "Attendance" && (
            <Panel title="Attendance">
              <p className="mb-4 text-sm text-muted-foreground">Present {present} of {att.length} classes</p>
              <Table head={["Date", "Status"]} rows={att.map((a) => [a.date, <span className={a.status === "Present" ? "text-primary" : "text-destructive"}>{a.status}</span>])} />
            </Panel>
          )}
          {t === "Announcements" && <AnnouncementsList />}
        </>
      )}
    </Tabs>
    </>
  );
}

/* ---------------- Teacher ---------------- */
function TeacherView({ user }: { user: User }) {
  const d = useData();
  const teacher = d.teachers.find((x) => x.email.toLowerCase() === user.email.toLowerCase());
  const courseIds = teacher?.courseIds ?? [];
  const myCourses = d.courses.filter((c) => courseIds.includes(c.id));
  const myStudents = d.users.filter((u) => u.role === "student" && u.courseId && courseIds.includes(u.courseId));
  const myPlans = d.plans.filter((p) => courseIds.includes(p.courseId));
  return (
    <>
      <div className="mb-8 grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-3">
        <Stat label="My classes" value={myCourses.length} />
        <Stat label="My students" value={myStudents.length} />
        <Stat label="Sessions planned" value={myPlans.length} />
      </div>
    <Tabs tabs={["My Classes", "Attendance", "Planning", "Announcements"]}>
      {(t) => (
        <>
          {t === "My Classes" && (
            <div className="grid gap-4 md:grid-cols-2">
              {myCourses.length === 0 && <p className="text-muted-foreground">No classes assigned yet. Ask the admin.</p>}
              {myCourses.map((c) => {
                const st = d.users.filter((u) => u.role === "student" && u.courseId === c.id);
                return <Panel key={c.id} title={c.name}><p className="text-sm text-muted-foreground">{st.length} student(s)</p><ul className="mt-2 text-sm">{st.map((s) => <li key={s.id}>• {s.name}</li>)}</ul></Panel>;
              })}
            </div>
          )}
          {t === "Attendance" && <MarkAttendance courseIds={courseIds} />}
          {t === "Planning" && <PlanEditor courseIds={courseIds} />}
          {t === "Announcements" && <AnnouncementEditor author={user.name} allowGraduation={false} />}
        </>
      )}
    </Tabs>
    </>
  );
}

function MarkAttendance({ courseIds }: { courseIds: string[] }) {
  const d = useData();
  const courses = d.courses.filter((c) => courseIds.includes(c.id));
  const [courseId, setCourseId] = useState(courses[0]?.id ?? "");
  const [date, setDate] = useState(todayStr());
  const students = d.users.filter((u) => u.role === "student" && u.courseId === courseId);
  const existing = (sid: string) => d.attendance.find((a) => a.studentId === sid && a.courseId === courseId && a.date === date)?.status;
  const [marks, setMarks] = useState<Record<string, "Present" | "Absent">>({});
  const [saved, setSaved] = useState(false);
  const save = () => {
    update((s) => {
      const rest = s.attendance.filter((a) => !(a.courseId === courseId && a.date === date && marks[a.studentId]));
      const add = Object.entries(marks).map(([studentId, status]) => ({ id: uid(), studentId, courseId, date, status }));
      return { ...s, attendance: [...rest, ...add] };
    });
    setSaved(true);
  };
  return (
    <Panel title="Mark attendance">
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <select aria-label="Class" className={field} value={courseId} onChange={(e) => { setCourseId(e.target.value); setMarks({}); setSaved(false); }}>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input aria-label="Date" type="date" className={field} value={date} onChange={(e) => { setDate(e.target.value); setMarks({}); setSaved(false); }} />
      </div>
      <Table head={["Student", "Status"]} rows={students.map((s) => {
        const v = marks[s.id] ?? existing(s.id);
        return [s.name, <div className="flex gap-2">{(["Present", "Absent"] as const).map((st) => (
          <button key={st} onClick={() => { setMarks({ ...marks, [s.id]: st }); setSaved(false); }} className={`border px-3 py-1 text-xs uppercase tracking-widest ${v === st ? (st === "Present" ? "border-primary bg-primary text-primary-foreground" : "border-destructive bg-destructive text-destructive-foreground") : "border-border text-muted-foreground"}`}>{st}</button>
        ))}</div>];
      })} />
      <div className="mt-4 flex items-center gap-3">
        <button className={btn} disabled={Object.keys(marks).length === 0} onClick={save}>Save attendance</button>
        {saved && <span className="text-sm text-primary">Attendance saved.</span>}
      </div>
    </Panel>
  );
}

function PlanEditor({ courseIds }: { courseIds?: string[] }) {
  const d = useData();
  const courses = d.courses.filter((c) => c.status === "open" && (!courseIds || courseIds.includes(c.id)));
  const [f, setF] = useState({ courseId: courses[0]?.id ?? "", day: "Monday", time: "", note: "" });
  const plans = d.plans.filter((p) => courses.some((c) => c.id === p.courseId));
  return (
    <Panel title="Planning / Schedule">
      <form className="mb-6 grid gap-3 sm:grid-cols-5" onSubmit={(e) => { e.preventDefault(); update((s) => ({ ...s, plans: [...s.plans, { id: uid(), ...f }] })); setF({ ...f, time: "", note: "" }); }}>
        <select aria-label="Course" className={field} value={f.courseId} onChange={(e) => setF({ ...f, courseId: e.target.value })}>{courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        <select aria-label="Day" className={field} value={f.day} onChange={(e) => setF({ ...f, day: e.target.value })}>{["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((x) => <option key={x}>{x}</option>)}</select>
        <input aria-label="Time" required placeholder="16:00 – 17:30" className={field} value={f.time} onChange={(e) => setF({ ...f, time: e.target.value })} />
        <input aria-label="Plan" required placeholder="What we will do" className={field} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
        <button className={btn}>Add</button>
      </form>
      <Table head={["Course", "Day", "Time", "Plan", ""]} rows={plans.map((p) => [d.courses.find((c) => c.id === p.courseId)?.name ?? p.courseId, p.day, p.time, p.note, <button className="text-xs text-destructive" onClick={() => update((s) => ({ ...s, plans: s.plans.filter((x) => x.id !== p.id) }))}>Remove</button>])} />
    </Panel>
  );
}

function AnnouncementEditor({ author, allowGraduation }: { author: string; allowGraduation: boolean }) {
  const d = useData();
  const [f, setF] = useState<{ title: string; body: string; kind: Announcement["kind"] }>({ title: "", body: "", kind: allowGraduation ? "graduation" : "general" });
  return (
    <Panel title="Post announcement">
      <form className="mb-6 space-y-3" onSubmit={(e) => { e.preventDefault(); update((s) => ({ ...s, announcements: [{ id: uid(), ...f, date: todayStr(), author }, ...s.announcements] })); setF({ ...f, title: "", body: "" }); }}>
        {allowGraduation && (
          <select aria-label="Type" className={field} value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value as Announcement["kind"] })}>
            <option value="graduation">Graduation announcement</option>
            <option value="general">General news</option>
          </select>
        )}
        <input aria-label="Title" required placeholder="Title" className={field} value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
        <textarea aria-label="Message" required rows={3} placeholder="Message" className={field} value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} />
        <button className={btn}>Post</button>
      </form>
      <Table head={["Date", "Type", "Title", ""]} rows={d.announcements.map((a) => [a.date, a.kind, a.title, (allowGraduation || a.author === author) ? <button className="text-xs text-destructive" onClick={() => update((s) => ({ ...s, announcements: s.announcements.filter((x) => x.id !== a.id) }))}>Remove</button> : ""])} />
    </Panel>
  );
}

/* ---------------- Admin ---------------- */
function AdminView() {
  const d = useData();
  const students = d.users.filter((u) => u.role === "student").length;
  const openCourses = d.courses.filter((c) => c.status === "open").length;
  return (
    <>
      <div className="mb-8 grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-4">
        <Stat label="Students" value={students} />
        <Stat label="Teachers" value={d.teachers.length} />
        <Stat label="Courses open" value={openCourses} />
        <Stat label="Announcements" value={d.announcements.length} />
      </div>
    <Tabs tabs={["Registrations", "Students", "Teachers", "Courses", "Planning", "Announcements"]}>
      {(t) => (
        <>
          {t === "Registrations" && <Registrations />}
          {t === "Students" && <Students />}
          {t === "Teachers" && <Teachers />}
          {t === "Courses" && <Courses />}
          {t === "Planning" && <PlanEditor />}
          {t === "Announcements" && <AnnouncementEditor author="Admin" allowGraduation />}
          <div className="mt-10 text-right"><button className="text-xs uppercase tracking-widest text-muted-foreground hover:text-destructive" onClick={() => { if (confirm("Reset all demo data?")) resetDemo(); }}>Reset demo data</button></div>
        </>
      )}
    </Tabs>
    </>
  );
}

function Registrations() {
  const d = useData();
  const st = [...d.users.filter((u) => u.role === "student")].sort((a, b) => b.registeredAt.localeCompare(a.registeredAt));
  return <Panel title="Registrations"><Table head={["Date", "Name", "Email", "Phone", "Course"]} rows={st.map((s) => [s.registeredAt, s.name, s.email, s.phone ?? "—", d.courses.find((c) => c.id === s.courseId)?.name ?? "—"])} /></Panel>;
}

function Students() {
  const d = useData();
  const open = d.courses.filter((c) => c.status === "open" && c.id !== "rental");
  const st = d.users.filter((u) => u.role === "student");
  return (
    <Panel title="Students">
      <Table head={["Name", "Email", "Course", ""]} rows={st.map((s) => [s.name, s.email,
        <select aria-label={`Course for ${s.name}`} className={field} value={s.courseId ?? ""} onChange={(e) => update((x) => ({ ...x, users: x.users.map((u) => u.id === s.id ? { ...u, courseId: e.target.value } : u) }))}>{open.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>,
        <button className="text-xs text-destructive" onClick={() => update((x) => ({ ...x, users: x.users.filter((u) => u.id !== s.id) }))}>Remove</button>])} />
    </Panel>
  );
}

const emptyTeacher = { name: "", subject: "", email: "", courseIds: [] as string[] };
function Teachers() {
  const d = useData();
  const [f, setF] = useState<Omit<Teacher, "id">>(emptyTeacher);
  const [editId, setEditId] = useState<string | null>(null);
  const open = d.courses.filter((c) => c.status === "open");
  const submit = () => {
    update((s) => editId ? { ...s, teachers: s.teachers.map((t) => t.id === editId ? { ...t, ...f } : t) } : { ...s, teachers: [...s.teachers, { id: uid(), ...f }] });
    setF(emptyTeacher); setEditId(null);
  };
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
      <Panel title={editId ? "Edit Teacher" : "Add New Teacher"}>
        <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); submit(); }}>
          <input aria-label="Teacher name" required placeholder="Name" className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <input aria-label="Subject" required placeholder="Subject (e.g. Guitar)" className={field} value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} />
          <input aria-label="Teacher email" type="email" placeholder="Email (optional)" className={field} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          <fieldset className="text-sm"><legend className="mb-1 text-xs uppercase tracking-widest text-primary">Classes</legend>
            {open.map((c) => (
              <label key={c.id} className="mr-3 inline-flex items-center gap-1"><input type="checkbox" checked={f.courseIds.includes(c.id)} onChange={(e) => setF({ ...f, courseIds: e.target.checked ? [...f.courseIds, c.id] : f.courseIds.filter((x) => x !== c.id) })} />{c.name}</label>
            ))}
          </fieldset>
          <div className="flex gap-2"><button className={btn}>{editId ? "Save changes" : "Add teacher"}</button>{editId && <button type="button" className={btnOutline} onClick={() => { setEditId(null); setF(emptyTeacher); }}>Cancel</button>}</div>
          <p className="text-xs text-muted-foreground">To let a teacher sign in, use the same email as a teacher account.</p>
        </form>
      </Panel>
      <Panel title="Teachers">
        <Table head={["Name", "Subject", "Classes", ""]} rows={d.teachers.map((t) => [t.name, t.subject, t.courseIds.map((id) => d.courses.find((c) => c.id === id)?.name ?? id).join(", "),
          <div className="flex gap-3"><button className="text-xs text-primary" onClick={() => { setEditId(t.id); setF({ name: t.name, subject: t.subject, email: t.email, courseIds: t.courseIds }); }}>Edit</button><button className="text-xs text-destructive" onClick={() => update((s) => ({ ...s, teachers: s.teachers.filter((x) => x.id !== t.id) }))}>Remove</button></div>])} />
      </Panel>
    </div>
  );
}

function Courses() {
  const d = useData();
  const set = (id: string, patch: Partial<{ price: string; duration: string; status: "open" | "soon" }>) => update((s) => ({ ...s, courses: s.courses.map((c) => c.id === id ? { ...c, ...patch } : c) }));
  return (
    <Panel title="Courses">
      <Table head={["Course", "Price", "Duration", "Status"]} rows={d.courses.map((c) => [c.name,
        <input aria-label={`Price for ${c.name}`} className={field} value={c.price} onChange={(e) => set(c.id, { price: e.target.value })} />,
        <input aria-label={`Duration for ${c.name}`} className={field} value={c.duration} onChange={(e) => set(c.id, { duration: e.target.value })} />,
        <select aria-label={`Status for ${c.name}`} className={field} value={c.status} onChange={(e) => set(c.id, { status: e.target.value as "open" | "soon" })}><option value="open">Available</option><option value="soon">Coming soon</option></select>])} />
    </Panel>
  );
}
