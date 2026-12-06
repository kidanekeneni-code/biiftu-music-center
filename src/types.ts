export type UserRole = 'student' | 'teacher' | 'admin';

export type PageRoute =
  | 'home'
  | 'about'
  | 'courses'
  | 'announcements'
  | 'works'
  | 'contact'
  | 'register'
  | 'signin'
  | 'dashboard';

export type CourseStatus = 'available' | 'coming_soon';
export type CourseCategory = 'training' | 'rental';
export type CourseIconKey =
  | 'keyboard'
  | 'guitar'
  | 'vocal'
  | 'mixer'
  | 'rental'
  | 'saxophone'
  | 'english';

export interface CourseOption {
  id: string;
  label: string;
  priceText: string;
  durationText: string;
  note?: string;
}

export interface Course {
  id: string;
  name: string;
  shortTitle: string;
  category: CourseCategory;
  status: CourseStatus;
  priceSummary: string;
  durationSummary: string;
  description: string;
  icon: CourseIconKey;
  options: CourseOption[];
}

export interface Teacher {
  id: string;
  name: string;
  username: string;
  password: string;
  phone: string;
  courseIds: string[];
  roleNote: string;
}

export interface Student {
  id: string;
  fullName: string;
  phone: string;
  username: string;
  password: string;
  courseId: string;
  courseName: string;
  selectedOptionLabel: string;
  status: 'Active' | 'Pending';
  registeredAt: string;
}

export interface RegistrationEntry {
  id: string;
  studentId: string;
  fullName: string;
  phone: string;
  courseId: string;
  courseName: string;
  selectedOptionLabel: string;
  notes: string;
  status: 'New' | 'Reviewed' | 'Enrolled';
  submittedAt: string;
}

export interface PlanItem {
  id: string;
  courseId: string;
  courseName: string;
  title: string;
  scheduleTime: string;
  topic: string;
  notes: string;
  createdBy: string;
  createdAt: string;
}

export type AttendanceStatus = 'Present' | 'Absent' | 'Late';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  date: string;
  status: AttendanceStatus;
  note: string;
  markedBy: string;
}

export type AnnouncementCategory = 'graduation' | 'general' | 'class';

export interface Announcement {
  id: string;
  title: string;
  message: string;
  category: AnnouncementCategory;
  courseId?: string;
  courseName?: string;
  authorName: string;
  authorRole: 'admin' | 'teacher';
  createdAt: string;
  isPublic: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface SessionUser {
  id: string;
  role: UserRole;
  name: string;
  username: string;
  courseId?: string;
}

export interface CenterStoreData {
  courses: Course[];
  teachers: Teacher[];
  students: Student[];
  registrations: RegistrationEntry[];
  plans: PlanItem[];
  attendance: AttendanceRecord[];
  announcements: Announcement[];
  contactMessages: ContactMessage[];
}
