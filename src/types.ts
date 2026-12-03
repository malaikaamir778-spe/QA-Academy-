export type RouteView =
  | 'home'
  | 'courses'
  | 'course-detail'
  | 'lesson-player'
  | 'practice-lab'
  | 'dashboard';

export type DashboardSection =
  | 'overview'
  | 'my-courses'
  | 'quizzes'
  | 'certificates'
  | 'profile'
  | 'wishlist';

export type CourseCategory =
  | 'Manual Testing'
  | 'Bug Reporting & Jira'
  | 'API & Postman'
  | 'Mobile App QA'
  | 'Test Management';

export type CourseLevel = 'Beginner' | 'Intermediate' | 'All Levels';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonResource {
  id: string;
  filename: string;
  size: string;
  content: string;
}

export interface LessonSlide {
  heading: string;
  bullets: string[];
  exampleLabel?: string;
  exampleCode?: string;
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  module: string;
  duration: string;
  durationSeconds: number;
  description: string;
  isFreePreview?: boolean;
  hasQuiz?: boolean;
  quizTitle?: string;
  quizQuestions?: QuizQuestion[];
  isPracticeLab?: boolean;
  labId?: string;
  transcript: Array<{ time: string; seconds: number; text: string }>;
  slide: LessonSlide;
  resources: LessonResource[];
}

export interface CourseReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  overview: string;
  category: CourseCategory;
  level: CourseLevel;
  pricePKR: number;
  rating: number;
  reviewCount: number;
  studentCount: number;
  instructor: string;
  instructorRole: string;
  instructorBio: string;
  instructorImage: string;
  lastUpdated: string;
  lessonCount: number;
  totalDuration: string;
  image: string;
  popularityRank: number;
  isNew?: boolean;
  requirements: string[];
  targetAudience: string[];
  includes: string[];
  lessons: Lesson[];
  reviews: CourseReview[];
}

export interface NoteItem {
  id: string;
  lessonId: string;
  timestamp: string;
  text: string;
  createdAt: string;
}

export interface QaItem {
  id: string;
  lessonId: string;
  author: string;
  question: string;
  answer?: string;
  answeredBy?: string;
  createdAt: string;
}

export interface QuizResult {
  id: string;
  quizName: string;
  courseId: string;
  courseTitle: string;
  date: string;
  score: number;
  total: number;
  passed: boolean;
}

export interface CertificateRecord {
  id: string;
  credentialId: string;
  courseId: string;
  courseTitle: string;
  studentName: string;
  issuedDate: string;
  instructor: string;
}

export interface BugTarget {
  id: string;
  code: string;
  title: string;
  expectedSeverity: 'Critical' | 'High' | 'Medium' | 'Low';
  category: string;
  keywords: string[];
  hint: string;
  canonicalSteps: string;
  canonicalExpected: string;
  canonicalActual: string;
}

export interface PracticeLab {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  stagingDomain: string;
  stagingUrl: string;
  appTitle: string;
  appSubtitle: string;
  bugs: BugTarget[];
}

export interface SubmittedBugReport {
  id: string;
  labId: string;
  title: string;
  steps: string;
  expected: string;
  actual: string;
  severity: string;
  screenshotName?: string;
  matchedBugId: string | null;
  matchedBugTitle?: string;
  feedback: string;
  qualityScore: number;
  submittedAt: string;
}

export interface StudentProfile {
  name: string;
  email: string;
  city: string;
  cohort: string;
  track: string;
  avatar: string;
}
