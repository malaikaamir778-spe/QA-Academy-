import React, { createContext, useContext, useEffect, useState } from 'react';
import { COURSES, IMAGES } from '../data/courses';
import { PRACTICE_LABS, evaluateBugReport } from '../data/practiceLabs';
import {
  CertificateRecord,
  DashboardSection,
  NoteItem,
  QaItem,
  QuizResult,
  RouteView,
  StudentProfile,
  SubmittedBugReport,
} from '../types';

interface AcademyState {
  enrolledCourseIds: string[];
  wishlistCourseIds: string[];
  completedLessons: Record<string, string[]>; // courseId -> lessonIds
  notes: NoteItem[];
  qaThreads: QaItem[];
  quizResults: QuizResult[];
  certificates: CertificateRecord[];
  submittedBugs: SubmittedBugReport[];
  foundBugsByLab: Record<string, string[]>;
  profile: StudentProfile;
  isLoggedIn: boolean;
}

const STORAGE_KEY = 'qa_academy_state_v1';

const DEFAULT_STATE: AcademyState = {
  enrolledCourseIds: [
    'manual-qa-for-beginners',
    'writing-effective-bug-reports',
    'chrome-devtools-for-qa',
  ],
  wishlistCourseIds: ['api-postman-basics', 'mobile-app-qa'],
  completedLessons: {
    'manual-qa-for-beginners': ['mqa-1', 'mqa-2', 'mqa-3'],
    'writing-effective-bug-reports': ['bug-1', 'bug-2', 'bug-3', 'bug-4'],
    'chrome-devtools-for-qa': ['cdt-1'],
  },
  notes: [
    {
      id: 'note-seed-1',
      lessonId: 'mqa-4',
      timestamp: '08:14',
      text: 'For an age field accepting 18–60, test boundaries: 17, 18, 19 and 59, 60, 61.',
      createdAt: '28 Nov 2026',
    },
  ],
  qaThreads: [
    {
      id: 'qa-seed-1',
      lessonId: 'mqa-4',
      author: 'Bilal Ahmed',
      question: 'Should we always test negative numbers in BVA?',
      answer: 'Yes, if the lower boundary is 0 or 1, -1 is a critical invalid partition.',
      answeredBy: 'Zainab Tariq',
      createdAt: '27 Nov 2026',
    },
  ],
  quizResults: [
    {
      id: 'qr-1',
      quizName: 'SDLC & STLC Checkpoint',
      courseId: 'manual-qa-for-beginners',
      courseTitle: 'Manual QA for Beginners',
      date: '28 Nov 2026',
      score: 9,
      total: 10,
      passed: true,
    },
    {
      id: 'qr-2',
      quizName: 'Severity vs Priority Lab Quiz',
      courseId: 'writing-effective-bug-reports',
      courseTitle: 'Writing Effective Bug Reports',
      date: '21 Nov 2026',
      score: 10,
      total: 10,
      passed: true,
    },
    {
      id: 'qr-3',
      quizName: 'Network Tab Basics',
      courseId: 'chrome-devtools-for-qa',
      courseTitle: 'Chrome DevTools for QA',
      date: '14 Nov 2026',
      score: 8,
      total: 10,
      passed: true,
    },
  ],
  certificates: [
    {
      id: 'cert-1',
      credentialId: 'QAA-2026-8412',
      courseId: 'writing-effective-bug-reports',
      courseTitle: 'Writing Effective Bug Reports',
      studentName: 'Hamza Siddiqui',
      issuedDate: '22 Nov 2026',
      instructor: 'Zainab Tariq',
    },
  ],
  submittedBugs: [],
  foundBugsByLab: {
    'lab-signup': [],
    'lab-checkout': [],
  },
  profile: {
    name: 'Hamza Siddiqui',
    email: 'hamza.siddiqui@qaacademy.pk',
    city: 'Karachi',
    cohort: 'Cohort 14',
    track: 'Manual QA Track',
    avatar: IMAGES.hamza,
  },
  isLoggedIn: true,
};

function loadInitialState(): AcademyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

interface AcademyContextValue {
  route: RouteView;
  activeCourseId: string;
  activeLessonId: string;
  activeLabId: string;
  dashboardSection: DashboardSection;
  authModalMode: 'login' | 'signup' | null;
  state: AcademyState;
  navigate: (route: RouteView, opts?: { courseId?: string; lessonId?: string; labId?: string; dashboardSection?: DashboardSection; scrollToId?: string }) => void;
  setDashboardSection: (section: DashboardSection) => void;
  openAuthModal: (mode: 'login' | 'signup' | null) => void;
  loginAsDemo: (name?: string, city?: string, email?: string) => void;
  logout: () => void;
  enrollCourse: (courseId: string) => void;
  toggleWishlist: (courseId: string) => void;
  toggleLessonComplete: (courseId: string, lessonId: string) => void;
  getCourseProgress: (courseId: string) => { completed: number; total: number; percent: number };
  addNote: (lessonId: string, timestamp: string, text: string) => void;
  deleteNote: (noteId: string) => void;
  addQuestion: (lessonId: string, question: string) => void;
  recordQuizAttempt: (courseId: string, quizName: string, score: number, total: number) => void;
  submitLabBugReport: (
    labId: string,
    payload: { title: string; steps: string; expected: string; actual: string; severity: string; screenshotName?: string }
  ) => SubmittedBugReport;
  resetLabProgress: (labId: string) => void;
  updateProfile: (updates: Partial<StudentProfile>) => void;
}

const AcademyContext = createContext<AcademyContextValue | null>(null);

export const AcademyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteView>('home');
  const [activeCourseId, setActiveCourseId] = useState<string>('manual-qa-for-beginners');
  const [activeLessonId, setActiveLessonId] = useState<string>('mqa-4');
  const [activeLabId, setActiveLabId] = useState<string>('lab-signup');
  const [dashboardSection, setDashboardSection] = useState<DashboardSection>('overview');
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup' | null>(null);
  const [state, setState] = useState<AcademyState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const navigate: AcademyContextValue['navigate'] = (nextRoute, opts) => {
    if (opts?.courseId) {
      setActiveCourseId(opts.courseId);
      if (!opts.lessonId) {
        const course = COURSES.find((c) => c.id === opts.courseId);
        if (course && course.lessons.length > 0) {
          // Open first incomplete lesson or lesson 4 for default course
          const completed = state.completedLessons[opts.courseId] || [];
          const nextLesson = course.lessons.find((l) => !completed.includes(l.id)) || course.lessons[0];
          setActiveLessonId(nextLesson.id);
        }
      }
    }
    if (opts?.lessonId) setActiveLessonId(opts.lessonId);
    if (opts?.labId) setActiveLabId(opts.labId);
    if (opts?.dashboardSection) setDashboardSection(opts.dashboardSection);
    setRoute(nextRoute);

    if (opts?.scrollToId) {
      setTimeout(() => {
        const el = document.getElementById(opts.scrollToId!);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const enrollCourse = (courseId: string) => {
    setState((prev) => {
      if (prev.enrolledCourseIds.includes(courseId)) return prev;
      return {
        ...prev,
        enrolledCourseIds: [...prev.enrolledCourseIds, courseId],
      };
    });
  };

  const toggleWishlist = (courseId: string) => {
    setState((prev) => {
      const exists = prev.wishlistCourseIds.includes(courseId);
      return {
        ...prev,
        wishlistCourseIds: exists
          ? prev.wishlistCourseIds.filter((id) => id !== courseId)
          : [...prev.wishlistCourseIds, courseId],
      };
    });
  };

  const toggleLessonComplete = (courseId: string, lessonId: string) => {
    setState((prev) => {
      const current = prev.completedLessons[courseId] || [];
      const isDone = current.includes(lessonId);
      const updated = isDone ? current.filter((id) => id !== lessonId) : [...current, lessonId];
      const nextCompletedLessons = { ...prev.completedLessons, [courseId]: updated };

      const course = COURSES.find((c) => c.id === courseId);
      let nextCerts = prev.certificates;
      if (course && updated.length === course.lessons.length) {
        const hasCert = prev.certificates.some((cert) => cert.courseId === courseId);
        if (!hasCert) {
          nextCerts = [
            {
              id: `cert-${Date.now()}`,
              credentialId: `QAA-2026-${Math.floor(1000 + Math.random() * 9000)}`,
              courseId,
              courseTitle: course.title,
              studentName: prev.profile.name,
              issuedDate: '02 Dec 2026',
              instructor: course.instructor,
            },
            ...prev.certificates,
          ];
        }
      }

      return {
        ...prev,
        completedLessons: nextCompletedLessons,
        certificates: nextCerts,
      };
    });
  };

  const getCourseProgress = (courseId: string) => {
    const course = COURSES.find((c) => c.id === courseId);
    const total = course ? course.lessons.length : 8;
    const completed = (state.completedLessons[courseId] || []).length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percent };
  };

  const addNote = (lessonId: string, timestamp: string, text: string) => {
    if (!text.trim()) return;
    setState((prev) => ({
      ...prev,
      notes: [
        {
          id: `note-${Date.now()}`,
          lessonId,
          timestamp,
          text: text.trim(),
          createdAt: 'Just now',
        },
        ...prev.notes,
      ],
    }));
  };

  const deleteNote = (noteId: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== noteId),
    }));
  };

  const addQuestion = (lessonId: string, question: string) => {
    if (!question.trim()) return;
    setState((prev) => ({
      ...prev,
      qaThreads: [
        {
          id: `qa-${Date.now()}`,
          lessonId,
          author: prev.profile.name,
          question: question.trim(),
          answer: 'Great question! Zainab or a cohort mentor typically responds within 4 hours. Make sure to include your test case preconditions when testing this flow.',
          answeredBy: 'QA Academy Mentor Bot',
          createdAt: 'Just now',
        },
        ...prev.qaThreads,
      ],
    }));
  };

  const recordQuizAttempt = (courseId: string, quizName: string, score: number, total: number) => {
    const course = COURSES.find((c) => c.id === courseId);
    const passed = total > 0 ? score / total >= 0.6 : true;
    setState((prev) => ({
      ...prev,
      quizResults: [
        {
          id: `qr-${Date.now()}`,
          quizName,
          courseId,
          courseTitle: course?.title || 'QA Academy Course',
          date: '02 Dec 2026',
          score,
          total,
          passed,
        },
        ...prev.quizResults,
      ],
    }));
  };

  const submitLabBugReport: AcademyContextValue['submitLabBugReport'] = (labId, payload) => {
    const lab = PRACTICE_LABS.find((l) => l.id === labId) || PRACTICE_LABS[0];
    const alreadyFound = state.foundBugsByLab[lab.id] || [];
    const evaluation = evaluateBugReport(lab, payload, alreadyFound);

    const report: SubmittedBugReport = {
      id: `BUG-${Math.floor(200 + Math.random() * 799)}`,
      labId: lab.id,
      title: payload.title,
      steps: payload.steps,
      expected: payload.expected,
      actual: payload.actual,
      severity: payload.severity,
      screenshotName: payload.screenshotName,
      matchedBugId: evaluation.matchedBug?.id || null,
      matchedBugTitle: evaluation.matchedBug?.title,
      feedback: evaluation.feedback,
      qualityScore: evaluation.qualityScore,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setState((prev) => {
      const currentFound = prev.foundBugsByLab[lab.id] || [];
      const nextFound =
        evaluation.matchedBug && !currentFound.includes(evaluation.matchedBug.id)
          ? [...currentFound, evaluation.matchedBug.id]
          : currentFound;

      return {
        ...prev,
        submittedBugs: [report, ...prev.submittedBugs],
        foundBugsByLab: {
          ...prev.foundBugsByLab,
          [lab.id]: nextFound,
        },
      };
    });

    return report;
  };

  const resetLabProgress = (labId: string) => {
    setState((prev) => ({
      ...prev,
      submittedBugs: prev.submittedBugs.filter((b) => b.labId !== labId),
      foundBugsByLab: {
        ...prev.foundBugsByLab,
        [labId]: [],
      },
    }));
  };

  const loginAsDemo = (name?: string, city?: string, email?: string) => {
    setState((prev) => ({
      ...prev,
      isLoggedIn: true,
      profile: {
        ...prev.profile,
        name: name?.trim() || prev.profile.name,
        city: city?.trim() || prev.profile.city,
        email: email?.trim() || prev.profile.email,
      },
    }));
    setAuthModalMode(null);
    navigate('dashboard');
  };

  const logout = () => {
    setState((prev) => ({ ...prev, isLoggedIn: false }));
    navigate('home');
  };

  const updateProfile = (updates: Partial<StudentProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...updates },
    }));
  };

  return (
    <AcademyContext.Provider
      value={{
        route,
        activeCourseId,
        activeLessonId,
        activeLabId,
        dashboardSection,
        authModalMode,
        state,
        navigate,
        setDashboardSection,
        openAuthModal: setAuthModalMode,
        loginAsDemo,
        logout,
        enrollCourse,
        toggleWishlist,
        toggleLessonComplete,
        getCourseProgress,
        addNote,
        deleteNote,
        addQuestion,
        recordQuizAttempt,
        submitLabBugReport,
        resetLabProgress,
        updateProfile,
      }}
    >
      {children}
    </AcademyContext.Provider>
  );
};

export function useAcademy() {
  const ctx = useContext(AcademyContext);
  if (!ctx) throw new Error('useAcademy must be used within AcademyProvider');
  return ctx;
}
