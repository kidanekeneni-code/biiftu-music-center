import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  Announcement,
  AnnouncementCategory,
  AttendanceRecord,
  AttendanceStatus,
  CenterStoreData,
  ContactMessage,
  Course,
  PageRoute,
  PlanItem,
  RegistrationEntry,
  SessionUser,
  Student,
  Teacher,
} from '../types';
import { INITIAL_STORE_DATA } from '../data/seed';

const STORAGE_KEY = 'biiftu_music_center_demo_v1';
const SESSION_KEY = 'biiftu_music_center_session_v1';

interface StoreContextValue {
  data: CenterStoreData;
  currentUser: SessionUser | null;
  page: PageRoute;
  preselectedCourseId: string | null;
  setPage: (page: PageRoute) => void;
  goToRegisterWithCourse: (courseId?: string) => void;

  // Auth
  signIn: (usernameOrPhone: string, password: string) => { ok: boolean; error?: string };
  quickDemoSignIn: (role: 'student' | 'teacher' | 'admin') => void;
  signOut: () => void;

  // Student registration (public)
  registerStudent: (input: {
    fullName: string;
    phone: string;
    courseId: string;
    selectedOptionLabel: string;
    password: string;
    notes?: string;
  }) => { ok: boolean; student?: Student; error?: string };

  // Contact inquiry (public)
  submitContactMessage: (input: {
    name: string;
    phone: string;
    subject: string;
    message: string;
  }) => void;

  // Teachers CRUD (Admin)
  addTeacher: (teacher: Omit<Teacher, 'id'>) => void;
  updateTeacher: (id: string, updates: Partial<Omit<Teacher, 'id'>>) => void;
  removeTeacher: (id: string) => void;

  // Students & Registrations (Admin)
  addStudent: (input: {
    fullName: string;
    phone: string;
    courseId: string;
    selectedOptionLabel: string;
    password?: string;
  }) => void;
  updateStudent: (id: string, updates: Partial<Omit<Student, 'id'>>) => void;
  removeStudent: (id: string) => void;
  updateRegistrationStatus: (id: string, status: RegistrationEntry['status']) => void;
  removeRegistration: (id: string) => void;

  // Courses CRUD (Admin)
  updateCourse: (id: string, updates: Partial<Omit<Course, 'id'>>) => void;
  addCourse: (course: Omit<Course, 'id'>) => void;
  removeCourse: (id: string) => void;

  // Planning CRUD (Teacher & Admin)
  addPlan: (plan: Omit<PlanItem, 'id' | 'createdAt'>) => void;
  updatePlan: (id: string, updates: Partial<Omit<PlanItem, 'id'>>) => void;
  removePlan: (id: string) => void;

  // Attendance (Teacher & Admin)
  saveAttendance: (entry: {
    studentId: string;
    courseId: string;
    date: string;
    status: AttendanceStatus;
    note: string;
    markedBy: string;
  }) => void;

  // Announcements CRUD (Admin & Teacher)
  addAnnouncement: (input: {
    title: string;
    message: string;
    category: AnnouncementCategory;
    courseId?: string;
    authorName: string;
    authorRole: 'admin' | 'teacher';
    isPublic: boolean;
  }) => void;
  updateAnnouncement: (id: string, updates: Partial<Omit<Announcement, 'id'>>) => void;
  removeAnnouncement: (id: string) => void;

  // Reset demo data
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadStoredData(): CenterStoreData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STORE_DATA;
    const parsed = JSON.parse(raw) as Partial<CenterStoreData>;
    return {
      courses: Array.isArray(parsed.courses) && parsed.courses.length > 0 ? parsed.courses : INITIAL_STORE_DATA.courses,
      teachers: Array.isArray(parsed.teachers) ? parsed.teachers : INITIAL_STORE_DATA.teachers,
      students: Array.isArray(parsed.students) ? parsed.students : INITIAL_STORE_DATA.students,
      registrations: Array.isArray(parsed.registrations) ? parsed.registrations : INITIAL_STORE_DATA.registrations,
      plans: Array.isArray(parsed.plans) ? parsed.plans : INITIAL_STORE_DATA.plans,
      attendance: Array.isArray(parsed.attendance) ? parsed.attendance : INITIAL_STORE_DATA.attendance,
      announcements: Array.isArray(parsed.announcements) ? parsed.announcements : INITIAL_STORE_DATA.announcements,
      contactMessages: Array.isArray(parsed.contactMessages) ? parsed.contactMessages : [],
    };
  } catch {
    return INITIAL_STORE_DATA;
  }
}

function loadSession(): SessionUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SessionUser;
  } catch {
    return null;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<CenterStoreData>(() => loadStoredData());
  const [currentUser, setCurrentUser] = useState<SessionUser | null>(() => loadSession());
  const [page, setPageState] = useState<PageRoute>('home');
  const [preselectedCourseId, setPreselectedCourseId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors in restricted preview sandboxes
    }
  }, [data]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [currentUser]);

  const setPage = (nextPage: PageRoute) => {
    setPageState(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToRegisterWithCourse = (courseId?: string) => {
    setPreselectedCourseId(courseId || null);
    setPage('register');
  };

  const signIn = (usernameOrPhone: string, password: string): { ok: boolean; error?: string } => {
    const cleanId = usernameOrPhone.trim().toLowerCase();
    const cleanPass = password.trim();

    if (!cleanId || !cleanPass) {
      return { ok: false, error: 'Please enter both your login name/phone and password.' };
    }

    // Admin check
    if (cleanId === 'admin' && cleanPass === 'demo') {
      const session: SessionUser = {
        id: 'admin-1',
        role: 'admin',
        name: 'Center Admin (placeholder)',
        username: 'admin',
      };
      setCurrentUser(session);
      setPage('dashboard');
      return { ok: true };
    }

    // Teacher check
    const teacher = data.teachers.find(
      (t) =>
        (t.username.toLowerCase() === cleanId ||
          t.name.toLowerCase() === cleanId ||
          t.phone.toLowerCase() === cleanId) &&
        t.password === cleanPass
    );
    if (teacher) {
      const session: SessionUser = {
        id: teacher.id,
        role: 'teacher',
        name: teacher.name,
        username: teacher.username,
      };
      setCurrentUser(session);
      setPage('dashboard');
      return { ok: true };
    }

    // Student check (by username, phone, or full name)
    const student = data.students.find(
      (s) =>
        (s.username.toLowerCase() === cleanId ||
          s.phone.toLowerCase() === cleanId ||
          s.fullName.toLowerCase() === cleanId) &&
        s.password === cleanPass
    );
    if (student) {
      const session: SessionUser = {
        id: student.id,
        role: 'student',
        name: student.fullName,
        username: student.username,
        courseId: student.courseId,
      };
      setCurrentUser(session);
      setPage('dashboard');
      return { ok: true };
    }

    return {
      ok: false,
      error: 'Invalid login details. Try one of the Demo Preview Mode accounts listed below, or register as a new student.',
    };
  };

  const quickDemoSignIn = (role: 'student' | 'teacher' | 'admin') => {
    if (role === 'admin') {
      setCurrentUser({
        id: 'admin-1',
        role: 'admin',
        name: 'Center Admin (placeholder)',
        username: 'admin',
      });
      setPage('dashboard');
      return;
    }

    if (role === 'teacher') {
      const primaryTeacher = data.teachers[0];
      setCurrentUser({
        id: primaryTeacher ? primaryTeacher.id : 'teacher-1',
        role: 'teacher',
        name: primaryTeacher ? primaryTeacher.name : 'Keyboard Teacher (placeholder)',
        username: primaryTeacher ? primaryTeacher.username : 'teacher',
      });
      setPage('dashboard');
      return;
    }

    const primaryStudent = data.students[0];
    setCurrentUser({
      id: primaryStudent ? primaryStudent.id : 'student-demo-1',
      role: 'student',
      name: primaryStudent ? primaryStudent.fullName : 'Demo Student (placeholder)',
      username: primaryStudent ? primaryStudent.username : 'student',
      courseId: primaryStudent ? primaryStudent.courseId : 'course-keyboard',
    });
    setPage('dashboard');
  };

  const signOut = () => {
    setCurrentUser(null);
    setPage('home');
  };

  const registerStudent = (input: {
    fullName: string;
    phone: string;
    courseId: string;
    selectedOptionLabel: string;
    password: string;
    notes?: string;
  }) => {
    const fullName = input.fullName.trim();
    const phone = input.phone.trim();
    const password = input.password.trim();

    if (!fullName || !phone || !input.courseId || !password) {
      return { ok: false, error: 'Please complete your name, phone number, course, and password.' };
    }

    const course = data.courses.find((c) => c.id === input.courseId && c.status === 'available');
    if (!course) {
      return { ok: false, error: 'Selected course is not available for registration.' };
    }

    const studentId = makeId('student');
    const cleanPhoneLogin = phone.replace(/\s+/g, '');
    const newStudent: Student = {
      id: studentId,
      fullName,
      phone,
      username: cleanPhoneLogin,
      password,
      courseId: course.id,
      courseName: course.name,
      selectedOptionLabel: input.selectedOptionLabel || course.priceSummary,
      status: 'Active',
      registeredAt: todayISO(),
    };

    const newRegistration: RegistrationEntry = {
      id: makeId('reg'),
      studentId,
      fullName,
      phone,
      courseId: course.id,
      courseName: course.name,
      selectedOptionLabel: input.selectedOptionLabel || course.priceSummary,
      notes: input.notes?.trim() || '',
      status: 'New',
      submittedAt: todayISO(),
    };

    setData((prev) => ({
      ...prev,
      students: [newStudent, ...prev.students],
      registrations: [newRegistration, ...prev.registrations],
    }));

    return { ok: true, student: newStudent };
  };

  const submitContactMessage = (input: {
    name: string;
    phone: string;
    subject: string;
    message: string;
  }) => {
    const msg: ContactMessage = {
      id: makeId('msg'),
      name: input.name.trim(),
      phone: input.phone.trim(),
      subject: input.subject.trim(),
      message: input.message.trim(),
      createdAt: todayISO(),
    };
    setData((prev) => ({
      ...prev,
      contactMessages: [msg, ...prev.contactMessages],
    }));
  };

  // Teachers CRUD
  const addTeacher = (teacher: Omit<Teacher, 'id'>) => {
    setData((prev) => ({
      ...prev,
      teachers: [{ ...teacher, id: makeId('teacher') }, ...prev.teachers],
    }));
  };

  const updateTeacher = (id: string, updates: Partial<Omit<Teacher, 'id'>>) => {
    setData((prev) => ({
      ...prev,
      teachers: prev.teachers.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    }));
  };

  const removeTeacher = (id: string) => {
    setData((prev) => ({
      ...prev,
      teachers: prev.teachers.filter((t) => t.id !== id),
    }));
  };

  // Students & Registrations
  const addStudent = (input: {
    fullName: string;
    phone: string;
    courseId: string;
    selectedOptionLabel: string;
    password?: string;
  }) => {
    const course = data.courses.find((c) => c.id === input.courseId);
    const courseName = course ? course.name : 'Keyboard';
    const studentId = makeId('student');
    const newStudent: Student = {
      id: studentId,
      fullName: input.fullName.trim(),
      phone: input.phone.trim() || '[Phone number — to be added]',
      username: input.phone.trim().replace(/\s+/g, '') || makeId('user'),
      password: input.password?.trim() || 'demo',
      courseId: input.courseId,
      courseName,
      selectedOptionLabel: input.selectedOptionLabel || (course?.priceSummary ?? ''),
      status: 'Active',
      registeredAt: todayISO(),
    };
    setData((prev) => ({
      ...prev,
      students: [newStudent, ...prev.students],
    }));
  };

  const updateStudent = (id: string, updates: Partial<Omit<Student, 'id'>>) => {
    setData((prev) => ({
      ...prev,
      students: prev.students.map((s) => {
        if (s.id !== id) return s;
        const nextCourseId = updates.courseId ?? s.courseId;
        const courseObj = prev.courses.find((c) => c.id === nextCourseId);
        return {
          ...s,
          ...updates,
          courseName: updates.courseName ?? (courseObj ? courseObj.name : s.courseName),
        };
      }),
    }));
  };

  const removeStudent = (id: string) => {
    setData((prev) => ({
      ...prev,
      students: prev.students.filter((s) => s.id !== id),
      attendance: prev.attendance.filter((a) => a.studentId !== id),
    }));
  };

  const updateRegistrationStatus = (id: string, status: RegistrationEntry['status']) => {
    setData((prev) => ({
      ...prev,
      registrations: prev.registrations.map((r) => (r.id === id ? { ...r, status } : r)),
    }));
  };

  const removeRegistration = (id: string) => {
    setData((prev) => ({
      ...prev,
      registrations: prev.registrations.filter((r) => r.id !== id),
    }));
  };

  // Courses CRUD
  const updateCourse = (id: string, updates: Partial<Omit<Course, 'id'>>) => {
    setData((prev) => ({
      ...prev,
      courses: prev.courses.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    }));
  };

  const addCourse = (course: Omit<Course, 'id'>) => {
    setData((prev) => ({
      ...prev,
      courses: [...prev.courses, { ...course, id: makeId('course') }],
    }));
  };

  const removeCourse = (id: string) => {
    setData((prev) => ({
      ...prev,
      courses: prev.courses.filter((c) => c.id !== id),
    }));
  };

  // Planning CRUD
  const addPlan = (plan: Omit<PlanItem, 'id' | 'createdAt'>) => {
    const newPlan: PlanItem = {
      ...plan,
      id: makeId('plan'),
      createdAt: todayISO(),
    };
    setData((prev) => ({
      ...prev,
      plans: [newPlan, ...prev.plans],
    }));
  };

  const updatePlan = (id: string, updates: Partial<Omit<PlanItem, 'id'>>) => {
    setData((prev) => ({
      ...prev,
      plans: prev.plans.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }));
  };

  const removePlan = (id: string) => {
    setData((prev) => ({
      ...prev,
      plans: prev.plans.filter((p) => p.id !== id),
    }));
  };

  // Attendance
  const saveAttendance = (entry: {
    studentId: string;
    courseId: string;
    date: string;
    status: AttendanceStatus;
    note: string;
    markedBy: string;
  }) => {
    setData((prev) => {
      const student = prev.students.find((s) => s.id === entry.studentId);
      const course = prev.courses.find((c) => c.id === entry.courseId);
      const existingIndex = prev.attendance.findIndex(
        (a) =>
          a.studentId === entry.studentId &&
          a.courseId === entry.courseId &&
          a.date === entry.date
      );

      const record: AttendanceRecord = {
        id: existingIndex >= 0 ? prev.attendance[existingIndex].id : makeId('att'),
        studentId: entry.studentId,
        studentName: student ? student.fullName : 'Student',
        courseId: entry.courseId,
        courseName: course ? course.name : 'Course',
        date: entry.date,
        status: entry.status,
        note: entry.note.trim(),
        markedBy: entry.markedBy,
      };

      if (existingIndex >= 0) {
        const updated = [...prev.attendance];
        updated[existingIndex] = record;
        return { ...prev, attendance: updated };
      }

      return { ...prev, attendance: [record, ...prev.attendance] };
    });
  };

  // Announcements CRUD
  const addAnnouncement = (input: {
    title: string;
    message: string;
    category: AnnouncementCategory;
    courseId?: string;
    authorName: string;
    authorRole: 'admin' | 'teacher';
    isPublic: boolean;
  }) => {
    const course = input.courseId ? data.courses.find((c) => c.id === input.courseId) : undefined;
    const item: Announcement = {
      id: makeId('ann'),
      title: input.title.trim(),
      message: input.message.trim(),
      category: input.category,
      courseId: input.courseId,
      courseName: course?.name,
      authorName: input.authorName,
      authorRole: input.authorRole,
      createdAt: todayISO(),
      isPublic: input.isPublic,
    };
    setData((prev) => ({
      ...prev,
      announcements: [item, ...prev.announcements],
    }));
  };

  const updateAnnouncement = (id: string, updates: Partial<Omit<Announcement, 'id'>>) => {
    setData((prev) => ({
      ...prev,
      announcements: prev.announcements.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    }));
  };

  const removeAnnouncement = (id: string) => {
    setData((prev) => ({
      ...prev,
      announcements: prev.announcements.filter((a) => a.id !== id),
    }));
  };

  const resetDemoData = () => {
    setData(INITIAL_STORE_DATA);
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SESSION_KEY);
  };

  return (
    <StoreContext.Provider
      value={{
        data,
        currentUser,
        page,
        preselectedCourseId,
        setPage,
        goToRegisterWithCourse,
        signIn,
        quickDemoSignIn,
        signOut,
        registerStudent,
        submitContactMessage,
        addTeacher,
        updateTeacher,
        removeTeacher,
        addStudent,
        updateStudent,
        removeStudent,
        updateRegistrationStatus,
        removeRegistration,
        updateCourse,
        addCourse,
        removeCourse,
        addPlan,
        updatePlan,
        removePlan,
        saveAttendance,
        addAnnouncement,
        updateAnnouncement,
        removeAnnouncement,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
