import { useSyncExternalStore } from "react";

export type Role = "student" | "teacher" | "admin";
export interface Course { id: string; name: string; price: string; duration: string; status: "open" | "soon"; icon: string; image?: string }
export interface Teacher { id: string; name: string; subject: string; email: string; courseIds: string[] }
export interface User { id: string; name: string; email: string; password: string; role: Role; courseId?: string; phone?: string; registeredAt: string }
export interface PlanItem { id: string; courseId: string; day: string; time: string; note: string }
export interface Attendance { id: string; studentId: string; courseId: string; date: string; status: "Present" | "Absent" }
export interface Announcement { id: string; title: string; body: string; kind: "graduation" | "general"; date: string; author: string }
export interface Data { courses: Course[]; teachers: Teacher[]; users: User[]; plans: PlanItem[]; attendance: Attendance[]; announcements: Announcement[]; currentUserId: string | null }

export const NO_GRADUATES = "No graduates yet — our first graduation announcements will appear here.";

const today = "2026-12-08";
export const seed: Data = {
  courses: [
    { id: "keyboard", name: "Keyboard", price: "1,000 ETB/month for 6 months, or 2,000 ETB/month for 3 months (fast-track)", duration: "6 months (or 3 months fast-track)", status: "open", icon: "keys", image: "/images/keyboard-hands.jpg" },
    { id: "guitar", name: "Guitar", price: "1,000 ETB/month", duration: "Monthly", status: "open", icon: "guitar", image: "/images/guitar-microphone.jpg" },
    { id: "vocal", name: "Vocal training", price: "1,000 ETB/month", duration: "Monthly", status: "open", icon: "mic", image: "/images/guitar-microphone.jpg" },
    { id: "mixer", name: "Mixer / music arrangement", price: "1,000 ETB, 1 month", duration: "1 month", status: "open", icon: "sliders", image: "/images/hero-studio.jpg" },
    { id: "rental", name: "Instrument rental", price: "Full package 6,000 ETB for one day, afternoon only 3,500 ETB", duration: "One day / afternoon", status: "open", icon: "speaker", image: "/images/rental-equipment.jpg" },
    { id: "sax", name: "Saxophone", price: "Coming soon", duration: "—", status: "soon", icon: "music" },
    { id: "english", name: "English language", price: "Coming soon", duration: "—", status: "soon", icon: "book" },
  ],
  // Placeholder teacher row for the demo teacher account (teacher@biiftu.et).
  // The admin can edit the name/subject here — no real teacher is known yet.
  teachers: [
    { id: "t1", name: "Teacher — to be added", subject: "Keyboard", email: "teacher@biiftu.et", courseIds: ["keyboard", "guitar", "vocal", "mixer"] },
  ],
  users: [
    { id: "u-student", name: "Demo Student", email: "student@biiftu.et", password: "demo", role: "student", courseId: "keyboard", registeredAt: today },
    { id: "u-teacher", name: "Demo Teacher", email: "teacher@biiftu.et", password: "demo", role: "teacher", registeredAt: today },
    { id: "u-admin", name: "Demo Admin", email: "admin@biiftu.et", password: "demo", role: "admin", registeredAt: today },
  ],
  plans: [
    { id: "p1", courseId: "keyboard", day: "Monday", time: "16:00 – 17:30", note: "Scales and finger practice" },
    { id: "p2", courseId: "keyboard", day: "Thursday", time: "16:00 – 17:30", note: "Simple songs" },
    { id: "p3", courseId: "guitar", day: "Tuesday", time: "16:00 – 17:30", note: "Basic chords" },
    { id: "p4", courseId: "vocal", day: "Wednesday", time: "15:00 – 16:30", note: "Breathing and warm-up" },
    { id: "p5", courseId: "mixer", day: "Saturday", time: "10:00 – 12:00", note: "Intro to the mixer" },
  ],
  attendance: [],
  announcements: [
    { id: "a1", title: "Welcome to our first round", body: "Classes for our first round have started. Welcome to all new students!", kind: "general", date: today, author: "Admin" },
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
    if (raw) state = { ...seed, ...(JSON.parse(raw) as Partial<Data>) };
  } catch { /* keep seed */ }
}

export function update(fn: (d: Data) => Data) {
  load();
  state = fn(state);
  try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
  listeners.forEach((l) => l());
}

export function resetDemo() { update(() => seed); }

export function useData(): Data {
  return useSyncExternalStore(
    (l) => { listeners.add(l); return () => listeners.delete(l); },
    () => { load(); return state; },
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
  const u = state.users.find((x) => x.email.toLowerCase() === email.trim().toLowerCase() && x.password === password);
  if (u) update((d) => ({ ...d, currentUserId: u.id }));
  return u ?? null;
}
export function signOut() { update((d) => ({ ...d, currentUserId: null })); }

export function registerStudent(input: { name: string; email: string; password: string; phone: string; courseId: string }): { ok: true } | { ok: false; error: string } {
  load();
  if (state.users.some((u) => u.email.toLowerCase() === input.email.trim().toLowerCase())) return { ok: false, error: "This email is already registered. Please sign in." };
  const course = state.courses.find((c) => c.id === input.courseId);
  if (!course || course.status !== "open") return { ok: false, error: "Please choose an available course." };
  const user: User = { id: uid(), name: input.name.trim(), email: input.email.trim(), password: input.password, phone: input.phone.trim(), role: "student", courseId: input.courseId, registeredAt: new Date().toISOString().slice(0, 10) };
  update((d) => ({ ...d, users: [...d.users, user], currentUserId: user.id }));
  return { ok: true };
}
