import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Captions,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileEdit,
  FlaskConical,
  FolderOpen,
  HelpCircle,
  Lock,
  Maximize2,
  MessageSquare,
  Minimize2,
  Pause,
  Play,
  Trash2,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { COURSES } from '../data/courses';

function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const LessonPlayerPage: React.FC = () => {
  const {
    activeCourseId,
    activeLessonId,
    state,
    navigate,
    toggleLessonComplete,
    getCourseProgress,
    addNote,
    deleteNote,
    addQuestion,
    recordQuizAttempt,
  } = useAcademy();

  const course = COURSES.find((c) => c.id === activeCourseId) || COURSES[0];
  const lessonIndex = Math.max(
    0,
    course.lessons.findIndex((l) => l.id === activeLessonId)
  );
  const lesson = course.lessons[lessonIndex] || course.lessons[0];

  const completedList = state.completedLessons[course.id] || [];
  const isLessonComplete = completedList.includes(lesson.id);
  const progress = getCourseProgress(course.id);

  // Player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSeconds, setCurrentSeconds] = useState(
    lesson.id === 'mqa-4' ? 842 : 0 // 14:02 default on Lesson 4 matching Stitch design
  );
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 1.25 | 1.5>(1);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [theaterMode, setTheaterMode] = useState(false);

  // Tabs state
  const [activeTab, setActiveTab] = useState<'notes' | 'resources' | 'qa'>('notes');
  const [noteInput, setNoteInput] = useState('');
  const [questionInput, setQuestionInput] = useState('');

  // Inline Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentSeconds(lesson.id === 'mqa-4' ? 842 : 0);
    setQuizAnswers({});
    setQuizSubmitted(false);
  }, [lesson.id]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentSeconds((prev) => {
        const next = prev + playbackSpeed;
        if (next >= lesson.durationSeconds) {
          setIsPlaying(false);
          return lesson.durationSeconds;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying, playbackSpeed, lesson.durationSeconds]);

  const progressPercent = Math.min(
    100,
    Math.round((currentSeconds / Math.max(1, lesson.durationSeconds)) * 100)
  );

  const activeCaption = useMemo(() => {
    const sorted = [...lesson.transcript].sort((a, b) => a.seconds - b.seconds);
    let match = sorted[0];
    for (const entry of sorted) {
      if (currentSeconds >= entry.seconds) match = entry;
    }
    return match?.text || lesson.description;
  }, [lesson, currentSeconds]);

  const lessonNotes = state.notes.filter((n) => n.lessonId === lesson.id);
  const lessonQa = state.qaThreads.filter((q) => q.lessonId === lesson.id);

  // Determine unlocked lessons: all completed lessons + the first incomplete lesson + lessons 1..4 for preview
  const highestCompletedIdx = course.lessons.reduce((maxIdx, l, idx) => {
    return completedList.includes(l.id) ? Math.max(maxIdx, idx) : maxIdx;
  }, -1);

  const isLessonUnlocked = (idx: number) => {
    if (idx <= highestCompletedIdx + 1) return true;
    if (course.id === 'manual-qa-for-beginners' && idx <= 3) return true;
    return Boolean(course.lessons[idx]?.isFreePreview);
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    addNote(lesson.id, formatTime(currentSeconds), noteInput);
    setNoteInput('');
  };

  const handleAskQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionInput.trim()) return;
    addQuestion(lesson.id, questionInput);
    setQuestionInput('');
  };

  const handleDownloadResource = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSubmitQuiz = () => {
    if (!lesson.quizQuestions || lesson.quizQuestions.length === 0) return;
    let correct = 0;
    for (const q of lesson.quizQuestions) {
      if (quizAnswers[q.id] === q.correctIndex) correct += 1;
    }
    setQuizSubmitted(true);
    recordQuizAttempt(
      course.id,
      lesson.quizTitle || lesson.title,
      correct,
      lesson.quizQuestions.length
    );
    if (!isLessonComplete && correct / lesson.quizQuestions.length >= 0.5) {
      toggleLessonComplete(course.id, lesson.id);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top Player Bar */}
      <header className="bg-surface-card border-b border-outline sticky top-0 z-30">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="inline-flex items-center gap-1.5 text-xs md:text-sm font-medium text-on-surface-muted hover:text-primary px-2 py-1.5 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Dashboard</span>
            </button>
            <span className="text-outline hidden sm:inline">|</span>
            <button
              type="button"
              onClick={() => navigate('course-detail', { courseId: course.id })}
              className="font-title font-bold text-sm md:text-base text-on-surface hover:text-primary truncate cursor-pointer hidden sm:block"
            >
              {course.title}
            </button>
          </div>

          <div className="flex items-center gap-3 md:gap-5 shrink-0">
            <div className="hidden md:flex items-center gap-3">
              <span className="font-label text-xs font-medium text-on-surface-muted tabular-nums whitespace-nowrap">
                Course progress: {progress.percent}%
              </span>
              <div className="w-40 lg:w-48 h-2.5 rounded-full bg-surface-subtle overflow-hidden">
                <div
                  className="h-full bg-accent rounded-full transition-all duration-300"
                  style={{ width: `${progress.percent}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('practice-lab', { labId: lesson.labId || 'lab-signup' })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-primary-soft text-on-primary-soft font-label text-xs md:text-sm font-semibold hover:bg-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FlaskConical className="w-4 h-4" aria-hidden="true" />
              <span>Open Practice Lab</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Player + Right Curriculum Sidebar */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Main Video & Tabs Area */}
        <main
          className={`${
            theaterMode ? 'lg:col-span-12' : 'lg:col-span-8'
          } p-4 md:p-8 flex flex-col justify-between gap-8`}
        >
          <div className="flex flex-col gap-6">
            {/* Interactive Cinema Video / Lesson Stage */}
            <div className="w-full aspect-video bg-surface-dark rounded-xl border border-outline overflow-hidden flex flex-col justify-between p-4 md:p-6 relative text-on-surface-dark">
              <div className="flex items-center justify-between gap-2 z-10">
                <span className="px-2.5 py-1 rounded bg-primary text-on-primary font-label text-xs font-semibold">
                  Lesson {lesson.number} of {course.lessons.length}
                </span>
                <span className="font-mono text-xs text-on-surface-dark/80 tabular-nums">
                  1080p HD · EN
                </span>
              </div>

              {/* Center Interactive Lesson Slide + Play Button */}
              <div className="flex-1 flex flex-col items-center justify-center gap-4 py-3 px-2 md:px-10 text-center z-10">
                <div className="max-w-xl w-full bg-white/5 border border-white/10 rounded-lg p-4 md:p-5 text-left hidden sm:flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title font-bold text-sm md:text-base text-white">
                      {lesson.slide.heading}
                    </span>
                    <span className="font-mono text-[11px] text-accent">
                      {isPlaying ? 'Playing' : 'Paused'}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-1 text-xs text-white/80">
                    {lesson.slide.bullets.slice(0, 3).map((b, i) => (
                      <li key={i}>• {b}</li>
                    ))}
                  </ul>
                  {lesson.slide.exampleCode && (
                    <div className="mt-1 px-3 py-1.5 rounded bg-black/30 border border-white/10 font-mono text-[11px] text-accent-container">
                      {lesson.slide.exampleCode}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  aria-label={isPlaying ? 'Pause lesson video' : 'Play lesson video'}
                  onClick={() => setIsPlaying((p) => !p)}
                  className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary text-on-primary hover:bg-primary-hover flex items-center justify-center shadow-lg transition-transform duration-150 active:scale-95 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-7 h-7 fill-current" aria-hidden="true" />
                  ) : (
                    <Play className="w-7 h-7 fill-current ml-0.5" aria-hidden="true" />
                  )}
                </button>

                {showSubtitles && (
                  <p className="max-w-2xl px-3 py-1 rounded bg-black/60 text-xs text-white/95 line-clamp-2">
                    {activeCaption}
                  </p>
                )}
              </div>

              {/* Scrubber & Controls */}
              <div className="flex flex-col gap-2 z-10">
                <input
                  type="range"
                  aria-label="Lesson playback timeline"
                  min={0}
                  max={lesson.durationSeconds}
                  value={currentSeconds}
                  onChange={(e) => setCurrentSeconds(Number(e.target.value))}
                  className="w-full accent-accent h-1.5 cursor-pointer"
                />
                <div className="flex items-center justify-between text-xs text-on-surface-dark/90">
                  <div className="flex items-center gap-4 tabular-nums">
                    <span>
                      {formatTime(currentSeconds)} / {lesson.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setPlaybackSpeed((s) => (s === 1 ? 1.25 : s === 1.25 ? 1.5 : 1))
                      }
                      className="px-1.5 py-0.5 rounded bg-white/10 hover:bg-white/20 font-mono text-[11px] cursor-pointer"
                    >
                      {playbackSpeed.toFixed(playbackSpeed === 1 ? 1 : 2)}x
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      aria-label={showSubtitles ? 'Hide subtitles' : 'Show subtitles'}
                      onClick={() => setShowSubtitles((v) => !v)}
                      className={`p-1 rounded hover:bg-white/10 cursor-pointer ${
                        showSubtitles ? 'text-accent' : 'text-white/60'
                      }`}
                    >
                      <Captions className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={theaterMode ? 'Exit theater mode' : 'Enter theater mode'}
                      onClick={() => setTheaterMode((v) => !v)}
                      className="p-1 rounded hover:bg-white/10 text-white/80 cursor-pointer hidden lg:inline-flex"
                    >
                      {theaterMode ? (
                        <Minimize2 className="w-4 h-4" />
                      ) : (
                        <Maximize2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Lesson Title & Mark Complete */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-outline">
              <div className="flex flex-col gap-1">
                <h1 className="font-headline font-bold text-xl md:text-2xl text-on-surface">
                  {lesson.number}. {lesson.title}
                </h1>
                <span className="font-body text-xs md:text-sm text-on-surface-muted">
                  {lesson.module} · {lesson.duration}
                </span>
              </div>

              <button
                type="button"
                onClick={() => toggleLessonComplete(course.id, lesson.id)}
                className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded font-label text-sm font-semibold transition-colors duration-150 shrink-0 cursor-pointer ${
                  isLessonComplete
                    ? 'bg-success text-on-success'
                    : 'bg-primary text-on-primary hover:bg-primary-hover'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>{isLessonComplete ? 'Completed' : 'Mark as complete'}</span>
              </button>
            </div>

            {/* Practice Lab Callout if Practice Lab Lesson */}
            {lesson.isPracticeLab && (
              <div className="bg-primary-soft border border-outline rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-title font-bold text-base text-on-primary-soft">
                    Interactive Bug Hunt Ready
                  </span>
                  <p className="text-xs md:text-sm text-on-surface-muted">
                    Launch the staging ShopPK signup screen to inspect defects and file Jira-ready bug
                    reports.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('practice-lab', { labId: lesson.labId || 'lab-signup' })}
                  className="px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Launch Practice Lab
                </button>
              </div>
            )}

            {/* Inline Checkpoint Quiz if lesson hasQuiz */}
            {lesson.hasQuiz && lesson.quizQuestions && (
              <div className="bg-surface-card border border-outline rounded-xl p-6 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-outline">
                  <div className="flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-primary" aria-hidden="true" />
                    <h2 className="font-title font-bold text-base md:text-lg text-on-surface">
                      {lesson.quizTitle || 'Lesson Checkpoint Quiz'}
                    </h2>
                  </div>
                  <span className="text-xs text-on-surface-muted tabular-nums">
                    {lesson.quizQuestions.length} questions
                  </span>
                </div>

                <div className="flex flex-col gap-5">
                  {lesson.quizQuestions.map((q, qIdx) => (
                    <div key={q.id} className="flex flex-col gap-2.5">
                      <p className="font-body text-sm font-medium text-on-surface">
                        {qIdx + 1}. {q.question}
                      </p>
                      <div className="grid grid-cols-1 gap-2">
                        {q.options.map((opt, oIdx) => {
                          const selected = quizAnswers[q.id] === oIdx;
                          const isRight = q.correctIndex === oIdx;
                          let optionStyle =
                            'border-outline bg-surface text-on-surface hover:bg-surface-subtle';
                          if (quizSubmitted) {
                            if (isRight) {
                              optionStyle =
                                'border-success bg-accent-container/40 text-on-accent-container font-medium';
                            } else if (selected && !isRight) {
                              optionStyle = 'border-error bg-error-container/50 text-on-error-container';
                            }
                          } else if (selected) {
                            optionStyle = 'border-primary bg-primary-soft text-on-primary-soft font-medium';
                          }

                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={quizSubmitted}
                              onClick={() =>
                                setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                              }
                              className={`text-left px-4 py-2.5 rounded border text-xs md:text-sm transition-colors cursor-pointer ${optionStyle}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {quizSubmitted && (
                        <p className="text-xs text-on-surface-muted bg-surface p-2.5 rounded border border-outline">
                          {q.explanation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline">
                  {quizSubmitted ? (
                    <span className="font-label text-sm font-semibold text-accent-text">
                      Score recorded in your Student Dashboard:{' '}
                      {
                        lesson.quizQuestions.filter(
                          (q) => quizAnswers[q.id] === q.correctIndex
                        ).length
                      }{' '}
                      / {lesson.quizQuestions.length}
                    </span>
                  ) : (
                    <span className="text-xs text-on-surface-muted">
                      Select an answer for each question to submit.
                    </span>
                  )}
                  <button
                    type="button"
                    disabled={
                      quizSubmitted ||
                      Object.keys(quizAnswers).length < lesson.quizQuestions.length
                    }
                    onClick={handleSubmitQuiz}
                    className="px-5 py-2 rounded bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed font-label text-sm font-semibold cursor-pointer"
                  >
                    {quizSubmitted ? 'Submitted' : 'Submit Quiz'}
                  </button>
                </div>
              </div>
            )}

            {/* Tabs: Notes, Resources, Q&A */}
            <div>
              <div
                role="tablist"
                aria-label="Lesson tools"
                className="flex items-center gap-6 md:gap-8 border-b border-outline"
              >
                <button
                  role="tab"
                  aria-selected={activeTab === 'notes'}
                  onClick={() => setActiveTab('notes')}
                  className={`inline-flex items-center gap-2 pb-3.5 border-b-2 font-label text-sm font-semibold cursor-pointer ${
                    activeTab === 'notes'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  <FileEdit className="w-4 h-4" aria-hidden="true" />
                  <span>Notes ({lessonNotes.length})</span>
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === 'resources'}
                  onClick={() => setActiveTab('resources')}
                  className={`inline-flex items-center gap-2 pb-3.5 border-b-2 font-label text-sm font-semibold cursor-pointer ${
                    activeTab === 'resources'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  <FolderOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Resources ({lesson.resources.length})</span>
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === 'qa'}
                  onClick={() => setActiveTab('qa')}
                  className={`inline-flex items-center gap-2 pb-3.5 border-b-2 font-label text-sm font-semibold cursor-pointer ${
                    activeTab === 'qa'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Q&amp;A ({lessonQa.length})</span>
                </button>
              </div>

              {activeTab === 'notes' && (
                <div className="pt-5 flex flex-col gap-4">
                  {lessonNotes.map((n) => (
                    <div
                      key={n.id}
                      className="bg-surface-card border border-outline rounded-lg p-4 flex items-start justify-between gap-4"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-xs font-medium text-primary tabular-nums">
                          {n.timestamp}
                        </span>
                        <p className="font-body text-sm text-on-surface">{n.text}</p>
                      </div>
                      <button
                        type="button"
                        aria-label="Delete note"
                        onClick={() => deleteNote(n.id)}
                        className="text-on-surface-muted hover:text-error p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <form onSubmit={handleSaveNote} className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={noteInput}
                      onChange={(e) => setNoteInput(e.target.value)}
                      placeholder={`Add a timestamped note at ${formatTime(currentSeconds)}...`}
                      className="flex-1 rounded border border-outline bg-surface-card px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded bg-surface-card border border-outline text-on-surface hover:bg-surface-subtle font-label text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      Save note
                    </button>
                  </form>
                </div>
              )}

              {activeTab === 'resources' && (
                <div className="pt-5 flex flex-col gap-3">
                  {lesson.resources.length === 0 ? (
                    <p className="text-sm text-on-surface-muted">
                      No downloadable files for this lesson — open the Practice Lab to begin testing.
                    </p>
                  ) : (
                    lesson.resources.map((res) => (
                      <div
                        key={res.id}
                        className="bg-surface-card border border-outline rounded-lg p-4 flex items-center justify-between gap-4"
                      >
                        <div className="flex flex-col">
                          <span className="font-body text-sm font-medium text-on-surface">
                            {res.filename}
                          </span>
                          <span className="text-xs text-on-surface-muted tabular-nums">
                            {res.size}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDownloadResource(res.filename, res.content)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-outline bg-surface hover:bg-surface-subtle font-label text-xs font-semibold text-primary cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download</span>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'qa' && (
                <div className="pt-5 flex flex-col gap-4">
                  {lessonQa.map((q) => (
                    <div
                      key={q.id}
                      className="bg-surface-card border border-outline rounded-lg p-4 flex flex-col gap-1.5"
                    >
                      <p className="font-title font-bold text-sm text-on-surface">{q.question}</p>
                      {q.answer && (
                        <p className="font-body text-xs md:text-sm text-on-surface-muted">
                          Answered by {q.answeredBy} · {q.answer}
                        </p>
                      )}
                    </div>
                  ))}
                  <form onSubmit={handleAskQuestion} className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={questionInput}
                      onChange={(e) => setQuestionInput(e.target.value)}
                      placeholder="Ask Zainab or your cohort a question about this lesson..."
                      className="flex-1 rounded border border-outline bg-surface-card px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      Post question
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Previous / Next Navigation */}
          <div className="pt-6 border-t border-outline flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={lessonIndex <= 0}
              onClick={() =>
                navigate('lesson-player', {
                  courseId: course.id,
                  lessonId: course.lessons[lessonIndex - 1]?.id,
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-outline bg-surface-card text-on-surface hover:bg-surface-subtle disabled:opacity-50 disabled:cursor-not-allowed font-label text-sm font-semibold cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous lesson</span>
            </button>

            <button
              type="button"
              disabled={lessonIndex >= course.lessons.length - 1}
              onClick={() =>
                navigate('lesson-player', {
                  courseId: course.id,
                  lessonId: course.lessons[lessonIndex + 1]?.id,
                })
              }
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed font-label text-sm font-semibold cursor-pointer"
            >
              <span>Next lesson</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </main>

        {/* Right Sidebar: Curriculum List */}
        {!theaterMode && (
          <aside className="lg:col-span-4 bg-surface-card border-t lg:border-t-0 lg:border-l border-outline p-5 md:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-4 border-b border-outline">
              <h2 className="font-title font-bold text-lg text-on-surface">Course content</h2>
              <span className="font-body text-xs text-on-surface-muted tabular-nums">
                {progress.completed} / {progress.total} completed
              </span>
            </div>

            <ul className="flex flex-col gap-2.5">
              {course.lessons.map((item, idx) => {
                const done = completedList.includes(item.id);
                const isCurrent = item.id === lesson.id;
                const unlocked = isLessonUnlocked(idx);

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (unlocked) {
                          navigate('lesson-player', { courseId: course.id, lessonId: item.id });
                        }
                      }}
                      className={`w-full text-left p-3.5 rounded-lg border flex items-center justify-between gap-3 transition-colors ${
                        isCurrent
                          ? 'border-2 border-primary bg-primary-soft'
                          : unlocked
                          ? 'border-outline bg-surface hover:bg-surface-subtle cursor-pointer'
                          : 'border-outline bg-surface-subtle opacity-80 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {done ? (
                          <CheckCircle2
                            className="w-5 h-5 text-accent-text shrink-0"
                            aria-hidden="true"
                          />
                        ) : isCurrent ? (
                          <Play className="w-5 h-5 text-primary fill-primary shrink-0" aria-hidden="true" />
                        ) : unlocked ? (
                          <Play className="w-4 h-4 text-on-surface-muted shrink-0" aria-hidden="true" />
                        ) : (
                          <Lock className="w-4 h-4 text-on-surface-muted shrink-0" aria-hidden="true" />
                        )}
                        <span
                          className={`text-xs md:text-sm truncate ${
                            isCurrent
                              ? 'font-semibold text-on-primary-soft'
                              : unlocked
                              ? 'text-on-surface'
                              : 'text-on-surface-muted'
                          }`}
                        >
                          {item.number}. {item.title}
                        </span>
                      </div>
                      <span
                        className={`text-xs tabular-nums shrink-0 ${
                          isCurrent ? 'font-semibold text-primary' : 'text-on-surface-muted'
                        }`}
                      >
                        {item.duration}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>
        )}
      </div>
    </div>
  );
};
