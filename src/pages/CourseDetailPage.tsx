import React, { useState } from 'react';
import {
  Award,
  Bookmark,
  Bug,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  HelpCircle,
  Play,
  Star,
  UserCheck,
  Users,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { COURSES } from '../data/courses';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { PublicHeader } from '../components/PublicHeader';
import { PublicFooter } from '../components/PublicFooter';

export const CourseDetailPage: React.FC = () => {
  const { activeCourseId, state, navigate, enrollCourse, toggleWishlist } = useAcademy();
  const course = COURSES.find((c) => c.id === activeCourseId) || COURSES[0];

  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'instructor' | 'reviews'>(
    'curriculum'
  );
  const [expandedLessons, setExpandedLessons] = useState<Record<string, boolean>>({
    [course.lessons[0]?.id || '']: true,
  });

  const isEnrolled = state.enrolledCourseIds.includes(course.id);
  const isWishlisted = state.wishlistCourseIds.includes(course.id);

  const toggleLesson = (id: string) => {
    setExpandedLessons((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleEnrollOrContinue = () => {
    if (!isEnrolled) {
      enrollCourse(course.id);
    }
    navigate('lesson-player', { courseId: course.id });
  };

  const handlePreview = () => {
    navigate('lesson-player', {
      courseId: course.id,
      lessonId: course.lessons[0]?.id,
    });
  };

  const enrollmentCard = (
    <article className="bg-surface-card border border-outline rounded-xl overflow-hidden shadow-md flex flex-col">
      <ImageWithFallback
        src={course.image}
        alt={`${course.title} preview`}
        className="w-full h-48 object-cover border-b border-outline"
      />
      <div className="p-6 flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-headline font-bold text-2xl md:text-3xl text-on-surface tabular-nums">
            {course.pricePKR === 0 ? 'Free' : `PKR ${course.pricePKR.toLocaleString()}`}
          </span>
          <span className="px-2.5 py-1 rounded bg-accent-container text-on-accent-container font-label text-xs font-semibold">
            Lifetime access
          </span>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={handleEnrollOrContinue}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-sm font-semibold transition-colors duration-150 cursor-pointer"
          >
            {isEnrolled ? 'Continue Learning' : 'Enroll Now'}
          </button>
          <button
            type="button"
            onClick={handlePreview}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-surface-card text-on-surface border border-outline hover:bg-surface-subtle font-label text-sm font-semibold transition-colors duration-150 cursor-pointer"
          >
            Watch Free Preview
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(course.id)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded text-on-surface-muted hover:text-primary font-label text-xs font-semibold cursor-pointer"
          >
            <Bookmark className={`w-4 h-4 ${isWishlisted ? 'fill-primary text-primary' : ''}`} />
            <span>{isWishlisted ? 'Saved to Wishlist' : 'Save to Wishlist'}</span>
          </button>
        </div>

        <div className="pt-4 border-t border-outline flex flex-col gap-2.5">
          <span className="font-label text-sm font-semibold text-on-surface">
            This course includes
          </span>
          <ul className="flex flex-col gap-2 text-xs text-on-surface-muted">
            {course.includes.map((inc, idx) => (
              <li key={idx} className="flex items-center gap-2">
                {idx === 0 ? (
                  <Play className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                ) : idx === 1 ? (
                  <Bug className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                ) : idx === 2 ? (
                  <FileText className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                ) : (
                  <Award className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                )}
                <span>{inc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <PublicHeader />

      <main className="flex-1">
        {/* Course Hero Band */}
        <section className="bg-surface-card border-b border-outline">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-8 md:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 flex flex-col gap-4">
                <div className="flex items-center gap-2 text-xs text-on-surface-muted">
                  <button
                    type="button"
                    onClick={() => navigate('courses')}
                    className="hover:text-primary cursor-pointer"
                  >
                    Courses
                  </button>
                  <span>/</span>
                  <span className="text-on-surface font-medium">{course.category}</span>
                </div>

                <h1 className="font-headline font-bold text-3xl md:text-4xl text-on-surface text-balance">
                  {course.title}
                </h1>

                <p className="font-body text-base md:text-lg leading-relaxed text-on-surface-muted max-w-prose">
                  {course.shortDesc}
                </p>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs md:text-sm text-on-surface">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-warning fill-warning" aria-hidden="true" />
                    <span className="font-semibold tabular-nums">{course.rating.toFixed(1)}</span>
                    <span className="text-on-surface-muted tabular-nums">
                      ({course.reviewCount} reviews)
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-on-surface-muted">
                    <Users className="w-4 h-4" aria-hidden="true" />
                    <span className="tabular-nums">
                      {course.studentCount.toLocaleString()} students
                    </span>
                  </div>
                  <div className="text-on-surface-muted">
                    Instructor: <strong className="text-on-surface font-semibold">{course.instructor}</strong>
                  </div>
                  <div className="flex items-center gap-1.5 text-on-surface-muted">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    <span>Last updated {course.lastUpdated}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="max-w-[1280px] mx-auto px-4 md:px-8 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Mobile Enrollment Card placement matching Course_Detail__Mobile_ */}
            <div className="lg:hidden">{enrollmentCard}</div>

            {/* Left Column: Tabs + Accordion + Requirements */}
            <div className="lg:col-span-8 flex flex-col gap-10">
              <div>
                <div
                  role="tablist"
                  aria-label="Course details"
                  className="flex items-center gap-6 md:gap-8 border-b border-outline overflow-x-auto"
                >
                  {(
                    [
                      { id: 'overview', label: 'Overview' },
                      { id: 'curriculum', label: 'Curriculum' },
                      { id: 'instructor', label: 'Instructor' },
                      { id: 'reviews', label: 'Reviews' },
                    ] as const
                  ).map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`pb-3.5 border-b-2 font-label text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'border-primary text-primary'
                            : 'border-transparent text-on-surface-muted hover:text-on-surface'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {activeTab === 'overview' && (
                  <div className="pt-6 flex flex-col gap-4">
                    <h2 className="font-headline font-bold text-xl text-on-surface">
                      Course overview
                    </h2>
                    <p className="font-body text-sm md:text-base leading-relaxed text-on-surface-muted">
                      {course.overview}
                    </p>
                  </div>
                )}

                {activeTab === 'curriculum' && (
                  <div className="pt-6 flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-headline font-bold text-xl text-on-surface">
                        Course curriculum
                      </h2>
                      <span className="font-body text-xs text-on-surface-muted tabular-nums">
                        {course.lessons.length} modules · {course.totalDuration} total
                      </span>
                    </div>

                    <div className="bg-surface-card border border-outline rounded-xl divide-y divide-outline overflow-hidden">
                      {course.lessons.map((lesson) => {
                        const expanded = Boolean(expandedLessons[lesson.id]);
                        return (
                          <div key={lesson.id} className="p-4">
                            <button
                              type="button"
                              aria-expanded={expanded}
                              onClick={() => toggleLesson(lesson.id)}
                              className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                            >
                              <div className="flex items-center gap-2.5">
                                {expanded ? (
                                  <ChevronUp className="w-4 h-4 text-primary shrink-0" />
                                ) : (
                                  <ChevronDown className="w-4 h-4 text-on-surface-muted shrink-0" />
                                )}
                                <span className="font-title font-bold text-sm md:text-base text-on-surface">
                                  {lesson.number}. {lesson.title}
                                </span>
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                {lesson.isFreePreview && (
                                  <span className="px-2 py-0.5 rounded bg-accent-container text-on-accent-container font-label text-xs font-semibold">
                                    Free preview
                                  </span>
                                )}
                                {lesson.hasQuiz && (
                                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                                    <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Quiz</span>
                                  </span>
                                )}
                                <span className="text-xs text-on-surface-muted tabular-nums">
                                  {lesson.duration}
                                </span>
                              </div>
                            </button>

                            {expanded && (
                              <div className="pl-6 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs md:text-sm text-on-surface-muted">
                                <p>{lesson.description}</p>
                                {(lesson.isFreePreview || isEnrolled) && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      navigate('lesson-player', {
                                        courseId: course.id,
                                        lessonId: lesson.id,
                                      })
                                    }
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline shrink-0 cursor-pointer"
                                  >
                                    <Play className="w-3.5 h-3.5" />
                                    <span>Open lesson</span>
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {activeTab === 'instructor' && (
                  <div className="pt-6">
                    <div className="bg-surface-card border border-outline rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                      <ImageWithFallback
                        src={course.instructorImage}
                        alt={course.instructor}
                        className="w-20 h-20 rounded-full object-cover border border-outline shrink-0"
                      />
                      <div className="flex flex-col gap-1">
                        <h3 className="font-title font-bold text-lg text-on-surface">
                          {course.instructor}
                        </h3>
                        <span className="text-xs font-semibold text-primary">
                          {course.instructorRole}
                        </span>
                        <p className="font-body text-sm text-on-surface-muted mt-1">
                          {course.instructorBio}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="pt-6 flex flex-col gap-4">
                    {course.reviews.length > 0 ? (
                      course.reviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="bg-surface-card border border-outline rounded-xl p-5 flex flex-col gap-2"
                        >
                          <div className="flex items-center justify-between text-xs text-on-surface-muted">
                            <span className="font-semibold text-on-surface">
                              {rev.author} · {rev.city}
                            </span>
                            <span>{rev.date}</span>
                          </div>
                          <p className="font-body text-sm text-on-surface">{rev.comment}</p>
                        </div>
                      ))
                    ) : (
                      <div className="bg-surface-card border border-outline rounded-xl p-6 text-sm text-on-surface-muted">
                        Rated {course.rating.toFixed(1)} out of 5 across {course.reviewCount} verified
                        student reviews.
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Requirements & Who is this for */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-surface-card border border-outline rounded-xl p-6 shadow-sm flex flex-col gap-4">
                  <h2 className="font-title font-bold text-lg text-on-surface">Requirements</h2>
                  <ul className="flex flex-col gap-2.5 text-sm text-on-surface-muted">
                    {course.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-primary mt-1 shrink-0" aria-hidden="true" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-surface-card border border-outline rounded-xl p-6 shadow-sm flex flex-col gap-4">
                  <h2 className="font-title font-bold text-lg text-on-surface">Who is this for</h2>
                  <ul className="flex flex-col gap-2.5 text-sm text-on-surface-muted">
                    {course.targetAudience.map((aud, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <UserCheck
                          className="w-4 h-4 text-accent-text mt-1 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{aud}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Sticky Enrollment Card (Desktop) */}
            <aside className="hidden lg:block lg:col-span-4 sticky top-24">
              {enrollmentCard}
            </aside>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};
