import { useSyncExternalStore } from "react";

export type Role = "student" | "teacher" | "admin";
export interface Course {
  id: string;
  name: string;
  price: string;
  duration: string;
  status: "open" | "soon";
  icon: string;
  image?: string;
}
export interface Teacher {
  id: string;
  name: string;
  subject: string;
  email: string;
  courseIds: string[];
}
export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  courseId?: string;
  phone?: string;
  registeredAt: string;
}
export interface PlanItem {
  id: string;
  courseId: string;
  day: string;
  time: string;
  note: string;
}
export interface Attendance {
  id: string;
  studentId: string;
  courseId: string;
  date: string;
  status: "Present" | "Absent";
}
export interface Announcement {
  id: string;
  title: string;
  body: string;
  kind: "graduation" | "general";
  date: string;
  author: string;
}
export type NotificationKind =
  | "welcome-student"
  | "welcome-teacher"
  | "welcome-admin"
  | "welcome-registered"
  | "new-registration"
  | "announcement"
  | "graduation";
export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  body: string;
  date: string;
  createdAt: number;
  read: boolean;
  target?: "dashboard" | "announcements";
  kind?: NotificationKind;
  params?: Record<string, string>;
}
export interface Data {
  courses: Course[];
  teachers: Teacher[];
  users: User[];
  plans: PlanItem[];
  attendance: Attendance[];
  announcements: Announcement[];
  notifications: AppNotification[];
  currentUserId: string | null;
}

export const NO_GRADUATES =
  "No graduates yet — our first graduation announcements will appear here.";

const today = "2026-12-08";
export const seed: Data = {
  courses: [
    {
      id: "keyboard",
      name: "Keyboard",
      price: "1,000 ETB/month for 6 months, or 2,000 ETB/month for 3 months (fast-track)",
      duration: "6 months (or 3 months fast-track)",
      status: "open",
      icon: "keys",
      image: "/images/keyboard-hands.jpg",
    },
    {
      id: "guitar",
      name: "Guitar",
      price: "1,000 ETB/month",
      duration: "Monthly",
      status: "open",
      icon: "guitar",
      image: "/images/guitar-microphone.jpg",
    },
    {
      id: "vocal",
      name: "Vocal training",
      price: "1,000 ETB/month",
      duration: "Monthly",
      status: "open",
      icon: "mic",
      image: "/images/guitar-microphone.jpg",
    },
    {
      id: "mixer",
      name: "Mixer / music arrangement",
      price: "1,000 ETB, 1 month",
      duration: "1 month",
      status: "open",
      icon: "sliders",
      image: "/images/hero-studio.jpg",
    },
    {
      id: "rental",
      name: "Instrument rental",
      price: "Full package 6,000 ETB for one day, afternoon only 3,500 ETB",
      duration: "One day / afternoon",
      status: "open",
      icon: "speaker",
      image: "/images/rental-equipment.jpg",
    },
    {
      id: "sax",
      name: "Saxophone",
      price: "Coming soon",
      duration: "—",
      status: "soon",
      icon: "music",
    },
    {
      id: "english",
      name: "English language",
      price: "Coming soon",
      duration: "—",
      status: "soon",
      icon: "book",
    },
  ],
  // Placeholder teacher row for the demo teacher account (teacher@biiftu.et).
  // The admin can edit the name/subject here — no real teacher is known yet.
  teachers: [
    {
      id: "t1",
      name: "Teacher — to be added",
      subject: "Keyboard",
      email: "teacher@biiftu.et",
      courseIds: ["keyboard", "guitar", "vocal", "mixer"],
    },
  ],
  users: [
    {
      id: "u-student",
      name: "Demo Student",
      email: "student@biiftu.et",
      password: "demo",
      role: "student",
      courseId: "keyboard",
      registeredAt: today,
    },
    {
      id: "u-teacher",
      name: "Demo Teacher",
      email: "teacher@biiftu.et",
      password: "demo",
      role: "teacher",
      registeredAt: today,
    },
    {
      id: "u-admin",
      name: "Demo Admin",
      email: "admin@biiftu.et",
      password: "demo",
      role: "admin",
      registeredAt: today,
    },
  ],
  plans: [
    {
      id: "p1",
      courseId: "keyboard",
      day: "Monday",
      time: "16:00 – 17:30",
      note: "Scales and finger practice",
    },
    {
      id: "p2",
      courseId: "keyboard",
      day: "Thursday",
      time: "16:00 – 17:30",
      note: "Simple songs",
    },
    { id: "p3", courseId: "guitar", day: "Tuesday", time: "16:00 – 17:30", note: "Basic chords" },
    {
      id: "p4",
      courseId: "vocal",
      day: "Wednesday",
      time: "15:00 – 16:30",
      note: "Breathing and warm-up",
    },
    {
      id: "p5",
      courseId: "mixer",
      day: "Saturday",
      time: "10:00 – 12:00",
      note: "Intro to the mixer",
    },
  ],
  attendance: [],
  announcements: [
    {
      id: "a1",
      title: "Welcome to our first round",
      body: "Classes for our first round have started. Welcome to all new students!",
      kind: "general",
      date: today,
      author: "Admin",
    },
  ],
  // One welcome notification per demo user, so the bell is not empty on first sign-in.
  // The admin also sees the demo student's registration, as they would for a real one.
  notifications: [
    {
      id: "n-welcome-student",
      kind: "welcome-student",
      userId: "u-student",
      title: "Welcome to Biiftu",
      body: "Welcome to our first round. Classes have started — check your schedule.",
      date: today,
      createdAt: 1765228802000,
      read: false,
      target: "announcements",
    },
    {
      id: "n-welcome-teacher",
      kind: "welcome-teacher",
      userId: "u-teacher",
      title: "Welcome to Biiftu",
      body: "Welcome to our first round. Your classes are ready in your dashboard.",
      date: today,
      createdAt: 1765228802000,
      read: false,
      target: "announcements",
    },
    {
      id: "n-welcome-admin",
      kind: "welcome-admin",
      userId: "u-admin",
      title: "Welcome to Biiftu",
      body: "Welcome to our first round. Classes have started.",
      date: today,
      createdAt: 1765228802000,
      read: false,
      target: "announcements",
    },
    {
      id: "n-reg-demo",
      kind: "new-registration",
      params: { name: "Demo Student", courseId: "keyboard" },
      userId: "u-admin",
      title: "New registration",
      body: "Demo Student registered for Keyboard.",
      date: today,
      createdAt: 1765228801000,
      read: false,
      target: "dashboard",
    },
  ],
  currentUserId: null,
};

const KEY = "biiftu-data-v1";
let state: Data = seed;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Data>;
      // Older saved data has no notifications array — fall back to the seed ones.
      // Corrupted/partial data must never crash the site: keep seed arrays.
      const arr = <T>(v: T[] | undefined, fallback: T[]) => (Array.isArray(v) ? v : fallback);
      state = {
        courses: arr(parsed.courses, seed.courses),
        teachers: arr(parsed.teachers, seed.teachers),
        users: arr(parsed.users, seed.users),
        plans: arr(parsed.plans, seed.plans),
        attendance: arr(parsed.attendance, seed.attendance),
        announcements: arr(parsed.announcements, seed.announcements),
        notifications: arr(parsed.notifications, seed.notifications),
        currentUserId: typeof parsed.currentUserId === "string" ? parsed.currentUserId : null,
      };
    }
  } catch {
    /* keep seed */
  }
}

export function update(fn: (d: Data) => Data) {
  load();
  state = fn(state);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function resetDemo() {
  update(() => seed);
}

export function useData(): Data {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => {
      load();
      return state;
    },
    () => seed,
  );
}

export function useCurrentUser(): User | null {
  const d = useData();
  return d.users.find((u) => u.id === d.currentUserId) ?? null;
}

export const uid = () => Math.random().toString(36).slice(2, 10);

export function signIn(email: string, password: string): User | null {
  load();
  const u = state.users.find(
    (x) => x.email.toLowerCase() === email.trim().toLowerCase() && x.password === password,
  );
  if (u) update((d) => ({ ...d, currentUserId: u.id }));
  return u ?? null;
}
export function signOut() {
  update((d) => ({ ...d, currentUserId: null }));
}

export function registerStudent(input: {
  name: string;
  email: string;
  password: string;
  phone: string;
  courseId: string;
}): { ok: true } | { ok: false; error: string } {
  load();
  const name = input.name.trim();
  const email = input.email.trim();
  if (!name) return { ok: false, error: "error.name" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "error.email" };
  if (input.password.length < 6) return { ok: false, error: "error.password" };
  if (state.users.some((u) => u.email.toLowerCase() === email.toLowerCase()))
    return { ok: false, error: "error.duplicateEmail" };
  const course = state.courses.find((c) => c.id === input.courseId);
  if (!course || course.status !== "open") return { ok: false, error: "error.course" };
  const user: User = {
    id: uid(),
    name,
    email,
    password: input.password,
    phone: input.phone.trim(),
    role: "student",
    courseId: input.courseId,
    registeredAt: new Date().toISOString().slice(0, 10),
  };
  update((d) => {
    const notifications: AppNotification[] = [
      ...d.notifications,
      // Welcome for the new student.
      {
        id: uid(),
        kind: "welcome-registered",
        params: { name, courseId: course.id },
        userId: user.id,
        title: "Welcome to Biiftu",
        body: `Welcome, ${name}! You are registered for ${course.name}.`,
        date: user.registeredAt,
        createdAt: Date.now(),
        read: false,
        target: "announcements",
      },
      // Every admin hears about a new registration.
      ...d.users
        .filter((u) => u.role === "admin")
        .map((a) => ({
          id: uid(),
          kind: "new-registration" as const,
          params: { name, courseId: course.id },
          userId: a.id,
          title: "New registration",
          body: `${name} registered for ${course.name}.`,
          date: user.registeredAt,
          createdAt: Date.now(),
          read: false,
          target: "dashboard" as const,
        })),
    ];
    return { ...d, users: [...d.users, user], notifications, currentUserId: user.id };
  });
  return { ok: true };
}

/* ---------------- Notifications ---------------- */

export function unreadCount(userId: string): number {
  load();
  return state.notifications.filter((n) => n.userId === userId && !n.read).length;
}

export function addNotification(
  userId: string,
  title: string,
  body: string,
  target?: AppNotification["target"],
) {
  update((d) => ({
    ...d,
    notifications: [
      {
        id: uid(),
        userId,
        title,
        body,
        date: new Date().toISOString().slice(0, 10),
        createdAt: Date.now(),
        read: false,
        ...(target ? { target } : {}),
      },
      ...d.notifications,
    ],
  }));
}

export function markNotificationRead(id: string) {
  update((d) => ({
    ...d,
    notifications: d.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
  }));
}

export function markAllNotificationsRead(userId: string) {
  update((d) => ({
    ...d,
    notifications: d.notifications.map((n) => (n.userId === userId ? { ...n, read: true } : n)),
  }));
}

export function deleteNotification(id: string) {
  update((d) => ({ ...d, notifications: d.notifications.filter((n) => n.id !== id) }));
}

export function clearNotifications(userId: string) {
  update((d) => ({ ...d, notifications: d.notifications.filter((n) => n.userId !== userId) }));
}

/** Post an announcement and notify the right people. Graduation news goes to everyone; general news goes to all students and teachers. The author is never notified about their own post. */
export function postAnnouncement(input: {
  title: string;
  body: string;
  kind: Announcement["kind"];
  author: string;
  authorId?: string;
}) {
  load();
  const date = new Date().toISOString().slice(0, 10);
  const announcement: Announcement = {
    id: uid(),
    title: input.title,
    body: input.body,
    kind: input.kind,
    date,
    author: input.author,
  };
  update((d) => {
    const recipients = d.users.filter((u) => {
      if (input.authorId && u.id === input.authorId) return false;
      if (input.kind === "graduation") return true;
      return u.role === "student" || u.role === "teacher";
    });
    const notifications: AppNotification[] = recipients.map((u) => ({
      id: uid(),
      kind: input.kind === "graduation" ? ("graduation" as const) : ("announcement" as const),
      params: { title: input.title },
      userId: u.id,
      title:
        input.kind === "graduation"
          ? `Graduation: ${input.title}`
          : `New announcement: ${input.title}`,
      body: input.body.length > 90 ? `${input.body.slice(0, 90)}…` : input.body,
      date,
      createdAt: Date.now(),
      read: false,
      target: "announcements" as const,
    }));
    return {
      ...d,
      announcements: [announcement, ...d.announcements],
      notifications: [...notifications, ...d.notifications],
    };
  });
  return announcement;
}
