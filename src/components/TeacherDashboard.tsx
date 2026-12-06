import React, { useState } from 'react';
import { Check, LogOut, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AttendanceStatus } from '../types';

type TeacherTab = 'classes' | 'attendance' | 'planning' | 'announcements';

export const TeacherDashboard: React.FC = () => {
  const {
    data,
    currentUser,
    signOut,
    saveAttendance,
    addPlan,
    removePlan,
    addAnnouncement,
    removeAnnouncement,
  } = useStore();

  const [tab, setTab] = useState<TeacherTab>('classes');

  const teacher =
    data.teachers.find((t) => t.id === currentUser?.id) ||
    data.teachers.find((t) => t.username === currentUser?.username) ||
    data.teachers[0];

  const myCourses = data.courses.filter(
    (c) => c.status === 'available' && (!teacher || teacher.courseIds.includes(c.id))
  );
  const selectableCourses =
    myCourses.length > 0 ? myCourses : data.courses.filter((c) => c.status === 'available');

  // Attendance state
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    selectableCourses[0]?.id || 'course-keyboard'
  );
  const [attendanceDate, setAttendanceDate] = useState<string>(
    new Date().toISOString().slice(0, 10)
  );
  const [draftStatuses, setDraftStatuses] = useState<Record<string, AttendanceStatus>>({});
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});
  const [attendanceSavedMsg, setAttendanceSavedMsg] = useState('');

  // Planning form state
  const [planCourseId, setPlanCourseId] = useState<string>(
    selectableCourses[0]?.id || 'course-keyboard'
  );
  const [planTitle, setPlanTitle] = useState('');
  const [planTime, setPlanTime] = useState('[Class time — to be added]');
  const [planTopic, setPlanTopic] = useState('');
  const [planNotes, setPlanNotes] = useState('');
  const [planMsg, setPlanMsg] = useState('');

  // Class announcement form state
  const [annCourseId, setAnnCourseId] = useState<string>(
    selectableCourses[0]?.id || 'course-keyboard'
  );
  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');
  const [annMsg, setAnnMsg] = useState('');

  if (!currentUser) return null;

  const teacherName = teacher ? teacher.name : currentUser.name;
  const studentsInSelectedCourse = data.students.filter((s) => s.courseId === selectedCourseId);

  const getStudentStatus = (studentId: string): AttendanceStatus => {
    if (draftStatuses[studentId]) return draftStatuses[studentId];
    const existing = data.attendance.find(
      (a) =>
        a.studentId === studentId &&
        a.courseId === selectedCourseId &&
        a.date === attendanceDate
    );
    return existing ? existing.status : 'Present';
  };

  const getStudentNote = (studentId: string): string => {
    if (draftNotes[studentId] !== undefined) return draftNotes[studentId];
    const existing = data.attendance.find(
      (a) =>
        a.studentId === studentId &&
        a.courseId === selectedCourseId &&
        a.date === attendanceDate
    );
    return existing ? existing.note : '';
  };

  const handleSaveStudentAttendance = (studentId: string) => {
    saveAttendance({
      studentId,
      courseId: selectedCourseId,
      date: attendanceDate,
      status: getStudentStatus(studentId),
      note: getStudentNote(studentId),
      markedBy: teacherName,
    });
    setAttendanceSavedMsg(`Attendance saved for ${attendanceDate}.`);
  };

  const handleSaveAllAttendance = () => {
    studentsInSelectedCourse.forEach((student) => {
      saveAttendance({
        studentId: student.id,
        courseId: selectedCourseId,
        date: attendanceDate,
        status: getStudentStatus(student.id),
        note: getStudentNote(student.id),
        markedBy: teacherName,
      });
    });
    setAttendanceSavedMsg(
      `Saved attendance for ${studentsInSelectedCourse.length} student(s) on ${attendanceDate}.`
    );
  };

  const handleAddPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planTitle.trim() || !planTopic.trim()) return;
    const course = data.courses.find((c) => c.id === planCourseId);
    addPlan({
      courseId: planCourseId,
      courseName: course?.name || 'Course',
      title: planTitle.trim(),
      scheduleTime: planTime.trim() || '[Class time — to be added]',
      topic: planTopic.trim(),
      notes: planNotes.trim(),
      createdBy: teacherName,
    });
    setPlanTitle('');
    setPlanTopic('');
    setPlanNotes('');
    setPlanMsg('Planning item saved and now visible to students.');
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annMessage.trim()) return;
    addAnnouncement({
      title: annTitle,
      message: annMessage,
      category: 'class',
      courseId: annCourseId,
      authorName: teacherName,
      authorRole: 'teacher',
      isPublic: false,
    });
    setAnnTitle('');
    setAnnMessage('');
    setAnnMsg('Announcement posted for students in this class.');
  };

  const myCourseIds = selectableCourses.map((c) => c.id);
  const myPlans = data.plans.filter((p) => myCourseIds.includes(p.courseId));
  const myClassAnnouncements = data.announcements.filter(
    (a) => a.category === 'class' && a.courseId && myCourseIds.includes(a.courseId)
  );

  const tabs: { id: TeacherTab; label: string }[] = [
    { id: 'classes', label: 'My Classes' },
    { id: 'attendance', label: 'Mark Attendance' },
    { id: 'planning', label: 'Post Planning' },
    { id: 'announcements', label: 'Class Announcements' },
  ];

  return (
    <div className="bg-black text-[#F5F2EB] min-h-[80vh] py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#D4AF37]/25">
          <div>
            <p className="text-xs text-[#D4AF37] tracking-[0.14em] uppercase">
              Teacher Dashboard · Demo Preview Mode
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#F5F2EB] mt-1">{teacherName}</h1>
            <p className="text-xs text-[#A39B8E] mt-1">
              Assigned classes: {selectableCourses.map((c) => c.name).join(', ')}
            </p>
          </div>
          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-[0.14em] uppercase border border-[#D4AF37]/50 text-[#E8DCC3] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors self-start sm:self-auto cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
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

        {/* TAB 1: MY CLASSES */}
        {tab === 'classes' && (
          <div className="mt-8 space-y-6">
            {selectableCourses.map((course) => {
              const enrolled = data.students.filter((s) => s.courseId === course.id);
              return (
                <div key={course.id} className="border border-[#D4AF37]/30 bg-[#0A0A0A] p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                    <div>
                      <h2 className="font-serif text-2xl text-[#F5F2EB]">{course.name}</h2>
                      <p className="text-xs text-[#A39B8E] mt-1">{course.priceSummary}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-mono tabular-nums text-[#D4AF37]">
                        {enrolled.length} {enrolled.length === 1 ? 'student' : 'students'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCourseId(course.id);
                          setTab('attendance');
                        }}
                        className="px-4 py-2 text-xs uppercase tracking-[0.12em] border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors cursor-pointer"
                      >
                        Take Attendance
                      </button>
                    </div>
                  </div>

                  {enrolled.length === 0 ? (
                    <p className="pt-4 text-sm text-[#A39B8E]">
                      No students enrolled in this class yet.
                    </p>
                  ) : (
                    <div className="mt-4 divide-y divide-white/5">
                      {enrolled.map((st) => (
                        <div
                          key={st.id}
                          className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                        >
                          <div>
                            <p className="text-[#F5F2EB] font-medium">{st.fullName}</p>
                            <p className="text-xs text-[#A39B8E]">{st.selectedOptionLabel}</p>
                          </div>
                          <p className="text-xs text-[#E8DCC3]">Phone: {st.phone}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: MARK ATTENDANCE */}
        {tab === 'attendance' && (
          <div className="mt-8 space-y-6">
            <div className="border border-[#D4AF37]/30 bg-[#0A0A0A] p-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <div>
                  <label className="block text-xs text-[#A39B8E] mb-1.5">Class / Course</label>
                  <select
                    value={selectedCourseId}
                    onChange={(e) => {
                      setSelectedCourseId(e.target.value);
                      setAttendanceSavedMsg('');
                    }}
                    className="w-full bg-black border border-[#D4AF37]/30 px-3.5 py-2.5 text-sm text-[#F5F2EB] focus:outline-none focus:border-[#D4AF37]"
                  >
                    {selectableCourses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#A39B8E] mb-1.5">Session Date</label>
                  <input
                    type="date"
                    value={attendanceDate}
                    onChange={(e) => {
                      setAttendanceDate(e.target.value);
                      setAttendanceSavedMsg('');
                    }}
                    className="w-full bg-black border border-[#D4AF37]/30 px-3.5 py-2.5 text-sm text-[#F5F2EB] font-mono focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="sm:text-right">
                  <button
                    type="button"
                    disabled={studentsInSelectedCourse.length === 0}
                    onClick={handleSaveAllAttendance}
                    className="w-full sm:w-auto px-6 py-2.5 text-xs tracking-[0.14em] uppercase bg-[#D4AF37] text-black font-semibold hover:bg-[#E5C96E] disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    Save All Attendance
                  </button>
                </div>
              </div>

              {attendanceSavedMsg && (
                <div className="mt-4 border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-4 py-2.5 text-xs text-[#E8DCC3] flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#D4AF37]" />
                  <span>{attendanceSavedMsg}</span>
                </div>
              )}

              <div className="mt-6 divide-y divide-white/10">
                {studentsInSelectedCourse.length === 0 ? (
                  <p className="py-6 text-sm text-[#A39B8E]">
                    No students enrolled in this course yet.
                  </p>
                ) : (
                  studentsInSelectedCourse.map((student) => {
                    const currentStatus = getStudentStatus(student.id);
                    const currentNote = getStudentNote(student.id);
                    return (
                      <div
                        key={student.id}
                        className="py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
                      >
                        <div className="lg:col-span-4">
                          <p className="text-sm font-medium text-[#F5F2EB]">{student.fullName}</p>
                          <p className="text-xs text-[#A39B8E]">{student.phone}</p>
                        </div>

                        <div className="lg:col-span-3 flex gap-1.5">
                          {(['Present', 'Late', 'Absent'] as AttendanceStatus[]).map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() =>
                                setDraftStatuses((prev) => ({ ...prev, [student.id]: st }))
                              }
                              className={`flex-1 py-1.5 text-xs border transition-colors cursor-pointer ${
                                currentStatus === st
                                  ? st === 'Present'
                                    ? 'bg-emerald-900/60 border-emerald-400 text-emerald-200'
                                    : st === 'Late'
                                    ? 'bg-[#D4AF37]/25 border-[#D4AF37] text-[#D4AF37]'
                                    : 'bg-red-950/70 border-red-400 text-red-200'
                                  : 'bg-black border-white/15 text-[#A39B8E] hover:text-[#F5F2EB]'
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>

                        <div className="lg:col-span-3">
                          <input
                            type="text"
                            value={currentNote}
                            onChange={(e) =>
                              setDraftNotes((prev) => ({ ...prev, [student.id]: e.target.value }))
                            }
                            placeholder="Optional note..."
                            className="w-full bg-black border border-[#D4AF37]/25 px-3 py-1.5 text-xs text-[#F5F2EB] placeholder:text-[#A39B8E]/50 focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>

                        <div className="lg:col-span-2 lg:text-right">
                          <button
                            type="button"
                            onClick={() => handleSaveStudentAttendance(student.id)}
                            className="px-4 py-1.5 text-xs uppercase tracking-wider border border-[#D4AF37]/60 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors cursor-pointer"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Recent Attendance Log */}
            <div className="border border-[#D4AF37]/20 bg-[#0A0A0A] p-6">
              <h3 className="font-serif text-xl text-[#F5F2EB] mb-4">Recent Attendance Records</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-[#A39B8E]">
                      <th className="py-2.5 pr-4">Date</th>
                      <th className="py-2.5 pr-4">Student</th>
                      <th className="py-2.5 pr-4">Course</th>
                      <th className="py-2.5 pr-4">Status</th>
                      <th className="py-2.5">Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {data.attendance
                      .filter((a) => myCourseIds.includes(a.courseId))
                      .slice(0, 12)
                      .map((rec) => (
                        <tr key={rec.id}>
                          <td className="py-2.5 pr-4 font-mono tabular-nums text-[#E8DCC3]">
                            {rec.date}
                          </td>
                          <td className="py-2.5 pr-4 text-[#F5F2EB]">{rec.studentName}</td>
                          <td className="py-2.5 pr-4 text-[#A39B8E]">{rec.courseName}</td>
                          <td className="py-2.5 pr-4 font-medium text-[#D4AF37]">{rec.status}</td>
                          <td className="py-2.5 text-[#A39B8E]">{rec.note || '—'}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: POST PLANNING */}
        {tab === 'planning' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleAddPlan}
              className="lg:col-span-5 border border-[#D4AF37]/30 bg-[#0A0A0A] p-6 space-y-4 self-start"
            >
              <h2 className="font-serif text-2xl text-[#F5F2EB]">Add Class Planning</h2>
              {planMsg && <p className="text-xs text-[#D4AF37]">{planMsg}</p>}

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Course</label>
                <select
                  value={planCourseId}
                  onChange={(e) => setPlanCourseId(e.target.value)}
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                >
                  {selectableCourses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Session / Week Title</label>
                <input
                  type="text"
                  value={planTitle}
                  onChange={(e) => setPlanTitle(e.target.value)}
                  placeholder="e.g. Week 2: Chord Progressions"
                  required
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Class Time / Day</label>
                <input
                  type="text"
                  value={planTime}
                  onChange={(e) => setPlanTime(e.target.value)}
                  placeholder="[Class time — to be added]"
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Lesson Topic</label>
                <textarea
                  rows={3}
                  value={planTopic}
                  onChange={(e) => setPlanTopic(e.target.value)}
                  placeholder="What students will practice..."
                  required
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Practice Notes</label>
                <input
                  type="text"
                  value={planNotes}
                  onChange={(e) => setPlanNotes(e.target.value)}
                  placeholder="Optional reminder for students"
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

            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-serif text-2xl text-[#F5F2EB]">Posted Plans for My Classes</h2>
              {myPlans.length === 0 ? (
                <p className="text-sm text-[#A39B8E] border border-[#D4AF37]/20 bg-[#0A0A0A] p-6">
                  No plans posted yet.
                </p>
              ) : (
                myPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs text-[#A39B8E]">
                        {plan.courseName} · <span className="text-[#D4AF37]">{plan.scheduleTime}</span>
                      </p>
                      <h3 className="font-serif text-xl text-[#F5F2EB] mt-1">{plan.title}</h3>
                      <p className="text-sm text-[#E8DCC3]/85 mt-1">{plan.topic}</p>
                      {plan.notes && (
                        <p className="text-xs text-[#A39B8E] mt-2">Note: {plan.notes}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removePlan(plan.id)}
                      className="p-2 text-[#A39B8E] hover:text-red-400 cursor-pointer"
                      aria-label="Delete planning item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 4: CLASS ANNOUNCEMENTS */}
        {tab === 'announcements' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleAddAnnouncement}
              className="lg:col-span-5 border border-[#D4AF37]/30 bg-[#0A0A0A] p-6 space-y-4 self-start"
            >
              <h2 className="font-serif text-2xl text-[#F5F2EB]">Post Class Announcement</h2>
              {annMsg && <p className="text-xs text-[#D4AF37]">{annMsg}</p>}

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Course</label>
                <select
                  value={annCourseId}
                  onChange={(e) => setAnnCourseId(e.target.value)}
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                >
                  {selectableCourses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Title</label>
                <input
                  type="text"
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="e.g. Practice Reminder"
                  required
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Message for Students</label>
                <textarea
                  rows={4}
                  value={annMessage}
                  onChange={(e) => setAnnMessage(e.target.value)}
                  placeholder="Write an update for your students..."
                  required
                  className="w-full bg-black border border-[#D4AF37]/30 px-3 py-2 text-sm text-[#F5F2EB]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 text-xs uppercase tracking-[0.14em] bg-[#D4AF37] text-black font-semibold hover:bg-[#E5C96E] cursor-pointer"
              >
                Post to Students
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-serif text-2xl text-[#F5F2EB]">Posted Class Announcements</h2>
              {myClassAnnouncements.length === 0 ? (
                <p className="text-sm text-[#A39B8E] border border-[#D4AF37]/20 bg-[#0A0A0A] p-6">
                  No class announcements posted yet.
                </p>
              ) : (
                myClassAnnouncements.map((item) => (
                  <div
                    key={item.id}
                    className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs text-[#A39B8E]">
                        {item.courseName} · <span className="font-mono">{item.createdAt}</span>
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
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
