import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Bug,
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  PlayCircle,
  Users,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { COURSES, IMAGES } from '../data/courses';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { PublicHeader } from '../components/PublicHeader';
import { PublicFooter } from '../components/PublicFooter';

const SAMPLE_HERO_BUGS = [
  {
    code: 'BUG-104',
    severity: 'Severity: High',
    status: 'Verified',
    summary: 'Checkout coupon code "QA10" applies 100% discount instead of 10%',
    steps: [
      '1. Add "Manual QA for Beginners" to cart.',
      '2. Enter promo code QA10 and click Apply.',
      '3. Observe total payable amount in order summary.',
    ],
    expected: 'Total drops by 10% (PKR 4,050).',
    actual: 'Total becomes PKR 0 at checkout.',
    labId: 'lab-checkout',
  },
  {
    code: 'BUG-108',
    severity: 'Severity: High',
    status: 'Verified',
    summary: 'Signup form accepts invalid email "ayesha-at-gmail" without @ symbol',
    steps: [
      '1. Open staging signup page at ShopPK.',
      '2. Enter "ayesha-at-gmail" in Email address.',
      '3. Observe validation badge below input.',
    ],
    expected: 'Inline error asks for valid email format.',
    actual: 'Green "Valid email address" checkmark appears.',
    labId: 'lab-signup',
  },
];

export const HomePage: React.FC = () => {
  const { navigate } = useAcademy();
  const [heroBugIdx, setHeroBugIdx] = useState(0);
  const heroBug = SAMPLE_HERO_BUGS[heroBugIdx];

  const featuredCourses = COURSES.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5">
              <p className="font-label text-xs font-semibold text-primary tracking-wide">
                Built for beginners in Pakistan
              </p>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[48px] lg:leading-[56px] tracking-[-0.02em] text-on-surface text-balance">
                Learn Manual QA, step by step
              </h1>

              <p className="font-body text-base md:text-lg leading-relaxed text-on-surface-muted max-w-prose">
                Master software testing fundamentals, write clear Jira bug reports, and practice on
                real web apps—designed to help you land your first QA Engineer role in Lahore,
                Karachi, Islamabad, or remote.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('courses')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Browse Courses
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate('lesson-player', {
                      courseId: 'manual-qa-for-beginners',
                      lessonId: 'mqa-1',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-surface-card text-on-surface border border-outline hover:bg-surface-subtle font-label text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>Free Preview Lesson</span>
                </button>
              </div>
            </div>

            {/* Right-side Illustration: Interactive Bug Report Card */}
            <div className="lg:col-span-6">
              <div className="bg-surface-card border border-outline rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-5">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-outline">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded bg-primary-soft text-primary flex items-center justify-center">
                      <Bug className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-sm font-medium text-on-surface tabular-nums">
                      {heroBug.code}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <span className="px-2.5 py-1 rounded bg-error-container text-on-error-container whitespace-nowrap">
                      {heroBug.severity}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-accent-container text-on-accent-container whitespace-nowrap">
                      {heroBug.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-on-surface-muted">Summary</span>
                  <p className="font-title font-bold text-base text-on-surface text-balance">
                    {heroBug.summary}
                  </p>
                </div>

                <div className="bg-surface rounded-lg p-4 border border-outline flex flex-col gap-2">
                  <span className="font-label text-xs font-semibold text-on-surface-muted">
                    Steps to reproduce
                  </span>
                  <ol className="flex flex-col gap-1 font-body text-sm text-on-surface">
                    {heroBug.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-lg bg-accent-container/40 border border-outline flex flex-col gap-1">
                    <span className="font-label text-xs font-semibold text-accent-text">
                      Expected result
                    </span>
                    <p className="font-body text-xs leading-relaxed text-on-surface">
                      {heroBug.expected}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-lg bg-error-container/40 border border-outline flex flex-col gap-1">
                    <span className="font-label text-xs font-semibold text-error">Actual result</span>
                    <p className="font-body text-xs leading-relaxed text-on-surface">
                      {heroBug.actual}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-outline flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setHeroBugIdx((i) => (i + 1) % SAMPLE_HERO_BUGS.length)}
                    className="font-label text-xs font-semibold text-on-surface-muted hover:text-primary cursor-pointer"
                  >
                    View next sample ticket
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('practice-lab', { labId: heroBug.labId })}
                    className="inline-flex items-center gap-1 font-label text-xs font-semibold text-primary hover:text-primary-hover cursor-pointer"
                  >
                    <span>Practice finding this bug</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Stats Bar */}
        <section className="max-w-[1280px] mx-auto px-4 md:px-8 pb-12 md:pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-surface-card border border-outline rounded-xl p-6 md:p-8 shadow-sm">
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-lg bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="font-headline font-bold text-2xl md:text-3xl text-on-surface tabular-nums">
                  2,480+
                </span>
                <span className="font-body text-xs md:text-sm text-on-surface-muted">
                  Pakistani students trained
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 md:border-l md:border-outline md:pl-6 pt-4 md:pt-0 border-t md:border-t-0 border-outline">
              <span className="w-12 h-12 rounded-lg bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
                <BookOpen className="w-6 h-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="font-headline font-bold text-2xl md:text-3xl text-on-surface tabular-nums">
                  64
                </span>
                <span className="font-body text-xs md:text-sm text-on-surface-muted">
                  Structured video lessons &amp; labs
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 md:border-l md:border-outline md:pl-6 pt-4 md:pt-0 border-t md:border-t-0 border-outline">
              <span className="w-12 h-12 rounded-lg bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="font-headline font-bold text-2xl md:text-3xl text-on-surface">
                  Verified
                </span>
                <span className="font-body text-xs md:text-sm text-on-surface-muted">
                  Completion certificate included
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Why QA Academy (3 feature cards) */}
        <section id="about" className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-16 border-t border-outline">
          <div className="flex flex-col gap-2 mb-10 max-w-2xl">
            <h2 className="font-headline font-bold text-2xl md:text-4xl text-on-surface">
              Why QA Academy
            </h2>
            <p className="font-body text-base md:text-lg text-on-surface-muted">
              Practical manual testing skills built around what local software houses and remote
              teams actually test in interviews.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <article className="bg-surface-card border border-outline rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-4 h-full">
              <span className="w-11 h-11 rounded-lg bg-primary-soft text-primary flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-title font-bold text-lg text-on-surface">Step-by-step curriculum</h3>
              <p className="font-body text-sm leading-relaxed text-on-surface-muted">
                Start with zero coding background. Learn SDLC, STLC, test scenarios, and boundary
                value analysis in plain, clear English.
              </p>
            </article>

            <article className="bg-surface-card border border-outline rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-4 h-full">
              <span className="w-11 h-11 rounded-lg bg-accent-container text-on-accent-container flex items-center justify-center">
                <FlaskConical className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-title font-bold text-lg text-on-surface">
                Interactive bug practice labs
              </h3>
              <p className="font-body text-sm leading-relaxed text-on-surface-muted">
                Hunt real defects inside deliberately buggy forms and checkout flows, then write
                Jira-ready bug reports with instant feedback.
              </p>
            </article>

            <article className="bg-surface-card border border-outline rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-4 h-full">
              <span className="w-11 h-11 rounded-lg bg-primary-soft text-primary flex items-center justify-center">
                <BadgeCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-title font-bold text-lg text-on-surface">
                Portfolio &amp; interview prep
              </h3>
              <p className="font-body text-sm leading-relaxed text-on-surface-muted">
                Graduate with a verified certificate, downloadable test case templates, and mock QA
                interview questions used in Pakistan.
              </p>
            </article>
          </div>
        </section>

        {/* Featured Courses Grid */}
        <section className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-16 border-t border-outline">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline font-bold text-2xl md:text-4xl text-on-surface">
                Featured courses
              </h2>
              <p className="font-body text-sm md:text-base text-on-surface-muted">
                Structured tracks from your very first test case to API and mobile testing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('courses')}
              className="font-label text-sm font-semibold text-primary hover:text-primary-hover inline-flex items-center gap-1 cursor-pointer"
            >
              <span>View all {COURSES.length} courses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {featuredCourses.map((course) => (
              <button
                key={course.id}
                type="button"
                onClick={() => navigate('course-detail', { courseId: course.id })}
                className="text-left bg-surface-card border border-outline rounded-xl overflow-hidden shadow-sm hover:border-primary transition-colors duration-150 flex flex-col h-full cursor-pointer group"
              >
                <ImageWithFallback
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover border-b border-outline"
                />
                <div className="p-6 flex-1 flex flex-col justify-between gap-4 w-full">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs text-on-surface-muted">
                      <span className="font-semibold text-primary">{course.level}</span>
                      <span className="tabular-nums">{course.lessonCount} lessons</span>
                    </div>
                    <h3 className="font-title font-bold text-lg text-on-surface group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>
                    <p className="font-body text-xs leading-relaxed text-on-surface-muted">
                      {course.shortDesc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-outline flex items-center justify-between w-full">
                    {course.pricePKR === 0 ? (
                      <span className="px-2.5 py-1 rounded bg-accent-container text-on-accent-container font-label text-xs font-semibold">
                        Free
                      </span>
                    ) : (
                      <span className="font-title font-bold text-base text-on-surface tabular-nums">
                        PKR {course.pricePKR.toLocaleString()}
                      </span>
                    )}
                    <span className="font-label text-xs font-semibold text-primary">
                      {course.pricePKR === 0 ? 'Start free' : 'View course'}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* What You'll Learn Checklist + Instructor Intro */}
        <section id="instructor" className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-16 border-t border-outline">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-surface-card border border-outline rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-6">
              <h2 className="font-headline font-bold text-2xl md:text-3xl text-on-surface">
                What you&apos;ll learn
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Software Development & Testing Life Cycles (SDLC / STLC)',
                  'Writing structured test cases & traceability matrices',
                  'Boundary Value Analysis & Equivalence Partitioning',
                  'Filing clear, reproducible bug reports in Jira',
                  'Smoke, sanity, and regression testing workflows',
                  'Chrome DevTools & responsive mobile web inspection',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-accent-text shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="font-body text-sm leading-relaxed text-on-surface">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface-card border border-outline rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <ImageWithFallback
                  src={IMAGES.zainab}
                  alt="Zainab Tariq, Lead QA Instructor"
                  className="w-16 h-16 rounded-full object-cover border border-outline shrink-0"
                />
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-xs font-semibold text-primary">Your Instructor</span>
                  <h3 className="font-title font-bold text-lg text-on-surface">Zainab Tariq</h3>
                  <span className="font-body text-xs text-on-surface-muted">
                    Principal QA Lead · 8+ years in Lahore &amp; Islamabad
                  </span>
                </div>
              </div>
              <p className="font-body text-sm leading-relaxed text-on-surface-muted">
                Zainab has led QA teams at fintech and SaaS companies across Pakistan, hiring and
                mentoring over 40 junior testers. She built QA Academy to bridge the gap between
                university degrees and real sprint testing.
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-16 border-t border-outline">
          <div className="flex flex-col gap-2 mb-10">
            <h2 className="font-headline font-bold text-2xl md:text-4xl text-on-surface">
              Student outcomes
            </h2>
            <p className="font-body text-sm md:text-base text-on-surface-muted">
              Hear from beginners across Pakistan who started with zero prior QA experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {[
              {
                quote:
                  '"The Bug Report Practice Lab helped me understand how real teams expect steps to reproduce. I used my lab portfolio in my first interview in Gulberg and got hired."',
                name: 'Bilal Ahmed',
                role: 'Junior QA Engineer · Lahore',
              },
              {
                quote:
                  '"I switched from customer support to software testing in three months. Every lesson is direct, free of fluff, and shows exact examples in Jira and spreadsheets."',
                name: 'Ayesha Khan',
                role: 'QA Analyst · Karachi',
              },
              {
                quote:
                  '"Final-year CS students rarely learn manual testing properly. This course taught me boundary value analysis and regression suites clearly."',
                name: 'Usman Raza',
                role: 'BSCS Graduate · Islamabad',
              },
            ].map((t, i) => (
              <article
                key={i}
                className="bg-surface-card border border-outline rounded-xl p-6 md:p-8 shadow-sm flex flex-col justify-between gap-6 h-full"
              >
                <p className="font-body text-sm leading-relaxed text-on-surface">{t.quote}</p>
                <div className="flex flex-col gap-0.5 pt-4 border-t border-outline">
                  <span className="font-title font-bold text-base text-on-surface">{t.name}</span>
                  <span className="font-body text-xs text-on-surface-muted">{t.role}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="max-w-[1280px] mx-auto px-4 md:px-8 pb-16">
          <div className="bg-primary text-on-primary rounded-xl p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-xl">
              <h2 className="font-headline font-bold text-2xl md:text-3xl text-on-primary">
                Ready to find your first bug?
              </h2>
              <p className="font-body text-sm md:text-base text-primary-container">
                Start with our free preview lesson or jump straight into the interactive Bug Report
                Practice Lab.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('practice-lab', { labId: 'lab-signup' })}
                className="inline-flex items-center justify-center px-6 py-3 rounded bg-accent text-on-accent hover:opacity-90 font-label text-sm font-semibold transition-opacity duration-150 whitespace-nowrap cursor-pointer"
              >
                Try Practice Lab
              </button>
              <button
                type="button"
                onClick={() => navigate('courses')}
                className="inline-flex items-center justify-center px-6 py-3 rounded bg-surface-card text-on-surface hover:bg-surface-subtle font-label text-sm font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                Browse Courses
              </button>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};
