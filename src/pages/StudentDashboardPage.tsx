import React, { useState } from 'react';
import {
  Award,
  Bookmark,
  BookOpen,
  Bug,
  CheckCircle2,
  Download,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  Play,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { COURSES } from '../data/courses';
import { CertificateRecord, DashboardSection } from '../types';
import { ImageWithFallback } from '../components/ImageWithFallback';

function downloadCertificateSvg(cert: CertificateRecord) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="820" viewBox="0 0 1200 820">
  <rect width="1200" height="820" fill="#FAFAF7"/>
  <rect x="36" y="36" width="1128" height="748" rx="16" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
  <rect x="36" y="36" width="1128" height="16" fill="#3730A3"/>
  <text x="90" y="130" font-family="sans-serif" font-size="24" font-weight="700" fill="#3730A3">QA ACADEMY · PAKISTAN</text>
  <text x="90" y="210" font-family="sans-serif" font-size="18" font-weight="600" fill="#006B5F">VERIFIED CERTIFICATE OF COMPLETION</text>
  <text x="90" y="310" font-family="sans-serif" font-size="52" font-weight="700" fill="#111827">${cert.studentName}</text>
  <text x="90" y="380" font-family="sans-serif" font-size="22" fill="#4B5563">has successfully completed all lessons and practical assessments for</text>
  <text x="90" y="455" font-family="sans-serif" font-size="36" font-weight="700" fill="#3730A3">${cert.courseTitle}</text>
  <line x1="90" y1="560" x2="1110" y2="560" stroke="#E5E7EB" stroke-width="2"/>
  <text x="90" y="625" font-family="sans-serif" font-size="18" font-weight="700" fill="#111827">${cert.instructor}</text>
  <text x="90" y="655" font-family="sans-serif" font-size="15" fill="#4B5563">Lead QA Instructor</text>
  <text x="520" y="625" font-family="sans-serif" font-size="18" font-weight="700" fill="#111827">${cert.issuedDate}</text>
  <text x="520" y="655" font-family="sans-serif" font-size="15" fill="#4B5563">Date Issued</text>
  <text x="860" y="625" font-family="monospace" font-size="18" font-weight="700" fill="#111827">${cert.credentialId}</text>
  <text x="860" y="655" font-family="sans-serif" font-size="15" fill="#4B5563">Credential ID</text>
</svg>`;
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${cert.credentialId}-${cert.courseId}.svg`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const StudentDashboardPage: React.FC = () => {
  const {
    state,
    dashboardSection,
    setDashboardSection,
    navigate,
    getCourseProgress,
    toggleWishlist,
    enrollCourse,
    updateProfile,
    logout,
  } = useAcademy();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [previewCert, setPreviewCert] = useState<CertificateRecord | null>(null);
  const [profileName, setProfileName] = useState(state.profile.name);
  const [profileCity, setProfileCity] = useState(state.profile.city);
  const [profileEmail, setProfileEmail] = useState(state.profile.email);
  const [profileSaved, setProfileSaved] = useState(false);

  const enrolledCourses = COURSES.filter((c) => state.enrolledCourseIds.includes(c.id));
  const wishlistCourses = COURSES.filter((c) => state.wishlistCourseIds.includes(c.id));

  const totalCompletedLessons = Object.values(state.completedLessons).reduce(
    (sum, list) => sum + list.length,
    0
  );
  // Seeded baseline + user deltas for consistent realistic feel
  const displayedCompletedLessons = Math.max(14, totalCompletedLessons + 6);

  const primaryCourse =
    enrolledCourses.find((c) => c.id === 'manual-qa-for-beginners') || enrolledCourses[0] || COURSES[0];
  const primaryProgress = getCourseProgress(primaryCourse.id);
  const primaryCompletedIds = state.completedLessons[primaryCourse.id] || [];
  const nextLesson =
    primaryCourse.lessons.find((l) => !primaryCompletedIds.includes(l.id)) ||
    primaryCourse.lessons[primaryCourse.lessons.length - 1];

  const navItems: Array<{ id: DashboardSection; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'my-courses', label: 'My Courses', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'quizzes', label: 'Quizzes', icon: <HelpCircle className="w-5 h-5" /> },
    { id: 'certificates', label: 'Certificates', icon: <Award className="w-5 h-5" /> },
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
    { id: 'wishlist', label: 'Wishlist', icon: <Bookmark className="w-5 h-5" /> },
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: profileName, city: profileCity, email: profileEmail });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full">
      <div className="flex flex-col gap-8">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <span className="w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-title font-bold text-lg text-on-surface">QA Academy</span>
        </button>

        <nav aria-label="Student navigation" className="flex flex-col gap-1">
          {navItems.map((item) => {
            const active = dashboardSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setDashboardSection(item.id);
                  setMobileSidebarOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg font-label text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'bg-primary-soft text-primary'
                    : 'text-on-surface-muted hover:bg-surface-subtle hover:text-on-surface'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-6 border-t border-outline flex flex-col gap-2">
        <button
          type="button"
          onClick={() => navigate('courses')}
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-on-surface-muted hover:bg-surface-subtle hover:text-on-surface font-label text-sm font-semibold transition-colors cursor-pointer"
        >
          <BookOpen className="w-5 h-5" />
          <span>Browse Catalog</span>
        </button>
        <button
          type="button"
          onClick={logout}
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-on-surface-muted hover:bg-error-container hover:text-on-error-container font-label text-sm font-semibold transition-colors cursor-pointer"
        >
          <LogOut className="w-5 h-5" />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface text-on-surface">
      {/* Mobile Top Header */}
      <div className="lg:hidden bg-surface-card border-b border-outline px-4 h-16 flex items-center justify-between sticky top-0 z-30">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <span className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center">
            <ShieldCheck className="w-4 h-4" />
          </span>
          <span className="font-title font-bold text-base text-on-surface">QA Academy</span>
        </button>
        <button
          type="button"
          aria-label="Open student menu"
          onClick={() => setMobileSidebarOpen((v) => !v)}
          className="w-10 h-10 rounded border border-outline flex items-center justify-center"
        >
          {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileSidebarOpen && (
        <div className="lg:hidden bg-surface-card border-b border-outline p-4">
          {sidebarContent}
        </div>
      )}

      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-surface-card border-r border-outline min-h-screen p-6 flex-col justify-between sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Main Dashboard Content */}
      <main className="flex-1 p-4 md:p-8 lg:p-10 max-w-[1180px] flex flex-col gap-8">
        {/* Greeting Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <ImageWithFallback
              src={state.profile.avatar}
              alt={state.profile.name}
              className="w-14 h-14 rounded-full object-cover border border-outline shrink-0"
            />
            <div className="flex flex-col gap-0.5">
              <h1 className="font-headline font-bold text-2xl md:text-3xl text-on-surface">
                Welcome back, {state.profile.name}
              </h1>
              <span className="font-body text-xs md:text-sm text-on-surface-muted">
                {state.profile.city} · {state.profile.cohort} · {state.profile.track}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('practice-lab', { labId: 'lab-signup' })}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Bug className="w-4 h-4" aria-hidden="true" />
            <span>Open Practice Lab</span>
          </button>
        </header>

        {dashboardSection === 'overview' && (
          <>
            {/* 3 Stat Cards */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-surface-card border border-outline rounded-xl p-6 shadow-sm flex items-center gap-4">
                <span className="w-12 h-12 rounded-lg bg-primary-soft text-primary flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="font-headline font-bold text-2xl text-on-surface tabular-nums">
                    {enrolledCourses.length}
                  </span>
                  <span className="font-body text-xs text-on-surface-muted">Courses enrolled</span>
                </div>
              </div>

              <div className="bg-surface-card border border-outline rounded-xl p-6 shadow-sm flex items-center gap-4">
                <span className="w-12 h-12 rounded-lg bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="font-headline font-bold text-2xl text-on-surface tabular-nums">
                    {displayedCompletedLessons}
                  </span>
                  <span className="font-body text-xs text-on-surface-muted">Lessons completed</span>
                </div>
              </div>

              <div className="bg-surface-card border border-outline rounded-xl p-6 shadow-sm flex items-center gap-4">
                <span className="w-12 h-12 rounded-lg bg-primary-soft text-primary flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="font-headline font-bold text-2xl text-on-surface tabular-nums">
                    {state.certificates.length}
                  </span>
                  <span className="font-body text-xs text-on-surface-muted">
                    {state.certificates.length === 1 ? 'Certificate earned' : 'Certificates earned'}
                  </span>
                </div>
              </div>
            </section>

            {/* Continue Learning Card */}
            <section className="bg-surface-card border border-outline rounded-xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex flex-col gap-2.5 flex-1">
                <span className="self-start px-2.5 py-1 rounded bg-primary-soft text-on-primary-soft font-label text-xs font-semibold">
                  Continue learning
                </span>
                <h2 className="font-title font-bold text-lg text-on-surface">
                  {primaryCourse.title} — Lesson {nextLesson.number}: {nextLesson.title}
                </h2>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <div className="flex-1 min-w-[200px] max-w-md h-2.5 rounded-full bg-surface-subtle overflow-hidden">
                    <div
                      className="h-full bg-accent rounded-full transition-all duration-300"
                      style={{ width: `${primaryProgress.percent}%` }}
                    />
                  </div>
                  <span className="font-label text-xs font-medium text-on-surface-muted tabular-nums">
                    {primaryProgress.percent}% complete ({primaryProgress.completed} of{' '}
                    {primaryProgress.total} lessons)
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  navigate('lesson-player', {
                    courseId: primaryCourse.id,
                    lessonId: nextLesson.id,
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-sm font-semibold shrink-0 transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Resume Lesson {nextLesson.number}</span>
              </button>
            </section>

            {/* My Courses Grid */}
            <section className="flex flex-col gap-4">
              <h2 className="font-title font-bold text-lg text-on-surface">My courses</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {enrolledCourses.slice(0, 3).map((course) => {
                  const prog = getCourseProgress(course.id);
                  const isDone = prog.percent === 100;
                  return (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => navigate('lesson-player', { courseId: course.id })}
                      className="text-left bg-surface-card border border-outline rounded-xl p-6 shadow-sm hover:border-primary transition-colors flex flex-col justify-between gap-4 cursor-pointer"
                    >
                      <div className="flex flex-col gap-1">
                        <span
                          className={`font-label text-xs font-semibold ${
                            isDone ? 'text-accent-text' : 'text-primary'
                          }`}
                        >
                          {isDone ? 'Completed' : 'In progress'}
                        </span>
                        <h3 className="font-title font-bold text-base text-on-surface">
                          {course.title}
                        </h3>
                        <span className="font-body text-xs text-on-surface-muted">
                          Instructor: {course.instructor}
                        </span>
                      </div>

                      <div className="flex flex-col gap-1.5 w-full">
                        <div className="flex justify-between text-xs text-on-surface-muted tabular-nums">
                          <span>{isDone ? 'Completed' : 'Progress'}</span>
                          <span className={isDone ? 'text-accent-text font-semibold' : ''}>
                            {prog.percent}%
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-surface-subtle overflow-hidden">
                          <div
                            className="h-full bg-accent rounded-full transition-all duration-300"
                            style={{ width: `${prog.percent}%` }}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Recent Quiz Results Table + Certificate Card */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 bg-surface-card border border-outline rounded-xl shadow-sm overflow-hidden">
                <div className="p-5 border-b border-outline flex items-center justify-between">
                  <h2 className="font-title font-bold text-lg text-on-surface">
                    Recent quiz results
                  </h2>
                  <button
                    type="button"
                    onClick={() => setDashboardSection('quizzes')}
                    className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    View all
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-surface text-xs text-on-surface-muted border-b border-outline">
                      <tr>
                        <th className="py-3 px-5 font-semibold">Quiz</th>
                        <th className="py-3 px-5 font-semibold">Course</th>
                        <th className="py-3 px-5 font-semibold">Date</th>
                        <th className="py-3 px-5 font-semibold">Score</th>
                        <th className="py-3 px-5 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline text-xs md:text-sm">
                      {state.quizResults.slice(0, 4).map((row) => (
                        <tr key={row.id}>
                          <td className="py-3.5 px-5 font-medium text-on-surface">
                            {row.quizName}
                          </td>
                          <td className="py-3.5 px-5 text-on-surface-muted">{row.courseTitle}</td>
                          <td className="py-3.5 px-5 text-on-surface-muted tabular-nums whitespace-nowrap">
                            {row.date}
                          </td>
                          <td className="py-3.5 px-5 font-medium text-on-surface tabular-nums whitespace-nowrap">
                            {row.score} / {row.total}
                          </td>
                          <td className="py-3.5 px-5">
                            <span
                              className={`px-2 py-0.5 rounded text-xs font-semibold ${
                                row.passed
                                  ? 'bg-accent-container text-on-accent-container'
                                  : 'bg-warning-container text-on-warning-container'
                              }`}
                            >
                              {row.passed ? 'Passed' : 'Review'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Certificate Download Card */}
              {state.certificates[0] && (
                <article className="lg:col-span-4 bg-surface-card border border-outline rounded-xl p-6 shadow-sm flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col">
                      <span className="font-label text-xs font-semibold text-accent-text">
                        Verified Certificate
                      </span>
                      <h3 className="font-title font-bold text-base text-on-surface">
                        {state.certificates[0].courseTitle}
                      </h3>
                    </div>
                  </div>
                  <p className="font-body text-xs leading-relaxed text-on-surface-muted">
                    Issued to {state.certificates[0].studentName} on{' '}
                    {state.certificates[0].issuedDate} · Credential ID:{' '}
                    <span className="font-mono text-on-surface">
                      {state.certificates[0].credentialId}
                    </span>
                  </p>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => downloadCertificateSvg(state.certificates[0])}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download Certificate</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewCert(state.certificates[0])}
                      className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                    >
                      Preview credential
                    </button>
                  </div>
                </article>
              )}
            </section>
          </>
        )}

        {dashboardSection === 'my-courses' && (
          <section className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2 className="font-headline font-bold text-2xl text-on-surface">
                My Enrolled Courses ({enrolledCourses.length})
              </h2>
              <button
                type="button"
                onClick={() => navigate('courses')}
                className="text-sm font-semibold text-primary hover:underline cursor-pointer"
              >
                Explore more courses
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledCourses.map((course) => {
                const prog = getCourseProgress(course.id);
                return (
                  <div
                    key={course.id}
                    className="bg-surface-card border border-outline rounded-xl overflow-hidden shadow-sm flex flex-col"
                  >
                    <ImageWithFallback
                      src={course.image}
                      alt={course.title}
                      className="w-full h-36 object-cover border-b border-outline"
                    />
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <span className="text-xs font-semibold text-primary">{course.category}</span>
                        <h3 className="font-title font-bold text-base text-on-surface mt-1">
                          {course.title}
                        </h3>
                        <p className="text-xs text-on-surface-muted mt-1">
                          {prog.completed} of {prog.total} lessons completed ({prog.percent}%)
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate('lesson-player', { courseId: course.id })}
                        className="w-full py-2.5 px-4 rounded bg-primary text-on-primary hover:bg-primary-hover text-xs font-semibold cursor-pointer"
                      >
                        {prog.percent === 100 ? 'Review Course' : 'Resume Learning'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {dashboardSection === 'quizzes' && (
          <section className="bg-surface-card border border-outline rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-outline flex items-center justify-between">
              <div>
                <h2 className="font-headline font-bold text-xl text-on-surface">Quiz History</h2>
                <p className="text-xs text-on-surface-muted mt-0.5">
                  Scores recorded from course checkpoint assessments.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate('lesson-player', {
                    courseId: 'manual-qa-for-beginners',
                    lessonId: 'mqa-4',
                  })
                }
                className="px-4 py-2 rounded bg-primary text-on-primary text-xs font-semibold cursor-pointer"
              >
                Take BVA Quiz
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface text-xs text-on-surface-muted border-b border-outline">
                  <tr>
                    <th className="py-3 px-6 font-semibold">Quiz</th>
                    <th className="py-3 px-6 font-semibold">Course</th>
                    <th className="py-3 px-6 font-semibold">Date</th>
                    <th className="py-3 px-6 font-semibold">Score</th>
                    <th className="py-3 px-6 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline text-sm">
                  {state.quizResults.map((row) => (
                    <tr key={row.id}>
                      <td className="py-3.5 px-6 font-medium text-on-surface">{row.quizName}</td>
                      <td className="py-3.5 px-6 text-on-surface-muted">{row.courseTitle}</td>
                      <td className="py-3.5 px-6 text-on-surface-muted tabular-nums">{row.date}</td>
                      <td className="py-3.5 px-6 font-medium text-on-surface tabular-nums">
                        {row.score} / {row.total}
                      </td>
                      <td className="py-3.5 px-6">
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-semibold ${
                            row.passed
                              ? 'bg-accent-container text-on-accent-container'
                              : 'bg-warning-container text-on-warning-container'
                          }`}
                        >
                          {row.passed ? 'Passed' : 'Review'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {dashboardSection === 'certificates' && (
          <section className="flex flex-col gap-5">
            <h2 className="font-headline font-bold text-2xl text-on-surface">
              Earned Certificates ({state.certificates.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {state.certificates.map((cert) => (
                <article
                  key={cert.id}
                  className="bg-surface-card border border-outline rounded-xl p-6 shadow-sm flex flex-col gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-lg bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
                      <Award className="w-6 h-6" />
                    </span>
                    <div>
                      <span className="text-xs font-semibold text-accent-text">
                        Verified Credential
                      </span>
                      <h3 className="font-title font-bold text-lg text-on-surface">
                        {cert.courseTitle}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-on-surface-muted">
                    Issued to <strong className="text-on-surface">{cert.studentName}</strong> on{' '}
                    {cert.issuedDate} · ID:{' '}
                    <span className="font-mono text-on-surface">{cert.credentialId}</span>
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => downloadCertificateSvg(cert)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover text-xs font-semibold cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download SVG</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="px-4 py-2.5 rounded border border-outline bg-surface hover:bg-surface-subtle text-xs font-semibold text-on-surface cursor-pointer"
                    >
                      View Certificate
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {dashboardSection === 'profile' && (
          <section className="bg-surface-card border border-outline rounded-xl p-6 md:p-8 shadow-sm max-w-xl flex flex-col gap-5">
            <h2 className="font-headline font-bold text-xl text-on-surface">Student Profile</h2>
            <form onSubmit={handleSaveProfile} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-on-surface">Full name</span>
                <input
                  type="text"
                  required
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="rounded border border-outline bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-on-surface">Email</span>
                <input
                  type="email"
                  required
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="rounded border border-outline bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-on-surface">City</span>
                <input
                  type="text"
                  required
                  value={profileCity}
                  onChange={(e) => setProfileCity(e.target.value)}
                  className="rounded border border-outline bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </label>
              <div className="flex items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover text-sm font-semibold cursor-pointer"
                >
                  Save changes
                </button>
                {profileSaved && (
                  <span className="text-xs font-semibold text-accent-text">Profile updated</span>
                )}
              </div>
            </form>
          </section>
        )}

        {dashboardSection === 'wishlist' && (
          <section className="flex flex-col gap-5">
            <h2 className="font-headline font-bold text-2xl text-on-surface">
              Saved Wishlist ({wishlistCourses.length})
            </h2>
            {wishlistCourses.length === 0 ? (
              <div className="bg-surface-card border border-outline rounded-xl p-8 text-center flex flex-col items-center gap-3">
                <p className="text-sm text-on-surface-muted">Your wishlist is empty.</p>
                <button
                  type="button"
                  onClick={() => navigate('courses')}
                  className="px-5 py-2 rounded bg-primary text-on-primary text-xs font-semibold cursor-pointer"
                >
                  Browse Courses
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlistCourses.map((course) => (
                  <div
                    key={course.id}
                    className="bg-surface-card border border-outline rounded-xl overflow-hidden shadow-sm flex flex-col"
                  >
                    <ImageWithFallback
                      src={course.image}
                      alt={course.title}
                      className="w-full h-36 object-cover border-b border-outline"
                    />
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <h3 className="font-title font-bold text-base text-on-surface">
                          {course.title}
                        </h3>
                        <p className="text-xs text-on-surface-muted mt-1">{course.shortDesc}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            enrollCourse(course.id);
                            navigate('lesson-player', { courseId: course.id });
                          }}
                          className="flex-1 py-2 px-3 rounded bg-primary text-on-primary text-xs font-semibold cursor-pointer"
                        >
                          Enroll
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(course.id)}
                          className="py-2 px-3 rounded border border-outline text-xs font-semibold text-on-surface-muted hover:text-error cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Certificate Preview Modal */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl bg-surface-card border border-outline rounded-xl shadow-xl overflow-hidden">
            <div className="h-2 bg-primary" />
            <div className="p-6 md:p-10 flex flex-col gap-6">
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-label text-xs font-semibold text-accent-text">
                    VERIFIED CERTIFICATE OF COMPLETION
                  </span>
                  <h2 className="font-headline font-bold text-2xl text-primary mt-1">
                    QA Academy · Pakistan
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={() => setPreviewCert(null)}
                  className="p-1.5 rounded hover:bg-surface-subtle cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-4 border-y border-outline flex flex-col gap-2">
                <span className="text-xs text-on-surface-muted">This certifies that</span>
                <p className="font-headline font-bold text-3xl text-on-surface">
                  {previewCert.studentName}
                </p>
                <span className="text-sm text-on-surface-muted">
                  has successfully completed all coursework and practical labs for
                </span>
                <p className="font-title font-bold text-xl text-primary">
                  {previewCert.courseTitle}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 text-xs">
                <div>
                  <p className="font-semibold text-on-surface">{previewCert.instructor}</p>
                  <p className="text-on-surface-muted">Lead QA Instructor</p>
                </div>
                <div>
                  <p className="font-semibold text-on-surface tabular-nums">
                    {previewCert.issuedDate}
                  </p>
                  <p className="text-on-surface-muted">Date Issued</p>
                </div>
                <div>
                  <p className="font-mono font-semibold text-on-surface">
                    {previewCert.credentialId}
                  </p>
                  <p className="text-on-surface-muted">Credential ID</p>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => downloadCertificateSvg(previewCert)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover text-xs font-semibold cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Certificate</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
