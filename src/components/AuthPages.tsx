import React, { useEffect, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DEMO_ACCOUNTS } from '../data/seed';

/* ---------------- SIGN IN PAGE ---------------- */
export const SignInPage: React.FC = () => {
  const { signIn, quickDemoSignIn, setPage, resetDemoData } = useStore();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [resetMessage, setResetMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = signIn(identifier, password);
    if (!res.ok) {
      setError(res.error || 'Could not sign in.');
    } else {
      setError('');
    }
  };

  const handleReset = () => {
    resetDemoData();
    setResetMessage('Demo Preview Mode data has been restored to the initial state.');
  };

  return (
    <div className="bg-black text-[#F5F2EB] min-h-[78vh] py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs tracking-[0.16em] uppercase text-[#D4AF37]">
            Demo Preview Mode · Stored locally in your browser
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl uppercase tracking-[0.06em] mt-2">
            <span className="font-light text-[#E8DCC3]">Sign </span>
            <span className="font-semibold text-[#D4AF37]">In</span>
          </h1>
          <div className="w-16 h-[1px] bg-[#D4AF37]/60 my-5" />
          <p className="text-sm text-[#A39B8E] leading-relaxed">
            Sign in as a Student, Teacher, or Admin. You can use a newly registered student account
            or test any dashboard immediately using the Demo Preview Mode accounts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Sign In Form */}
          <div className="lg:col-span-6 border border-[#D4AF37]/30 bg-[#0A0A0A] p-7 sm:p-8">
            <h2 className="font-serif text-2xl text-[#F5F2EB] mb-5">Account Login</h2>

            {error && (
              <div className="mb-5 border border-red-500/40 bg-red-950/30 p-3.5 text-sm text-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">
                  Username, Phone Number, or Name
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. student, teacher, admin, or your phone"
                  className="w-full bg-black border border-[#D4AF37]/30 px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#A39B8E]/50 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-black border border-[#D4AF37]/30 px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#A39B8E]/50 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 text-xs tracking-[0.16em] uppercase bg-[#D4AF37] text-black font-semibold hover:bg-[#E5C96E] transition-colors cursor-pointer"
              >
                Sign In
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A39B8E]">
              <span>New student at Biiftu Music Center?</span>
              <button
                type="button"
                onClick={() => setPage('register')}
                className="text-[#D4AF37] hover:text-[#E5C96E] underline underline-offset-4 cursor-pointer"
              >
                Register for a Course
              </button>
            </div>
          </div>

          {/* Right: Demo Preview Mode Accounts */}
          <div className="lg:col-span-6 border border-[#D4AF37]/40 bg-[#0A0A0A] p-7 sm:p-8">
            <div className="flex items-center justify-between gap-4 mb-2">
              <h2 className="font-serif text-2xl text-[#D4AF37]">Demo Preview Mode Accounts</h2>
            </div>
            <p className="text-xs text-[#A39B8E] leading-relaxed mb-6">
              No backend is connected yet. All registrations, attendance, planning, teacher updates,
              and announcements save in your browser (localStorage). Use these demo accounts to test
              every role:
            </p>

            <div className="space-y-4">
              {(['student', 'teacher', 'admin'] as const).map((role) => {
                const account = DEMO_ACCOUNTS[role];
                return (
                  <div
                    key={role}
                    className="border border-[#D4AF37]/20 bg-black p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#F5F2EB]">{account.label}</p>
                      <p className="text-xs text-[#A39B8E] mt-0.5">{account.description}</p>
                      <p className="text-xs font-mono text-[#E8DCC3] mt-2">
                        Login: <span className="text-[#D4AF37]">{account.username}</span> ·
                        Password: <span className="text-[#D4AF37]">{account.password}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => quickDemoSignIn(role)}
                      className="px-4 py-2 text-xs tracking-[0.12em] uppercase border border-[#D4AF37]/70 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Open {role}
                    </button>
                  </div>
                );
              })}
            </div>

            {resetMessage && (
              <p className="mt-4 text-xs text-[#D4AF37]">{resetMessage}</p>
            )}

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
              <span className="text-xs text-[#A39B8E]">Want a clean fresh start?</span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs text-[#E8DCC3] hover:text-[#D4AF37] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Demo Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- STUDENT REGISTRATION PAGE ---------------- */
export const RegisterPage: React.FC = () => {
  const { data, preselectedCourseId, registerStudent, signIn, setPage } = useStore();
  const availableCourses = data.courses.filter((c) => c.status === 'available');
  const comingSoonCourses = data.courses.filter((c) => c.status === 'coming_soon');

  const initialCourse =
    availableCourses.find((c) => c.id === preselectedCourseId) || availableCourses[0];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [courseId, setCourseId] = useState(initialCourse?.id || '');
  const [selectedOptionLabel, setSelectedOptionLabel] = useState(
    initialCourse?.options[0]?.label || initialCourse?.priceSummary || ''
  );
  const [password, setPassword] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [registeredInfo, setRegisteredInfo] = useState<{
    fullName: string;
    phone: string;
    password: string;
    courseName: string;
    option: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedCourseId) {
      const found = availableCourses.find((c) => c.id === preselectedCourseId);
      if (found) {
        setCourseId(found.id);
        setSelectedOptionLabel(found.options[0]?.label || found.priceSummary);
      }
    }
  }, [preselectedCourseId]);

  const currentCourse = availableCourses.find((c) => c.id === courseId) || availableCourses[0];

  const handleCourseChange = (nextId: string) => {
    setCourseId(nextId);
    const nextCourse = availableCourses.find((c) => c.id === nextId);
    if (nextCourse) {
      setSelectedOptionLabel(nextCourse.options[0]?.label || nextCourse.priceSummary);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = registerStudent({
      fullName,
      phone,
      courseId: currentCourse?.id || courseId,
      selectedOptionLabel,
      password,
      notes,
    });

    if (!res.ok || !res.student) {
      setError(res.error || 'Please check your registration details.');
      return;
    }

    setError('');
    setRegisteredInfo({
      fullName: res.student.fullName,
      phone: res.student.phone,
      password,
      courseName: res.student.courseName,
      option: res.student.selectedOptionLabel,
    });
  };

  const handleLogInNow = () => {
    if (!registeredInfo) return;
    signIn(registeredInfo.phone.replace(/\s+/g, ''), registeredInfo.password);
  };

  return (
    <div className="bg-black text-[#F5F2EB] min-h-[78vh] py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs tracking-[0.16em] uppercase text-[#D4AF37]">
            Biiftu Music Center · Dembi Dollo
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl uppercase tracking-[0.06em] mt-2">
            <span className="font-light text-[#E8DCC3]">Student </span>
            <span className="font-semibold text-[#D4AF37]">Registration</span>
          </h1>
          <div className="w-16 h-[1px] bg-[#D4AF37]/60 my-5" />
          <p className="text-sm text-[#A39B8E] leading-relaxed">
            Register with your name, phone number, and chosen course. Your registration is saved
            immediately so you can sign in to your Student Dashboard right away.
          </p>
        </div>

        {registeredInfo ? (
          <div className="border border-[#D4AF37]/50 bg-[#0A0A0A] p-8">
            <div className="flex items-center gap-3 text-[#D4AF37] mb-3">
              <Check className="w-5 h-5" />
              <h2 className="font-serif text-3xl text-[#F5F2EB]">Registration Saved</h2>
            </div>
            <p className="text-sm text-[#E8DCC3]/85 leading-relaxed">
              Welcome, <span className="text-[#F5F2EB] font-medium">{registeredInfo.fullName}</span>
              . Your registration for{' '}
              <span className="text-[#D4AF37]">{registeredInfo.courseName}</span> (
              {registeredInfo.option}) has been recorded.
            </p>

            <div className="mt-6 border border-[#D4AF37]/25 bg-black p-5 text-sm space-y-1.5">
              <p className="text-xs text-[#A39B8E] uppercase tracking-wider mb-2">
                Your Student Login Details
              </p>
              <p className="text-[#E8DCC3]">
                Login (Phone):{' '}
                <span className="font-mono text-[#D4AF37]">{registeredInfo.phone}</span>
              </p>
              <p className="text-[#E8DCC3]">
                Password:{' '}
                <span className="font-mono text-[#D4AF37]">{registeredInfo.password}</span>
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={handleLogInNow}
                className="px-6 py-3 text-xs tracking-[0.16em] uppercase bg-[#D4AF37] text-black font-semibold hover:bg-[#E5C96E] transition-colors cursor-pointer"
              >
                Open My Student Dashboard
              </button>
              <button
                type="button"
                onClick={() => {
                  setRegisteredInfo(null);
                  setFullName('');
                  setPhone('');
                  setPassword('');
                  setNotes('');
                }}
                className="px-6 py-3 text-xs tracking-[0.16em] uppercase border border-[#D4AF37]/50 text-[#E8DCC3] hover:border-[#D4AF37] transition-colors cursor-pointer"
              >
                Register Another Student
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-8 border border-[#D4AF37]/30 bg-[#0A0A0A] p-7 sm:p-8 space-y-5"
            >
              {error && (
                <div className="border border-red-500/40 bg-red-950/30 p-3.5 text-sm text-red-200">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full bg-black border border-[#D4AF37]/30 px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#A39B8E]/50 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your phone number (also used to sign in)"
                  className="w-full bg-black border border-[#D4AF37]/30 px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#A39B8E]/50 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Choose Course or Rental</label>
                <select
                  value={courseId}
                  onChange={(e) => handleCourseChange(e.target.value)}
                  className="w-full bg-black border border-[#D4AF37]/30 px-3.5 py-2.5 text-sm text-[#F5F2EB] focus:outline-none focus:border-[#D4AF37]"
                >
                  {availableCourses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} — {c.priceSummary}
                    </option>
                  ))}
                </select>
              </div>

              {currentCourse && currentCourse.options.length > 1 && (
                <div>
                  <label className="block text-xs text-[#A39B8E] mb-2">Select Track / Option</label>
                  <div className="space-y-2.5">
                    {currentCourse.options.map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex items-start gap-3 p-3.5 border cursor-pointer transition-colors ${
                          selectedOptionLabel === opt.label
                            ? 'border-[#D4AF37] bg-black'
                            : 'border-[#D4AF37]/20 bg-black/60 hover:border-[#D4AF37]/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="courseOption"
                          checked={selectedOptionLabel === opt.label}
                          onChange={() => setSelectedOptionLabel(opt.label)}
                          className="mt-1 accent-[#D4AF37]"
                        />
                        <div>
                          <p className="text-sm text-[#F5F2EB]">{opt.label}</p>
                          {opt.note && <p className="text-xs text-[#A39B8E] mt-0.5">{opt.note}</p>}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">
                  Create Password (for your Student Dashboard)
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Choose a simple password"
                  className="w-full bg-black border border-[#D4AF37]/30 px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#A39B8E]/50 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Notes (optional)</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any preferred days or questions..."
                  className="w-full bg-black border border-[#D4AF37]/30 px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#A39B8E]/50 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="px-7 py-3 text-xs tracking-[0.16em] uppercase bg-[#D4AF37] text-black font-semibold hover:bg-[#E5C96E] transition-colors cursor-pointer"
                >
                  Complete Registration
                </button>
                <button
                  type="button"
                  onClick={() => setPage('signin')}
                  className="text-xs text-[#A39B8E] hover:text-[#D4AF37] cursor-pointer"
                >
                  Already registered? Sign In
                </button>
              </div>
            </form>

            {/* Right Summary */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-6">
                <h2 className="font-serif text-xl text-[#D4AF37] mb-3">Selected Course</h2>
                {currentCourse && (
                  <>
                    <p className="text-base text-[#F5F2EB] font-medium">{currentCourse.name}</p>
                    <p className="text-xs font-mono text-[#E8DCC3] mt-2">
                      {selectedOptionLabel || currentCourse.priceSummary}
                    </p>
                    <p className="text-xs text-[#A39B8E] mt-3 leading-relaxed">
                      {currentCourse.description}
                    </p>
                  </>
                )}
              </div>

              <div className="border border-[#D4AF37]/20 bg-[#0A0A0A] p-6">
                <h3 className="font-serif text-lg text-[#E8DCC3] mb-2">Coming Soon (Not Open)</h3>
                <ul className="space-y-1.5 text-xs text-[#A39B8E]">
                  {comingSoonCourses.map((c) => (
                    <li key={c.id}>
                      {c.name} — <span className="text-[#C9B28B]">Coming soon</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
