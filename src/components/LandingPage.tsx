import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CENTER_INFO, MEDIA_ASSETS } from '../data/seed';
import { ServiceIcon } from './ServiceIcons';

export const LandingPage: React.FC = () => {
  const { data, setPage, goToRegisterWithCourse } = useStore();

  const availableCourses = data.courses.filter((c) => c.status === 'available');
  const comingSoonCourses = data.courses.filter((c) => c.status === 'coming_soon');

  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    availableCourses[0]?.id || 'course-keyboard'
  );
  const [announcementTab, setAnnouncementTab] = useState<'all' | 'graduation' | 'general'>('all');

  const activeService =
    availableCourses.find((c) => c.id === selectedServiceId) || availableCourses[0];

  const publicAnnouncements = data.announcements.filter((a) => a.isPublic);
  const graduationAnnouncements = publicAnnouncements.filter((a) => a.category === 'graduation');
  const generalAnnouncements = publicAnnouncements.filter((a) => a.category !== 'graduation');

  const visibleAnnouncements =
    announcementTab === 'graduation'
      ? graduationAnnouncements
      : announcementTab === 'general'
      ? generalAnnouncements
      : publicAnnouncements;

  return (
    <div className="bg-black text-[#F5F2EB]">
      {/* 1. HERO SECTION — Dark studio stage with centered animated logo video */}
      <section className="relative bg-black border-b border-[#D4AF37]/20 overflow-hidden">
        {/* Subtle radial warm gold ambient light behind video */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 36%, rgba(212, 175, 55, 0.14) 0%, rgba(10, 10, 10, 0.6) 42%, rgba(0, 0, 0, 1) 78%)',
          }}
        />

        <div className="relative max-w-6xl mx-auto px-6 pt-12 pb-16 md:pt-16 md:pb-20 flex flex-col items-center text-center">
          {/* Animated Logo Video Centerpiece */}
          <div className="relative w-full max-w-2xl aspect-video border border-[#D4AF37]/30 bg-black overflow-hidden mb-9">
            <video
              src={MEDIA_ASSETS.heroVideo}
              autoPlay
              muted
              loop
              playsInline
              poster={MEDIA_ASSETS.logoImage}
              className="w-full h-full object-cover"
              aria-label="Biiftu Music Center animated logo"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                boxShadow: 'inset 0 0 42px 12px rgba(0, 0, 0, 0.72)',
              }}
            />
          </div>

          <h1
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-[0.06em] text-[#F5F2EB] max-w-3xl"
            style={{ textWrap: 'balance' }}
          >
            Biiftu Music Center
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#E8DCC3]/85 max-w-2xl leading-relaxed">
            Practical music training, sound arrangement, and reliable instrument rental in Dembi
            Dollo, Oromia, Ethiopia.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => goToRegisterWithCourse()}
              className="px-7 py-3 text-xs tracking-[0.16em] uppercase bg-[#D4AF37] text-black font-semibold hover:bg-[#E5C96E] transition-colors whitespace-nowrap cursor-pointer"
            >
              Register for a Course
            </button>
            <button
              type="button"
              onClick={() => setPage('courses')}
              className="px-7 py-3 text-xs tracking-[0.16em] uppercase border border-[#D4AF37]/60 text-[#E8DCC3] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors whitespace-nowrap cursor-pointer"
            >
              View Courses &amp; Prices
            </button>
          </div>
        </div>

        {/* Bottom Hero Strip — Wave Remedy style contact & location bar */}
        <div className="relative border-t border-[#D4AF37]/20 bg-[#070707]">
          <div className="max-w-6xl mx-auto px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-[#D4AF37]/20">
            <div className="md:pr-6">
              <p className="text-sm text-[#F5F2EB] font-medium">
                Ask questions, get clear answers.
              </p>
              <p className="text-xs text-[#A39B8E] mt-1">
                First-round classes and instrument rentals are open now.
              </p>
            </div>
            <div className="md:px-6">
              <p className="text-xs text-[#A39B8E]">Location</p>
              <p className="text-sm text-[#E8DCC3] mt-1">{CENTER_INFO.location}</p>
            </div>
            <div className="md:pl-6">
              <p className="text-xs text-[#A39B8E]">Phone</p>
              <p className="text-sm text-[#E8DCC3] mt-1">{CENTER_INFO.phone}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US SECTION — Wave Remedy champagne-beige architectural accent panel */}
      <section className="bg-[#0A0A0A] py-20 md:py-28 border-b border-[#D4AF37]/15">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Beige architectural column with overlapping studio showcase card */}
          <div className="lg:col-span-5 relative py-8">
            <div
              className="absolute top-0 bottom-0 left-0 w-3/4 bg-[#C9B28B]"
              aria-hidden="true"
            />
            <div className="relative z-10 ml-6 sm:ml-10 bg-black border border-[#D4AF37]/50 p-8 sm:p-10">
              <div className="w-24 h-24 mx-auto border border-[#D4AF37]/40 overflow-hidden mb-6 bg-black">
                <img
                  src={MEDIA_ASSETS.logoImage}
                  alt="Biiftu Music Center emblem"
                  className="w-full h-full object-cover scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-center">
                <p className="font-serif text-2xl text-[#F5F2EB] tracking-wide">
                  Dembi Dollo, Oromia
                </p>
                <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto my-4" />
                <p className="text-xs text-[#E8DCC3]/80 leading-relaxed">
                  Hands-on instruction for Keyboard, Guitar, Vocal Training, and Mixer / Music
                  Arrangement — built for beginners and growing musicians.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial About Us prose */}
          <div className="lg:col-span-7 lg:pl-6">
            <h2 className="font-serif text-4xl sm:text-5xl tracking-[0.06em] uppercase text-[#F5F2EB]">
              <span className="font-light text-[#E8DCC3]">About </span>
              <span className="font-semibold text-[#D4AF37]">Us</span>
            </h2>
            <div className="w-14 h-[1px] bg-[#D4AF37]/60 mt-4 mb-7" />

            <p className="text-sm sm:text-base text-[#E8DCC3]/85 leading-relaxed max-w-xl">
              Biiftu Music Center is a dedicated music training center and instrument rental service
              located in Dembi Dollo, Oromia, Ethiopia. Our goal is simple: give local students
              structured, practical music education in a calm, respectful environment.
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#A39B8E] leading-relaxed max-w-xl">
              We are welcoming our very first round of students. Whether you want steady monthly
              practice on keyboard, a faster 3-month keyboard track, guitar, vocal coaching, a
              focused 1-month mixer and arrangement course, or dependable instruments for an event,
              you are welcome here.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setPage('about')}
                className="px-7 py-3 text-xs tracking-[0.16em] uppercase border border-[#D4AF37]/60 text-[#E8DCC3] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors whitespace-nowrap cursor-pointer"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES & COURSES — Wave Remedy gold icon selector + bordered price box */}
      <section className="bg-[#111111] py-20 md:py-28 border-b border-[#D4AF37]/15">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-4xl sm:text-5xl tracking-[0.06em] uppercase">
              <span className="font-light text-[#E8DCC3]">Our </span>
              <span className="font-semibold text-[#D4AF37]">Services</span>
            </h2>
            <p className="mt-4 text-sm text-[#A39B8E] leading-relaxed">
              Select a course or rental service below to view full Ethiopian Birr (ETB) pricing and
              register directly.
            </p>
          </div>

          {/* Interactive Gold Line-Art Icon Row */}
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {availableCourses.map((course) => {
              const isSelected = activeService?.id === course.id;
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setSelectedServiceId(course.id)}
                  className={`flex flex-col items-center text-center px-4 py-6 border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-black border-[#D4AF37] text-[#D4AF37]'
                      : 'bg-transparent border-transparent hover:border-[#D4AF37]/30 text-[#E8DCC3]/85 hover:text-[#D4AF37]'
                  }`}
                >
                  <ServiceIcon icon={course.icon} className="w-14 h-14 mb-4" />
                  <span className="text-xs tracking-[0.14em] uppercase font-medium">
                    {course.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Wave Remedy Thin Gold-Bordered Pricing Box for Active Service */}
          {activeService && (
            <div className="mt-10 max-w-2xl mx-auto border border-[#D4AF37]/50 bg-black p-7 sm:p-9 text-center">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F2EB]">
                {activeService.name}
              </h3>
              <p className="mt-2 text-sm text-[#A39B8E] leading-relaxed">
                {activeService.description}
              </p>

              <div className="mt-6 space-y-2.5 border-t border-b border-[#D4AF37]/20 py-5">
                {activeService.options.length > 0 ? (
                  activeService.options.map((opt) => (
                    <div
                      key={opt.id}
                      className="flex flex-col sm:flex-row items-center justify-between gap-1 text-sm"
                    >
                      <span className="text-[#E8DCC3]">{opt.durationText}</span>
                      <span className="font-mono tabular-nums text-[#D4AF37] font-medium">
                        {opt.priceText}
                        {opt.note ? ` · ${opt.note}` : ''}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="font-mono tabular-nums text-sm text-[#D4AF37]">
                    {activeService.priceSummary}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => goToRegisterWithCourse(activeService.id)}
                  className="px-6 py-2.5 text-xs tracking-[0.16em] uppercase bg-[#D4AF37] text-black font-semibold hover:bg-[#E5C96E] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {activeService.category === 'rental'
                    ? 'Request Instrument Rental'
                    : `Register for ${activeService.shortTitle}`}
                </button>
                <button
                  type="button"
                  onClick={() => setPage('courses')}
                  className="text-xs tracking-[0.14em] uppercase text-[#E8DCC3] hover:text-[#D4AF37] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  Full Price List <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Complete Course & Rental Price Table + Clearly Labelled Coming Soon */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 border border-[#D4AF37]/25 bg-black p-6 sm:p-8">
              <h3 className="font-serif text-2xl text-[#F5F2EB] mb-5">
                Available Now — Course &amp; Rental Rates (ETB)
              </h3>
              <div className="divide-y divide-[#D4AF37]/15">
                {availableCourses.map((course) => (
                  <div
                    key={course.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-base text-[#F5F2EB] font-medium">{course.name}</p>
                      <p className="text-xs text-[#A39B8E] mt-0.5">{course.durationSummary}</p>
                    </div>
                    <div className="sm:text-right flex flex-col sm:items-end gap-1.5">
                      <p className="font-mono tabular-nums text-sm text-[#D4AF37]">
                        {course.priceSummary}
                      </p>
                      <button
                        type="button"
                        onClick={() => goToRegisterWithCourse(course.id)}
                        className="text-xs text-[#E8DCC3] hover:text-[#D4AF37] underline underline-offset-4 cursor-pointer"
                      >
                        Register
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 border border-[#D4AF37]/25 bg-[#0A0A0A] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl text-[#E8DCC3]">Coming Soon</h3>
                <p className="text-xs text-[#A39B8E] mt-2 leading-relaxed">
                  The following courses are planned for upcoming rounds and are not open for
                  registration yet.
                </p>

                <div className="mt-6 divide-y divide-[#D4AF37]/15">
                  {comingSoonCourses.map((course) => (
                    <div key={course.id} className="py-4 flex items-center gap-4">
                      <ServiceIcon
                        icon={course.icon}
                        className="w-10 h-10 text-[#C9B28B]/70 shrink-0"
                      />
                      <div>
                        <p className="text-base text-[#F5F2EB]">{course.name}</p>
                        <p className="text-xs text-[#C9B28B] mt-0.5">
                          Coming soon · Not available now
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-6 pt-4 border-t border-[#D4AF37]/15 text-xs text-[#A39B8E]">
                Check our Announcements section for opening dates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. VISITOR-VISIBLE ANNOUNCEMENTS SECTION */}
      <section className="bg-black py-20 md:py-24 border-b border-[#D4AF37]/15">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl tracking-[0.06em] uppercase">
                <span className="font-light text-[#E8DCC3]">Center </span>
                <span className="font-semibold text-[#D4AF37]">Announcements</span>
              </h2>
              <p className="mt-3 text-sm text-[#A39B8E]">
                Updates, class notices, and graduation news from Biiftu Music Center.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="inline-flex border border-[#D4AF37]/35 bg-[#0A0A0A] p-1 self-start">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'graduation', label: 'Graduations' },
                  { id: 'general', label: 'General' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAnnouncementTab(tab.id)}
                  className={`px-4 py-1.5 text-xs tracking-wide transition-colors whitespace-nowrap cursor-pointer ${
                    announcementTab === tab.id
                      ? 'bg-[#D4AF37] text-black font-semibold'
                      : 'text-[#E8DCC3]/80 hover:text-[#F5F2EB]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Graduation Announcements Honest Empty State OR Live Graduation Cards */}
          {(announcementTab === 'all' || announcementTab === 'graduation') && (
            <div className="mb-8 border border-[#D4AF37]/35 bg-[#0A0A0A] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="font-serif text-2xl text-[#D4AF37]">Graduation Announcements</h3>
                <span className="text-xs text-[#A39B8E] font-mono tabular-nums">
                  {graduationAnnouncements.length}{' '}
                  {graduationAnnouncements.length === 1 ? 'post' : 'posts'}
                </span>
              </div>

              {graduationAnnouncements.length === 0 ? (
                <p className="text-sm sm:text-base text-[#E8DCC3]/85 py-3">
                  No graduates yet — our first graduation announcements will appear here.
                </p>
              ) : (
                <div className="divide-y divide-[#D4AF37]/20">
                  {graduationAnnouncements.map((item) => (
                    <article key={item.id} className="py-5 first:pt-1 last:pb-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#A39B8E] mb-2">
                        <span className="text-[#D4AF37]">Graduation</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.createdAt}</span>
                        <span aria-hidden="true">·</span>
                        <span>Posted by {item.authorName}</span>
                      </div>
                      <h4 className="font-serif text-2xl text-[#F5F2EB]">{item.title}</h4>
                      <p className="mt-2 text-sm text-[#E8DCC3]/85 leading-relaxed">
                        {item.message}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* General / Other Public Announcements */}
          {announcementTab !== 'graduation' && (
            <div className="space-y-4">
              {visibleAnnouncements
                .filter((a) => a.category !== 'graduation')
                .map((item) => (
                  <article
                    key={item.id}
                    className="border border-[#D4AF37]/20 bg-[#0A0A0A] p-6"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A39B8E] mb-2">
                      <span className="text-[#E8DCC3]">General Notice</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.createdAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.authorName}</span>
                    </div>
                    <h4 className="font-serif text-xl sm:text-2xl text-[#F5F2EB]">{item.title}</h4>
                    <p className="mt-2 text-sm text-[#E8DCC3]/80 leading-relaxed">{item.message}</p>
                  </article>
                ))}
            </div>
          )}

          <div className="mt-8 text-right">
            <button
              type="button"
              onClick={() => setPage('announcements')}
              className="text-xs tracking-[0.14em] uppercase text-[#D4AF37] hover:text-[#E5C96E] inline-flex items-center gap-2 cursor-pointer"
            >
              Open Announcements Page <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. INSPIRATIONAL QUOTE BAND — Wave Remedy minimal editorial quote */}
      <section className="bg-[#0A0A0A] py-24 border-b border-[#D4AF37]/15">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="font-serif text-5xl text-[#D4AF37]/40 leading-none mb-2" aria-hidden="true">
            “
          </p>
          <blockquote className="font-serif italic text-2xl sm:text-3xl text-[#F5F2EB] leading-relaxed">
            Music grows through patience, careful listening, and steady daily practice. Every
            musician begins with one honest note.
          </blockquote>
          <p className="mt-6 text-xs tracking-[0.18em] uppercase text-[#A39B8E]">
            Biiftu Music Center · Dembi Dollo
          </p>
          <div className="w-16 h-[1px] bg-[#D4AF37]/60 mx-auto mt-6" />
        </div>
      </section>

      {/* 6. BIG CALL-TO-ACTION — Wave Remedy "NEED QUALITY SOUND?" beige block */}
      <section className="bg-[#0F0F0F] py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-10">
            <div className="relative pl-6 sm:pl-10 py-6 max-w-xl">
              <div
                className="absolute left-0 top-0 bottom-0 w-36 sm:w-44 bg-[#C9B28B]"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <p className="font-serif text-3xl sm:text-4xl font-light tracking-[0.12em] uppercase text-black/80">
                  Need
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-[0.06em] uppercase text-[#F5F2EB] mt-1">
                  Quality <span className="text-[#D4AF37]">Sound?</span>
                </h2>
                <p className="mt-5 text-sm text-[#E8DCC3]/90 leading-relaxed bg-[#0F0F0F]/85 md:bg-transparent py-1">
                  Start your music course in Dembi Dollo or book reliable instruments for a full day
                  (6,000 ETB) or afternoon session (3,500 ETB).
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={() => goToRegisterWithCourse()}
                className="px-8 py-3.5 text-xs tracking-[0.16em] uppercase border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors whitespace-nowrap cursor-pointer"
              >
                Register Now
              </button>
              <button
                type="button"
                onClick={() => setPage('contact')}
                className="px-8 py-3 text-xs tracking-[0.16em] uppercase text-[#A39B8E] hover:text-[#E8DCC3] transition-colors whitespace-nowrap cursor-pointer text-center"
              >
                Contact Center
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
