import React, { useState } from 'react';
import { LogOut, Pencil, RotateCcw, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AnnouncementCategory, CourseStatus, RegistrationEntry, Teacher } from '../types';

type AdminTab =
  | 'overview'
  | 'students'
  | 'teachers'
  | 'courses'
  | 'planning'
  | 'announcements'
  | 'registrations';

export const AdminDashboard: React.FC = () => {
  const {
    data,
    currentUser,
    signOut,
    addStudent,
    updateStudent,
    removeStudent,
    addTeacher,
    updateTeacher,
    removeTeacher,
    addCourse,
    updateCourse,
    removeCourse,
    addPlan,
    removePlan,
    addAnnouncement,
    removeAnnouncement,
    updateRegistrationStatus,
    removeRegistration,
    resetDemoData,
    setPage,
  } = useStore();

  const [tab, setTab] = useState<AdminTab>('overview');

  // --- Student form state ---
  const availableCourses = data.courses.filter((c) => c.status === 'available');
  const [stName, setStName] = useState('');
  const [stPhone, setStPhone] = useState('');
  const [stCourseId, setStCourseId] = useState(availableCourses[0]?.id || 'course-keyboard');
  const [stPassword, setStPassword] = useState('demo');
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);

  // --- Teacher form state ---
  const [tcName, setTcName] = useState('');
  const [tcPhone, setTcPhone] = useState('[Phone number — to be added]');
  const [tcUsername, setTcUsername] = useState('');
  const [tcPassword, setTcPassword] = useState('demo');
  const [tcCourseIds, setTcCourseIds] = useState<string[]>(['course-keyboard']);
  const [tcNote, setTcNote] = useState('');
  const [editingTeacherId, setEditingTeacherId] = useState<string | null>(null);

  // --- Course form state ---
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [csName, setCsName] = useState('');
  const [csPrice, setCsPrice] = useState('');
  const [csDuration, setCsDuration] = useState('');
  const [csDesc, setCsDesc] = useState('');
  const [csStatus, setCsStatus] = useState<CourseStatus>('available');

  // --- Planning form state ---
  const [plCourseId, setPlCourseId] = useState(availableCourses[0]?.id || 'course-keyboard');
  const [plTitle, setPlTitle] = useState('');
  const [plTime, setPlTime] = useState('[Class time — to be added]');
  const [plTopic, setPlTopic] = useState('');
  const [plNotes, setPlNotes] = useState('');

  // --- Announcements form state ---
  const [anTitle, setAnTitle] = useState('');
  const [anMessage, setAnMessage] = useState('');
  const [anCategory, setAnCategory] = useState<AnnouncementCategory>('graduation');
  const [anSavedNotice, setAnSavedNotice] = useState('');

  if (!currentUser) return null;

  /* ---------- Handlers ---------- */
  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stName.trim()) return;
    const chosenCourse = data.courses.find((c) => c.id === stCourseId);
    if (editingStudentId) {
      updateStudent(editingStudentId, {
        fullName: stName.trim(),
        phone: stPhone.trim() || '[Phone number — to be added]',
        courseId: stCourseId,
        courseName: chosenCourse?.name || 'Keyboard',
        selectedOptionLabel: chosenCourse?.priceSummary || '',
      });
      setEditingStudentId(null);
    } else {
      addStudent({
        fullName: stName,
        phone: stPhone,
        courseId: stCourseId,
        selectedOptionLabel: chosenCourse?.priceSummary || '',
        password: stPassword,
      });
    }
    setStName('');
    setStPhone('');
    setStPassword('demo');
  };

  const handleEditTeacherStart = (teacher: Teacher) => {
    setEditingTeacherId(teacher.id);
    setTcName(teacher.name);
    setTcPhone(teacher.phone);
    setTcUsername(teacher.username);
    setTcPassword(teacher.password);
    setTcCourseIds(teacher.courseIds);
    setTcNote(teacher.roleNote);
  };

  const handleToggleTeacherCourse = (cid: string) => {
    setTcCourseIds((prev) =>
      prev.includes(cid) ? prev.filter((id) => id !== cid) : [...prev, cid]
    );
  };

  const handleSaveTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tcName.trim()) return;
    const payload = {
      name: tcName.trim(),
      phone: tcPhone.trim() || '[Phone number — to be added]',
      username: tcUsername.trim() || tcName.trim().toLowerCase().replace(/\s+/g, '-'),
      password: tcPassword.trim() || 'demo',
      courseIds: tcCourseIds.length > 0 ? tcCourseIds : ['course-keyboard'],
      roleNote: tcNote.trim() || 'Teacher at Biiftu Music Center',
    };
    if (editingTeacherId) {
      updateTeacher(editingTeacherId, payload);
      setEditingTeacherId(null);
    } else {
      addTeacher(payload);
    }
    setTcName('');
    setTcPhone('[Phone number — to be added]');
    setTcUsername('');
    setTcPassword('demo');
    setTcCourseIds(['course-keyboard']);
    setTcNote('');
  };

  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!csName.trim()) return;
    if (editingCourseId) {
      const nextPrice =
        csPrice.trim() || (csStatus === 'coming_soon' ? 'Coming soon' : '1,000 ETB/month');
      const nextDuration =
        csDuration.trim() || (csStatus === 'coming_soon' ? 'Not available yet' : 'Monthly');
      updateCourse(editingCourseId, {
        name: csName.trim(),
        shortTitle: csName.trim(),
        priceSummary: nextPrice,
        durationSummary: nextDuration,
        description: csDesc.trim(),
        status: csStatus,
        options:
          csStatus === 'available'
            ? [
                {
                  id: `opt-${editingCourseId}`,
                  label: `${csName.trim()} — ${nextPrice}`,
                  priceText: nextPrice,
                  durationText: nextDuration,
                },
              ]
            : [],
      });
      setEditingCourseId(null);
    } else {
      addCourse({
        name: csName.trim(),
        shortTitle: csName.trim(),
        category: 'training',
        status: csStatus,
        priceSummary: csPrice.trim() || (csStatus === 'coming_soon' ? 'Coming soon' : '1,000 ETB/month'),
        durationSummary: csDuration.trim() || (csStatus === 'coming_soon' ? 'Not available yet' : 'Monthly'),
        description: csDesc.trim() || 'Training program at Biiftu Music Center.',
        icon: 'keyboard',
        options:
          csStatus === 'available'
            ? [
                {
                  id: `opt-${Date.now()}`,
                  label: `${csName.trim()} — ${csPrice.trim() || '1,000 ETB/month'}`,
                  priceText: csPrice.trim() || '1,000 ETB/month',
                  durationText: csDuration.trim() || 'Monthly',
                },
              ]
            : [],
      });
    }
    setCsName('');
    setCsPrice('');
    setCsDuration('');
    setCsDesc('');
    setCsStatus('available');
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plTitle.trim() || !plTopic.trim()) return;
    const course = data.courses.find((c) => c.id === plCourseId);
    addPlan({
      courseId: plCourseId,
      courseName: course?.name || 'Course',
      title: plTitle.trim(),
      scheduleTime: plTime.trim() || '[Class time — to be added]',
      topic: plTopic.trim(),
      notes: plNotes.trim(),
      createdBy: 'Center Admin (placeholder)',
    });
    setPlTitle('');
    setPlTopic('');
    setPlNotes('');
  };

  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!anTitle.trim() || !anMessage.trim()) return;
    addAnnouncement({
      title: anTitle,
      message: anMessage,
      category: anCategory,
      authorName: 'Center Admin (placeholder)',
      authorRole: 'admin',
      isPublic: true,
    });
    setAnTitle('');
    setAnMessage('');
    setAnSavedNotice(
      anCategory === 'graduation'
        ? 'Graduation announcement published. It is now live on the visitor landing page and Announcements page.'
        : 'Announcement published to visitors and students.'
    );
  };

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'students', label: `Students (${data.students.length})` },
    { id: 'teachers', label: `Teachers (${data.teachers.length})` },
    { id: 'courses', label: `Courses (${data.courses.length})` },
    { id: 'planning', label: `Planning (${data.plans.length})` },
    { id: 'announcements', label: `Announcements (${data.announcements.length})` },
    { id: 'registrations', label: `Registrations (${data.registrations.length})` },
  ];

  const graduationCount = data.announcements.filter((a) => a.category === 'graduation').length;

  return (
    <div className="bg-black text-[#F5F2EB] min-h-[82vh] py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#D4AF37]/25">
          <div>
            <p className="text-xs text-[#D4AF37] tracking-[0.14em] uppercase">
              Admin Dashboard · Biiftu Music Center (Demo Preview Mode)
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#F5F2EB] mt-1">
              Center Management
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                resetDemoData();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs border border-white/20 text-[#A39B8E] hover:text-[#E8DCC3] hover:border-[#D4AF37]/50 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
            </button>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-[0.14em] uppercase border border-[#D4AF37]/50 text-[#E8DCC3] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setAnSavedNotice('');
              }}
              className={`px-4 py-2 text-xs tracking-wide transition-colors whitespace-nowrap cursor-pointer ${
                tab === item.id
                  ? 'bg-[#D4AF37] text-black font-semibold'
                  : 'border border-[#D4AF37]/25 bg-[#0A0A0A] text-[#E8DCC3] hover:border-[#D4AF37]/60'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW */}
        {tab === 'overview' && (
          <div className="mt-8 space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5">
                <p className="text-xs text-[#A39B8E]">Students</p>
                <p className="font-mono tabular-nums text-3xl text-[#F5F2EB] mt-2">
                  {data.students.length}
                </p>
              </div>
              <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5">
                <p className="text-xs text-[#A39B8E]">Teachers</p>
                <p className="font-mono tabular-nums text-3xl text-[#F5F2EB] mt-2">
                  {data.teachers.length}
                </p>
              </div>
              <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5">
                <p className="text-xs text-[#A39B8E]">Registrations</p>
                <p className="font-mono tabular-nums text-3xl text-[#D4AF37] mt-2">
                  {data.registrations.length}
                </p>
              </div>
              <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5">
                <p className="text-xs text-[#A39B8E]">Planning Entries</p>
                <p className="font-mono tabular-nums text-3xl text-[#F5F2EB] mt-2">
                  {data.plans.length}
                </p>
              </div>
              <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5">
                <p className="text-xs text-[#A39B8E]">Graduation Posts</p>
                <p className="font-mono tabular-nums text-3xl text-[#E8DCC3] mt-2">
                  {graduationCount}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-6">
                <h2 className="font-serif text-2xl text-[#F5F2EB]">Manage Teachers</h2>
                <p className="text-xs text-[#A39B8E] mt-2 leading-relaxed">
                  Replace the initial placeholder teachers with real teacher names and phone
                  numbers, add new teachers, or remove teachers.
                </p>
                <button
                  type="button"
                  onClick={() => setTab('teachers')}
                  className="mt-5 px-4 py-2 text-xs uppercase tracking-[0.14em] border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black cursor-pointer"
                >
                  Open Teachers
                </button>
              </div>

              <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-6">
                <h2 className="font-serif text-2xl text-[#F5F2EB]">Post Graduation News</h2>
                <p className="text-xs text-[#A39B8E] mt-2 leading-relaxed">
                  When the first round graduates, post a Graduation announcement here — it
                  immediately appears in the public Announcements section on the landing page.
                </p>
                <button
                  type="button"
                  onClick={() => setTab('announcements')}
                  className="mt-5 px-4 py-2 text-xs uppercase tracking-[0.14em] border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black cursor-pointer"
                >
                  Open Announcements
                </button>
              </div>

              <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-6">
                <h2 className="font-serif text-2xl text-[#F5F2EB]">Review Registrations</h2>
                <p className="text-xs text-[#A39B8E] mt-2 leading-relaxed">
                  View new student registrations and contact inquiries submitted by visitors.
                </p>
                <button
                  type="button"
                  onClick={() => setTab('registrations')}
                  className="mt-5 px-4 py-2 text-xs uppercase tracking-[0.14em] border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black cursor-pointer"
                >
                  View Registrations
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MANAGE STUDENTS */}
        {tab === 'students' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSaveStudent}
              className="lg:col-span-4 border border-[#D4AF37]/30 bg-[#0A0A0A] p-6 space-y-4 self-start"
            >
              <h2 className="font-serif text-2xl text-[#F5F2EB]">
                {editingStudentId ? 'Edit Student' : 'Add Student'}
              </h2>
              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Full Name</label>
                <input
                  type="text"
                  value={stName}
                  onChange={(e) => setStName(e.target.value)}
                  placeholder="Student full name"
                  required
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Phone Number</label>
                <input
                  type="text"
                  value={stPhone}
                  onChange={(e) => setStPhone(e.target.value)}
                  placeholder="[Phone number — to be added]"
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Course</label>
                <select
                  value={stCourseId}
                  onChange={(e) => setStCourseId(e.target.value)}
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                >
                  {availableCourses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              {!editingStudentId && (
                <div>
                  <label className="block text-xs text-[#A39B8E] mb-1">Login Password</label>
                  <input
                    type="text"
                    value={stPassword}
                    onChange={(e) => setStPassword(e.target.value)}
                    className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                  />
                </div>
              )}
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 text-xs uppercase tracking-[0.14em] bg-[#D4AF37] text-black font-semibold hover:bg-[#E5C96E] cursor-pointer"
                >
                  {editingStudentId ? 'Update Student' : 'Add Student'}
                </button>
                {editingStudentId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingStudentId(null);
                      setStName('');
                      setStPhone('');
                    }}
                    className="px-4 py-2.5 text-xs border border-white/20 text-[#A39B8E] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-8 border border-[#D4AF37]/25 bg-[#0A0A0A] overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#D4AF37]/20 text-xs text-[#A39B8E]">
                    <th className="py-3.5 px-4">Student</th>
                    <th className="py-3.5 px-4">Phone</th>
                    <th className="py-3.5 px-4">Course</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {data.students.map((st) => (
                    <tr key={st.id} className="hover:bg-white/[0.02]">
                      <td className="py-3.5 px-4">
                        <p className="text-[#F5F2EB] font-medium">{st.fullName}</p>
                        <p className="text-xs text-[#A39B8E] font-mono">
                          Login: {st.username} · {st.registeredAt}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#E8DCC3]">{st.phone}</td>
                      <td className="py-3.5 px-4">
                        <p className="text-xs text-[#D4AF37]">{st.courseName}</p>
                        <p className="text-xs text-[#A39B8E]">{st.selectedOptionLabel}</p>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingStudentId(st.id);
                            setStName(st.fullName);
                            setStPhone(st.phone);
                            setStCourseId(st.courseId);
                          }}
                          className="p-2 text-[#E8DCC3] hover:text-[#D4AF37] cursor-pointer"
                          aria-label="Edit student"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeStudent(st.id)}
                          className="p-2 text-[#A39B8E] hover:text-red-400 cursor-pointer"
                          aria-label="Remove student"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: MANAGE TEACHERS (Add, Change, Remove) */}
        {tab === 'teachers' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSaveTeacher}
              className="lg:col-span-5 border border-[#D4AF37]/30 bg-[#0A0A0A] p-6 space-y-4 self-start"
            >
              <h2 className="font-serif text-2xl text-[#F5F2EB]">
                {editingTeacherId ? 'Change Teacher Details' : 'Add New Teacher'}
              </h2>
              <p className="text-xs text-[#A39B8E]">
                Initial teachers are placeholders. You can add, edit, or remove teachers at any
                time.
              </p>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Teacher Name</label>
                <input
                  type="text"
                  value={tcName}
                  onChange={(e) => setTcName(e.target.value)}
                  placeholder="e.g. Keyboard Teacher (placeholder)"
                  required
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#A39B8E] mb-1">Login Username</label>
                  <input
                    type="text"
                    value={tcUsername}
                    onChange={(e) => setTcUsername(e.target.value)}
                    placeholder="e.g. teacher-piano"
                    className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A39B8E] mb-1">Password</label>
                  <input
                    type="text"
                    value={tcPassword}
                    onChange={(e) => setTcPassword(e.target.value)}
                    className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Phone Number</label>
                <input
                  type="text"
                  value={tcPhone}
                  onChange={(e) => setTcPhone(e.target.value)}
                  placeholder="[Phone number — to be added]"
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-2">Assigned Courses</label>
                <div className="flex flex-wrap gap-2">
                  {availableCourses.map((c) => {
                    const checked = tcCourseIds.includes(c.id);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleToggleTeacherCourse(c.id)}
                        className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]'
                            : 'bg-black border-white/15 text-[#A39B8E]'
                        }`}
                      >
                        {c.shortTitle}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Note (optional)</label>
                <input
                  type="text"
                  value={tcNote}
                  onChange={(e) => setTcNote(e.target.value)}
                  placeholder="Role or schedule note"
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 text-xs uppercase tracking-[0.14em] bg-[#D4AF37] text-black font-semibold hover:bg-[#E5C96E] cursor-pointer"
                >
                  {editingTeacherId ? 'Save Changes' : 'Add Teacher'}
                </button>
                {editingTeacherId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingTeacherId(null);
                      setTcName('');
                      setTcPhone('[Phone number — to be added]');
                      setTcUsername('');
                      setTcNote('');
                    }}
                    className="px-4 py-2.5 text-xs border border-white/20 text-[#A39B8E] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {data.teachers.length === 0 ? (
                <p className="border border-[#D4AF37]/20 bg-[#0A0A0A] p-6 text-sm text-[#A39B8E]">
                  No teachers listed. Add a teacher using the form on the left.
                </p>
              ) : (
                data.teachers.map((teacher) => {
                  const courseNames = data.courses
                    .filter((c) => teacher.courseIds.includes(c.id))
                    .map((c) => c.name)
                    .join(', ');
                  return (
                    <div
                      key={teacher.id}
                      className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5 flex items-start justify-between gap-4"
                    >
                      <div>
                        <h3 className="font-serif text-2xl text-[#F5F2EB]">{teacher.name}</h3>
                        <p className="text-xs text-[#D4AF37] mt-1">
                          Courses: {courseNames || 'None assigned'}
                        </p>
                        <p className="text-xs text-[#A39B8E] mt-1">
                          Phone: {teacher.phone} · Login:{' '}
                          <span className="font-mono text-[#E8DCC3]">{teacher.username}</span>
                        </p>
                        {teacher.roleNote && (
                          <p className="text-xs text-[#A39B8E] mt-1.5">{teacher.roleNote}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleEditTeacherStart(teacher)}
                          className="p-2 text-[#E8DCC3] hover:text-[#D4AF37] cursor-pointer"
                          aria-label="Edit teacher"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeTeacher(teacher.id)}
                          className="p-2 text-[#A39B8E] hover:text-red-400 cursor-pointer"
                          aria-label="Remove teacher"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* TAB 4: MANAGE COURSES */}
        {tab === 'courses' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSaveCourse}
              className="lg:col-span-4 border border-[#D4AF37]/30 bg-[#0A0A0A] p-6 space-y-4 self-start"
            >
              <h2 className="font-serif text-2xl text-[#F5F2EB]">
                {editingCourseId ? 'Edit Course' : 'Add Course'}
              </h2>
              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Course Name</label>
                <input
                  type="text"
                  value={csName}
                  onChange={(e) => setCsName(e.target.value)}
                  placeholder="Course title"
                  required
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Availability</label>
                <select
                  value={csStatus}
                  onChange={(e) => setCsStatus(e.target.value as CourseStatus)}
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                >
                  <option value="available">Available Now</option>
                  <option value="coming_soon">Coming Soon</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Price Summary (ETB)</label>
                <input
                  type="text"
                  value={csPrice}
                  onChange={(e) => setCsPrice(e.target.value)}
                  placeholder="e.g. 1,000 ETB/month"
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Duration</label>
                <input
                  type="text"
                  value={csDuration}
                  onChange={(e) => setCsDuration(e.target.value)}
                  placeholder="e.g. Monthly training"
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Description</label>
                <textarea
                  rows={3}
                  value={csDesc}
                  onChange={(e) => setCsDesc(e.target.value)}
                  placeholder="Short description..."
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 text-xs uppercase tracking-[0.14em] bg-[#D4AF37] text-black font-semibold hover:bg-[#E5C96E] cursor-pointer"
                >
                  {editingCourseId ? 'Save Course' : 'Add Course'}
                </button>
                {editingCourseId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCourseId(null);
                      setCsName('');
                      setCsPrice('');
                      setCsDuration('');
                      setCsDesc('');
                    }}
                    className="px-4 py-2.5 text-xs border border-white/20 text-[#A39B8E] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-8 space-y-4">
              {data.courses.map((course) => (
                <div
                  key={course.id}
                  className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-[#A39B8E]">
                      {course.status === 'coming_soon' ? 'Coming Soon' : 'Available Now'} ·{' '}
                      {course.durationSummary}
                    </p>
                    <h3 className="font-serif text-2xl text-[#F5F2EB] mt-1">{course.name}</h3>
                    <p className="text-xs font-mono text-[#D4AF37] mt-1">{course.priceSummary}</p>
                    <p className="text-xs text-[#A39B8E] mt-2">{course.description}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCourseId(course.id);
                        setCsName(course.name);
                        setCsPrice(course.priceSummary);
                        setCsDuration(course.durationSummary);
                        setCsDesc(course.description);
                        setCsStatus(course.status);
                      }}
                      className="p-2 text-[#E8DCC3] hover:text-[#D4AF37] cursor-pointer"
                      aria-label="Edit course"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeCourse(course.id)}
                      className="p-2 text-[#A39B8E] hover:text-red-400 cursor-pointer"
                      aria-label="Remove course"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: MANAGE PLANNING */}
        {tab === 'planning' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSavePlan}
              className="lg:col-span-4 border border-[#D4AF37]/30 bg-[#0A0A0A] p-6 space-y-4 self-start"
            >
              <h2 className="font-serif text-2xl text-[#F5F2EB]">Add Planning Entry</h2>
              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Course</label>
                <select
                  value={plCourseId}
                  onChange={(e) => setPlCourseId(e.target.value)}
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                >
                  {availableCourses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Title</label>
                <input
                  type="text"
                  value={plTitle}
                  onChange={(e) => setPlTitle(e.target.value)}
                  placeholder="e.g. Month 1 Review Session"
                  required
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Schedule / Time</label>
                <input
                  type="text"
                  value={plTime}
                  onChange={(e) => setPlTime(e.target.value)}
                  placeholder="[Class time — to be added]"
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Topic</label>
                <textarea
                  rows={3}
                  value={plTopic}
                  onChange={(e) => setPlTopic(e.target.value)}
                  placeholder="Lesson focus..."
                  required
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Notes</label>
                <input
                  type="text"
                  value={plNotes}
                  onChange={(e) => setPlNotes(e.target.value)}
                  placeholder="Optional note"
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 text-xs uppercase tracking-[0.14em] bg-[#D4AF37] text-black font-semibold hover:bg-[#E5C96E] cursor-pointer"
              >
                Save Planning
              </button>
            </form>

            <div className="lg:col-span-8 space-y-4">
              {data.plans.map((plan) => (
                <div
                  key={plan.id}
                  className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-[#A39B8E]">
                      {plan.courseName} · <span className="text-[#D4AF37]">{plan.scheduleTime}</span>{' '}
                      · By {plan.createdBy}
                    </p>
                    <h3 className="font-serif text-xl text-[#F5F2EB] mt-1">{plan.title}</h3>
                    <p className="text-sm text-[#E8DCC3]/85 mt-1">{plan.topic}</p>
                    {plan.notes && <p className="text-xs text-[#A39B8E] mt-1.5">{plan.notes}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => removePlan(plan.id)}
                    className="p-2 text-[#A39B8E] hover:text-red-400 cursor-pointer"
                    aria-label="Remove planning entry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: MANAGE ANNOUNCEMENTS (Including Graduation Announcements!) */}
        {tab === 'announcements' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handlePostAnnouncement}
              className="lg:col-span-5 border border-[#D4AF37]/35 bg-[#0A0A0A] p-6 space-y-4 self-start"
            >
              <h2 className="font-serif text-2xl text-[#F5F2EB]">Post Announcement</h2>
              <p className="text-xs text-[#A39B8E]">
                Choose &ldquo;Graduation Announcement&rdquo; to publish graduation news directly to
                the public Announcements section on the landing page.
              </p>

              {anSavedNotice && (
                <div className="border border-[#D4AF37]/60 bg-[#D4AF37]/10 p-3 text-xs text-[#E8DCC3] space-y-2">
                  <p>{anSavedNotice}</p>
                  <button
                    type="button"
                    onClick={() => setPage('home')}
                    className="text-[#D4AF37] underline underline-offset-4 cursor-pointer"
                  >
                    View on Landing Page
                  </button>
                </div>
              )}

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Announcement Type</label>
                <select
                  value={anCategory}
                  onChange={(e) => setAnCategory(e.target.value as AnnouncementCategory)}
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                >
                  <option value="graduation">Graduation Announcement (Public)</option>
                  <option value="general">General Center Announcement (Public)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Headline</label>
                <input
                  type="text"
                  value={anTitle}
                  onChange={(e) => setAnTitle(e.target.value)}
                  placeholder="e.g. First Round Graduation Ceremony"
                  required
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1">Announcement Text</label>
                <textarea
                  rows={4}
                  value={anMessage}
                  onChange={(e) => setAnMessage(e.target.value)}
                  placeholder="Write the full announcement..."
                  required
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 text-xs uppercase tracking-[0.14em] bg-[#D4AF37] text-black font-semibold hover:bg-[#E5C96E] cursor-pointer"
              >
                Publish Announcement
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {graduationCount === 0 && (
                <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5 text-xs text-[#C9B28B]">
                  No graduation announcements posted yet — visitors currently see: &ldquo;No
                  graduates yet — our first graduation announcements will appear here.&rdquo;
                </div>
              )}

              {data.announcements.map((item) => (
                <div
                  key={item.id}
                  className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-[#A39B8E]">
                      <span className="text-[#D4AF37] capitalize">{item.category}</span> ·{' '}
                      <span className="font-mono">{item.createdAt}</span> · {item.authorName}
                    </p>
                    <h3 className="font-serif text-xl text-[#F5F2EB] mt-1">{item.title}</h3>
                    <p className="text-sm text-[#E8DCC3]/85 mt-1">{item.message}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeAnnouncement(item.id)}
                    className="p-2 text-[#A39B8E] hover:text-red-400 cursor-pointer"
                    aria-label="Delete announcement"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: REGISTRATIONS & CONTACT MESSAGES */}
        {tab === 'registrations' && (
          <div className="mt-8 space-y-8">
            <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] overflow-x-auto">
              <div className="p-5 border-b border-white/10">
                <h2 className="font-serif text-2xl text-[#F5F2EB]">Student Registrations</h2>
              </div>
              {data.registrations.length === 0 ? (
                <p className="p-6 text-sm text-[#A39B8E]">No registrations submitted yet.</p>
              ) : (
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#D4AF37]/20 text-xs text-[#A39B8E]">
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Name &amp; Phone</th>
                      <th className="py-3 px-4">Course &amp; Track</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Remove</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {data.registrations.map((reg) => (
                      <tr key={reg.id} className="hover:bg-white/[0.02]">
                        <td className="py-3.5 px-4 font-mono tabular-nums text-xs text-[#A39B8E]">
                          {reg.submittedAt}
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="text-[#F5F2EB] font-medium">{reg.fullName}</p>
                          <p className="text-xs text-[#A39B8E]">{reg.phone}</p>
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="text-xs text-[#D4AF37]">{reg.courseName}</p>
                          <p className="text-xs text-[#A39B8E]">{reg.selectedOptionLabel}</p>
                          {reg.notes && (
                            <p className="text-xs text-[#E8DCC3]/70 mt-1">Note: {reg.notes}</p>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            value={reg.status}
                            onChange={(e) =>
                              updateRegistrationStatus(
                                reg.id,
                                e.target.value as RegistrationEntry['status']
                              )
                            }
                            className="bg-black border border-[#D4AF37]/30 px-2.5 py-1 text-xs text-[#E8DCC3]"
                          >
                            <option value="New">New</option>
                            <option value="Reviewed">Reviewed</option>
                            <option value="Enrolled">Enrolled</option>
                          </select>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => removeRegistration(reg.id)}
                            className="p-2 text-[#A39B8E] hover:text-red-400 cursor-pointer"
                            aria-label="Remove registration"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {data.contactMessages.length > 0 && (
              <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-6">
                <h2 className="font-serif text-2xl text-[#F5F2EB] mb-4">Contact Messages</h2>
                <div className="divide-y divide-white/10">
                  {data.contactMessages.map((msg) => (
                    <div key={msg.id} className="py-4 first:pt-0 last:pb-0">
                      <p className="text-xs text-[#A39B8E]">
                        {msg.subject} · <span className="font-mono">{msg.createdAt}</span> ·{' '}
                        {msg.name} ({msg.phone})
                      </p>
                      <p className="text-sm text-[#E8DCC3] mt-1">{msg.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
