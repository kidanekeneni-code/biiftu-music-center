import React, { useState } from 'react';
import { Check, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CENTER_INFO, MEDIA_ASSETS } from '../data/seed';
import { ServiceIcon } from './ServiceIcons';

/* ---------------- ABOUT PAGE ---------------- */
export const AboutPage: React.FC = () => {
  const { setPage, goToRegisterWithCourse } = useStore();

  return (
    <div className="bg-black text-[#F5F2EB] min-h-[75vh]">
      <section className="border-b border-[#D4AF37]/20 py-16 md:py-24 bg-[#0A0A0A]">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative py-6">
            <div className="absolute top-0 bottom-0 left-0 w-3/4 bg-[#C9B28B]" aria-hidden="true" />
            <div className="relative z-10 ml-6 bg-black border border-[#D4AF37]/50 p-8 text-center">
              <div className="w-24 h-24 mx-auto border border-[#D4AF37]/40 overflow-hidden mb-5">
                <img
                  src={MEDIA_ASSETS.logoImage}
                  alt="Biiftu Music Center logo"
                  className="w-full h-full object-cover scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="font-serif text-2xl text-[#F5F2EB]">Biiftu Music Center</p>
              <p className="text-xs text-[#A39B8E] mt-1">{CENTER_INFO.location}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h1 className="font-serif text-4xl sm:text-5xl uppercase tracking-[0.06em]">
              <span className="font-light text-[#E8DCC3]">About </span>
              <span className="font-semibold text-[#D4AF37]">Biiftu Music Center</span>
            </h1>
            <div className="w-16 h-[1px] bg-[#D4AF37]/60 my-6" />
            <p className="text-base text-[#E8DCC3]/90 leading-relaxed">
              Biiftu Music Center serves learners, singers, instrumentalists, and event organizers
              in Dembi Dollo, Oromia, Ethiopia. We focus on clear, practical instruction so students
              build real musical skill step by step.
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#A39B8E] leading-relaxed">
              This is our first round of training. Every class is structured around consistent
              practice, weekly planning, and tracked attendance so students and teachers stay
              aligned from day one through graduation.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => goToRegisterWithCourse()}
                className="px-6 py-3 text-xs tracking-[0.16em] uppercase bg-[#D4AF37] text-black font-semibold hover:bg-[#E5C96E] transition-colors cursor-pointer"
              >
                Register for a Course
              </button>
              <button
                type="button"
                onClick={() => setPage('courses')}
                className="px-6 py-3 text-xs tracking-[0.16em] uppercase border border-[#D4AF37]/60 text-[#E8DCC3] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                See Courses &amp; Prices
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 max-w-5xl mx-auto px-6">
        <h2 className="font-serif text-3xl text-[#F5F2EB] mb-8">Center Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-6">
            <p className="text-xs text-[#A39B8E]">Location</p>
            <p className="mt-2 text-sm text-[#F5F2EB]">{CENTER_INFO.location}</p>
          </div>
          <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-6">
            <p className="text-xs text-[#A39B8E]">Phone</p>
            <p className="mt-2 text-sm text-[#F5F2EB]">{CENTER_INFO.phone}</p>
          </div>
          <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-6">
            <p className="text-xs text-[#A39B8E]">Email</p>
            <p className="mt-2 text-sm text-[#F5F2EB]">{CENTER_INFO.email}</p>
          </div>
          <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-6">
            <p className="text-xs text-[#A39B8E]">Class &amp; Studio Hours</p>
            <p className="mt-2 text-sm text-[#F5F2EB]">{CENTER_INFO.hours}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ---------------- COURSES & PRICES PAGE ---------------- */
export const CoursesPage: React.FC = () => {
  const { data, goToRegisterWithCourse } = useStore();
  const availableCourses = data.courses.filter((c) => c.status === 'available');
  const comingSoonCourses = data.courses.filter((c) => c.status === 'coming_soon');

  return (
    <div className="bg-black text-[#F5F2EB] min-h-[75vh] py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <h1 className="font-serif text-4xl sm:text-5xl uppercase tracking-[0.06em]">
            <span className="font-light text-[#E8DCC3]">Courses &amp; </span>
            <span className="font-semibold text-[#D4AF37]">Prices</span>
          </h1>
          <div className="w-16 h-[1px] bg-[#D4AF37]/60 my-5" />
          <p className="text-sm sm:text-base text-[#A39B8E] leading-relaxed">
            Clear Ethiopian Birr (ETB) pricing for all currently available training courses and
            instrument rentals at Biiftu Music Center in Dembi Dollo.
          </p>
        </div>

        {/* Available Courses Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {availableCourses.map((course) => (
            <div
              key={course.id}
              className="border border-[#D4AF37]/30 bg-[#0A0A0A] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#A39B8E]">
                      {course.category === 'rental' ? 'Rental Service' : 'Training Course'} ·{' '}
                      {course.durationSummary}
                    </p>
                    <h2 className="font-serif text-3xl text-[#F5F2EB] mt-1">{course.name}</h2>
                  </div>
                  <ServiceIcon icon={course.icon} className="w-12 h-12 text-[#D4AF37] shrink-0" />
                </div>

                <p className="mt-4 text-sm text-[#E8DCC3]/80 leading-relaxed">
                  {course.description}
                </p>

                <div className="mt-6 border-t border-[#D4AF37]/20 pt-4 space-y-2.5">
                  {course.options.length > 0 ? (
                    course.options.map((opt) => (
                      <div
                        key={opt.id}
                        className="flex flex-wrap items-baseline justify-between gap-2 text-sm"
                      >
                        <span className="text-[#E8DCC3]">
                          {opt.durationText}
                          {opt.note ? ` (${opt.note})` : ''}
                        </span>
                        <span className="font-mono tabular-nums text-[#D4AF37] font-medium">
                          {opt.priceText}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="font-mono tabular-nums text-sm text-[#D4AF37]">
                      {course.priceSummary}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-7 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs text-[#A39B8E]">Available now</span>
                <button
                  type="button"
                  onClick={() => goToRegisterWithCourse(course.id)}
                  className="px-5 py-2.5 text-xs tracking-[0.14em] uppercase border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors cursor-pointer"
                >
                  {course.category === 'rental' ? 'Request Rental' : 'Register'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Coming Soon Section */}
        <div className="mt-16 border-t border-[#D4AF37]/20 pt-14">
          <h2 className="font-serif text-3xl uppercase tracking-[0.06em] text-[#E8DCC3]">
            Coming Soon
          </h2>
          <p className="mt-2 text-sm text-[#A39B8E]">
            These courses are not available yet. Registration will open in a future round.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {comingSoonCourses.map((course) => (
              <div
                key={course.id}
                className="border border-[#D4AF37]/20 bg-[#0A0A0A]/70 p-7 flex items-start gap-5"
              >
                <ServiceIcon
                  icon={course.icon}
                  className="w-12 h-12 text-[#C9B28B]/70 shrink-0 mt-1"
                />
                <div>
                  <p className="text-xs text-[#C9B28B]">Coming soon · Not available now</p>
                  <h3 className="font-serif text-2xl text-[#F5F2EB] mt-1">{course.name}</h3>
                  <p className="mt-2 text-sm text-[#A39B8E] leading-relaxed">
                    {course.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- ANNOUNCEMENTS PAGE ---------------- */
export const AnnouncementsPage: React.FC = () => {
  const { data } = useStore();
  const [filter, setFilter] = useState<'all' | 'graduation' | 'general'>('all');

  const publicPosts = data.announcements.filter((a) => a.isPublic);
  const graduationPosts = publicPosts.filter((a) => a.category === 'graduation');
  const generalPosts = publicPosts.filter((a) => a.category !== 'graduation');

  return (
    <div className="bg-black text-[#F5F2EB] min-h-[75vh] py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h1 className="font-serif text-4xl sm:text-5xl uppercase tracking-[0.06em]">
              <span className="font-light text-[#E8DCC3]">Center </span>
              <span className="font-semibold text-[#D4AF37]">Announcements</span>
            </h1>
            <div className="w-16 h-[1px] bg-[#D4AF37]/60 my-5" />
            <p className="text-sm text-[#A39B8E]">
              Public notices and graduation announcements from Biiftu Music Center.
            </p>
          </div>

          <div className="inline-flex border border-[#D4AF37]/35 bg-[#0A0A0A] p-1 self-start">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'graduation', label: 'Graduations' },
                { id: 'general', label: 'General' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFilter(t.id)}
                className={`px-4 py-1.5 text-xs transition-colors cursor-pointer ${
                  filter === t.id
                    ? 'bg-[#D4AF37] text-black font-semibold'
                    : 'text-[#E8DCC3]/80 hover:text-[#F5F2EB]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Graduations Box */}
        {(filter === 'all' || filter === 'graduation') && (
          <section className="mt-10 border border-[#D4AF37]/40 bg-[#0A0A0A] p-7">
            <h2 className="font-serif text-2xl text-[#D4AF37] mb-4">Graduation Announcements</h2>
            {graduationPosts.length === 0 ? (
              <p className="text-base text-[#E8DCC3]/85 py-4">
                No graduates yet — our first graduation announcements will appear here.
              </p>
            ) : (
              <div className="divide-y divide-[#D4AF37]/20">
                {graduationPosts.map((post) => (
                  <article key={post.id} className="py-5 first:pt-1 last:pb-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A39B8E] mb-2">
                      <span className="text-[#D4AF37]">Graduation</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{post.createdAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.authorName}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#F5F2EB]">{post.title}</h3>
                    <p className="mt-2 text-sm text-[#E8DCC3]/85 leading-relaxed">{post.message}</p>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* General Announcements */}
        {(filter === 'all' || filter === 'general') && (
          <section className="mt-8 space-y-4">
            <h2 className="font-serif text-2xl text-[#F5F2EB]">General Notices</h2>
            {generalPosts.length === 0 ? (
              <p className="text-sm text-[#A39B8E] border border-[#D4AF37]/20 bg-[#0A0A0A] p-6">
                No general notices posted yet.
              </p>
            ) : (
              generalPosts.map((post) => (
                <article key={post.id} className="border border-[#D4AF37]/20 bg-[#0A0A0A] p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#A39B8E] mb-2">
                    <span className="text-[#E8DCC3]">General Notice</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{post.createdAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.authorName}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#F5F2EB]">{post.title}</h3>
                  <p className="mt-2 text-sm text-[#E8DCC3]/85 leading-relaxed">{post.message}</p>
                </article>
              ))
            )}
          </section>
        )}
      </div>
    </div>
  );
};

/* ---------------- WORKS / GALLERY PAGE ---------------- */
export const WorksPage: React.FC = () => {
  const { goToRegisterWithCourse } = useStore();

  const studioHighlights = [
    {
      number: '01',
      title: 'Keyboard Practice & Chord Training',
      category: 'Training Room',
      description:
        'Structured keyboard sessions for both our 6-month steady track (1,000 ETB/month) and 3-month fast-track (2,000 ETB/month).',
      icon: 'keyboard' as const,
    },
    {
      number: '02',
      title: 'Guitar Foundations & Accompaniment',
      category: 'Training Room',
      description:
        'Acoustic and electric guitar practice focusing on rhythm, chord transitions, and live group playing.',
      icon: 'guitar' as const,
    },
    {
      number: '03',
      title: 'Vocal Coaching & Harmony',
      category: 'Vocal Practice',
      description:
        'Guided breathing, pitch control, and vocal strength exercises for solo singers and choirs.',
      icon: 'vocal' as const,
    },
    {
      number: '04',
      title: 'Mixer & Music Arrangement Desk',
      category: 'Sound Studio',
      description:
        'Hands-on 1-month training on live mixing consoles, microphone gain, EQ balance, and arrangement.',
      icon: 'mixer' as const,
    },
    {
      number: '05',
      title: 'Instrument Rental Setup',
      category: 'Event Support',
      description:
        'Full-day (6,000 ETB) and afternoon-only (3,500 ETB) instrument rentals prepared for programs in Dembi Dollo.',
      icon: 'rental' as const,
    },
  ];

  return (
    <div className="bg-black text-[#F5F2EB] min-h-[75vh] py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <h1 className="font-serif text-4xl sm:text-5xl uppercase tracking-[0.06em]">
            <span className="font-light text-[#E8DCC3]">Our </span>
            <span className="font-semibold text-[#D4AF37]">Works &amp; Gallery</span>
          </h1>
          <div className="w-16 h-[1px] bg-[#D4AF37]/60 my-5" />
          <p className="text-sm sm:text-base text-[#A39B8E] leading-relaxed">
            Explore our brand reel and the music disciplines practiced at Biiftu Music Center in
            Dembi Dollo. Photos and recordings from our first-round students will be added here as
            classes progress.
          </p>
        </div>

        {/* Featured Brand Motion Showcase */}
        <div className="mt-12 border border-[#D4AF37]/30 bg-[#0A0A0A] grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 bg-black border-b lg:border-b-0 lg:border-r border-[#D4AF37]/20">
            <video
              src={MEDIA_ASSETS.heroVideo}
              autoPlay
              muted
              loop
              playsInline
              controls
              poster={MEDIA_ASSETS.logoImage}
              className="w-full h-full aspect-video object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 flex flex-col justify-center">
            <p className="text-xs text-[#D4AF37]">Featured Brand Reel · First Round</p>
            <h2 className="font-serif text-3xl text-[#F5F2EB] mt-2">Biiftu Music Center</h2>
            <p className="mt-4 text-sm text-[#A39B8E] leading-relaxed">
              Our official visual identity representing light, warmth, and musical craft in Dembi
              Dollo, Oromia. First-round recitals and student performances will be showcased in this
              gallery after our initial cohort completes training.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => goToRegisterWithCourse()}
                className="px-6 py-2.5 text-xs tracking-[0.16em] uppercase border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors cursor-pointer"
              >
                Join the First Round
              </button>
            </div>
          </div>
        </div>

        {/* Discipline Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studioHighlights.map((item) => (
            <div
              key={item.number}
              className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-[#A39B8E]">
                    {item.number} · {item.category}
                  </span>
                  <ServiceIcon icon={item.icon} className="w-11 h-11 text-[#D4AF37]" />
                </div>
                <h3 className="font-serif text-2xl text-[#F5F2EB]">{item.title}</h3>
                <p className="mt-3 text-sm text-[#A39B8E] leading-relaxed">{item.description}</p>
              </div>
              <p className="mt-6 pt-4 border-t border-white/5 text-xs text-[#C9B28B]">
                Student media gallery — opening with Round 1
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------------- CONTACT PAGE ---------------- */
export const ContactPage: React.FC = () => {
  const { submitContactMessage } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Course Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please enter your name, phone number, and message.');
      return;
    }
    setError('');
    submitContactMessage({ name, phone, subject, message });
    setSubmitted(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="bg-black text-[#F5F2EB] min-h-[75vh] py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="font-serif text-4xl sm:text-5xl uppercase tracking-[0.06em]">
          <span className="font-light text-[#E8DCC3]">Contact </span>
          <span className="font-semibold text-[#D4AF37]">Us</span>
        </h1>
        <div className="w-16 h-[1px] bg-[#D4AF37]/60 my-5" />
        <p className="text-sm sm:text-base text-[#A39B8E] max-w-2xl">
          Reach out to Biiftu Music Center in Dembi Dollo with any question about courses, pricing,
          or instrument rental.
        </p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-5">
            <div className="border border-[#D4AF37]/25 bg-[#0A0A0A] p-6 space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#A39B8E]">Location</p>
                  <p className="text-sm text-[#F5F2EB] mt-1">{CENTER_INFO.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#A39B8E]">Phone</p>
                  <p className="text-sm text-[#F5F2EB] mt-1">{CENTER_INFO.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#A39B8E]">Email</p>
                  <p className="text-sm text-[#F5F2EB] mt-1">{CENTER_INFO.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#A39B8E]">Class &amp; Studio Hours</p>
                  <p className="text-sm text-[#F5F2EB] mt-1">{CENTER_INFO.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7 border border-[#D4AF37]/30 bg-[#0A0A0A] p-7 sm:p-8">
            <h2 className="font-serif text-2xl text-[#F5F2EB] mb-5">Send a Message</h2>

            {submitted && (
              <div className="mb-6 border border-[#D4AF37]/60 bg-[#D4AF37]/10 p-4 flex items-center gap-3 text-sm text-[#E8DCC3]">
                <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>
                  Thank you. Your message has been saved in Demo Preview Mode for the center admin.
                </span>
              </div>
            )}

            {error && (
              <div className="mb-5 border border-red-500/40 bg-red-950/30 p-3.5 text-sm text-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#A39B8E] mb-1.5">Your Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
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
                    placeholder="Enter your phone number"
                    className="w-full bg-black border border-[#D4AF37]/30 px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#A39B8E]/50 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Topic</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-black border border-[#D4AF37]/30 px-3.5 py-2.5 text-sm text-[#F5F2EB] focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="Course Inquiry">Course Inquiry</option>
                  <option value="Instrument Rental">Instrument Rental</option>
                  <option value="Class Schedule">Class Schedule</option>
                  <option value="General Question">General Question</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#A39B8E] mb-1.5">Message</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your question here..."
                  className="w-full bg-black border border-[#D4AF37]/30 px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#A39B8E]/50 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                className="px-7 py-3 text-xs tracking-[0.16em] uppercase bg-[#D4AF37] text-black font-semibold hover:bg-[#E5C96E] transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
