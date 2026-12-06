import React, { useState } from 'react';
import { LogOut } from 'lucide-react';
import { useStore } from '../context/StoreContext';

type StudentTab = 'courses' | 'planning' | 'attendance' | 'announcements';

export const StudentDashboard: React.FC = () => {
  const { data, currentUser, signOut, goToRegisterWithCourse } = useStore();
  const [tab, setTab] = useState<StudentTab>('courses');

  if (!currentUser) return null;

  const student =
    data.students.find((s) => s.id === currentUser.id) ||
    data.students.find((s) => s.username === currentUser.username) ||
    data.students[0];

  const enrolledCourse = data.courses.find((c) => c.id === student?.courseId);
  const assignedTeachers = data.teachers.filter(
    (t) => student && t.courseIds.includes(student.courseId)
  );

  const myPlans = data.plans.filter((p) => p.courseId === student?.courseId);
  const myAttendance = data.attendance.filter((a) => a.studentId === student?.id);

  const presentCount = myAttendance.filter((a) => a.status === 'Present').length;
  const lateCount = myAttendance.filter((a) => a.status === 'Late').length;
  const absentCount = myAttendance.filter((a) => a.status === 'Absent').length;

  const visibleAnnouncements = data.announcements.filter(
    (a) => a.isPublic || (student && a.courseId === student.courseId)
  );
  const graduationAnnouncements = visibleAnnouncements.filter((a) => a.category === 'graduation');

  const tabs: { id: StudentTab; label: string }[] = [
    { id: 'courses', label: 'My Courses' },
    { id: 'planning', label: 'My Schedule / Planning' },
    { id: 'attendance', label: 'My Attendance' },
    { id: 'announcements', label: 'Announcements' },
  ];

  return (
    <div className="bg-black text-[#F5F2EB] min-h-[80vh] py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Top Context Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#D4AF37]/25">
          <div>
            <p className="text-xs text-[#D4AF37] tracking-[0.14em] uppercase">
              Student Dashboard · Demo Preview Mode
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#F5F2EB] mt-1">
              {student ? student.fullName : currentUser.name}
            </h1>
            {student && (
              <p className="text-xs text-[#A39B8E] mt-1">
                Phone: {student.phone} · Enrolled: {student.courseName}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-[0.14em] uppercase border border-[#D4AF37]/50 text-[#E8DCC3] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors self-start sm:self-auto cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>

        {/* Navigation Tabs */}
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

        {/* TAB 1: MY COURSES */}
        {tab === 'courses' && (
          <div className="mt-8 space-y-6">
            {student && enrolledCourse ? (
              <div className="border border-[#D4AF37]/30 bg-[#0A0A0A] p-7">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div>
                    <p className="text-xs text-[#A39B8E]">
                      Status: <span className="text-[#D4AF37]">{student.status}</span> · Registered{' '}
                      <span className="font-mono tabular-nums">{student.registeredAt}</span>
                    </p>
                    <h2 className="font-serif text-3xl text-[#F5F2EB] mt-2">
                      {enrolledCourse.name}
                    </h2>
                    <p className="text-sm font-mono text-[#D4AF37] mt-2">
                      {student.selectedOptionLabel || enrolledCourse.priceSummary}
                    </p>
                    <p className="text-sm text-[#A39B8E] mt-3 max-w-2xl leading-relaxed">
                      {enrolledCourse.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#D4AF37]/15 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-[#A39B8E]">Assigned Teacher</p>
                    <p className="text-[#E8DCC3] mt-1">
                      {assignedTeachers.length > 0
                        ? assignedTeachers.map((t) => t.name).join(', ')
                        : 'Teacher (placeholder) — to be assigned'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#A39B8E]">Duration</p>
                    <p className="text-[#E8DCC3] mt-1">{enrolledCourse.durationSummary}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-7">
                <p className="text-sm text-[#E8DCC3]">No course assigned yet.</p>
                <button
                  type="button"
                  onClick={() => goToRegisterWithCourse()}
                  className="mt-4 px-5 py-2.5 text-xs uppercase tracking-[0.14em] bg-[#D4AF37] text-black font-semibold cursor-pointer"
                >
                  Register for a Course
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MY SCHEDULE / PLANNING */}
        {tab === 'planning' && (
          <div className="mt-8 space-y-4">
            <h2 className="font-serif text-2xl text-[#F5F2EB]">
              Schedule &amp; Lesson Planning — {student?.courseName}
            </h2>
            {myPlans.length === 0 ? (
              <div className="border border-[#D4AF37]/20 bg-[#0A0A0A] p-7 text-sm text-[#A39B8E]">
                No planning entries have been posted for your course yet. When your teacher or the
                admin posts class plans, they will appear here.
              </div>
            ) : (
              myPlans.map((plan) => (
                <div key={plan.id} className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A39B8E]">
                    <span>
                      {plan.courseName} · Posted by {plan.createdBy}
                    </span>
                    <span className="font-mono text-[#D4AF37]">{plan.scheduleTime}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#F5F2EB] mt-2">{plan.title}</h3>
                  <p className="text-sm text-[#E8DCC3]/85 mt-2">{plan.topic}</p>
                  {plan.notes && (
                    <p className="text-xs text-[#A39B8E] mt-3 pt-3 border-t border-white/5">
                      Note: {plan.notes}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: MY ATTENDANCE */}
        {tab === 'attendance' && (
          <div className="mt-8 space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5">
                <p className="text-xs text-[#A39B8E]">Present</p>
                <p className="font-mono tabular-nums text-2xl text-[#D4AF37] mt-1">
                  {presentCount}
                </p>
              </div>
              <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5">
                <p className="text-xs text-[#A39B8E]">Late</p>
                <p className="font-mono tabular-nums text-2xl text-[#E8DCC3] mt-1">{lateCount}</p>
              </div>
              <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-5">
                <p className="text-xs text-[#A39B8E]">Absent</p>
                <p className="font-mono tabular-nums text-2xl text-red-400 mt-1">{absentCount}</p>
              </div>
            </div>

            <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] overflow-x-auto">
              {myAttendance.length === 0 ? (
                <p className="p-7 text-sm text-[#A39B8E]">
                  No attendance records marked yet. Once your teacher marks attendance, every
                  session will show here.
                </p>
              ) : (
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#D4AF37]/20 text-xs text-[#A39B8E]">
                      <th className="py-3.5 px-5 font-medium">Date</th>
                      <th className="py-3.5 px-5 font-medium">Course</th>
                      <th className="py-3.5 px-5 font-medium">Status</th>
                      <th className="py-3.5 px-5 font-medium">Note</th>
                      <th className="py-3.5 px-5 font-medium">Marked By</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {myAttendance.map((rec) => (
                      <tr key={rec.id} className="hover:bg-white/[0.02]">
                        <td className="py-3.5 px-5 font-mono tabular-nums text-[#E8DCC3]">
                          {rec.date}
                        </td>
                        <td className="py-3.5 px-5 text-[#F5F2EB]">{rec.courseName}</td>
                        <td className="py-3.5 px-5">
                          <span
                            className={
                              rec.status === 'Present'
                                ? 'text-emerald-400 font-medium'
                                : rec.status === 'Late'
                                ? 'text-[#D4AF37] font-medium'
                                : 'text-red-400 font-medium'
                            }
                          >
                            {rec.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-[#A39B8E]">{rec.note || '—'}</td>
                        <td className="py-3.5 px-5 text-xs text-[#A39B8E]">{rec.markedBy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: ANNOUNCEMENTS */}
        {tab === 'announcements' && (
          <div className="mt-8 space-y-6">
            <div className="border border-[#D4AF37]/40 bg-[#0A0A0A] p-6">
              <h2 className="font-serif text-2xl text-[#D4AF37] mb-3">Graduation Announcements</h2>
              {graduationAnnouncements.length === 0 ? (
                <p className="text-sm text-[#E8DCC3]/85">
                  No graduates yet — our first graduation announcements will appear here.
                </p>
              ) : (
                <div className="divide-y divide-[#D4AF37]/20">
                  {graduationAnnouncements.map((item) => (
                    <article key={item.id} className="py-4 first:pt-0 last:pb-0">
                      <p className="text-xs text-[#A39B8E]">
                        Graduation · <span className="font-mono">{item.createdAt}</span> ·{' '}
                        {item.authorName}
                      </p>
                      <h3 className="font-serif text-xl text-[#F5F2EB] mt-1">{item.title}</h3>
                      <p className="text-sm text-[#E8DCC3]/85 mt-1">{item.message}</p>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-[#F5F2EB]">
                Class &amp; Center Announcements
              </h2>
              {visibleAnnouncements
                .filter((a) => a.category !== 'graduation')
                .map((item) => (
                  <article key={item.id} className="border border-[#D4AF37]/20 bg-[#0A0A0A] p-6">
                    <p className="text-xs text-[#A39B8E]">
                      {item.category === 'class' ? `Class Update (${item.courseName})` : 'Center Notice'}{' '}
                      · <span className="font-mono">{item.createdAt}</span> · {item.authorName}
                    </p>
                    <h3 className="font-serif text-xl text-[#F5F2EB] mt-1">{item.title}</h3>
                    <p className="text-sm text-[#E8DCC3]/85 mt-1.5 leading-relaxed">
                      {item.message}
                    </p>
                  </article>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
