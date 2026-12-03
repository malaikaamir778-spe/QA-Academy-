import React from 'react';
import { AcademyProvider, useAcademy } from './context/AcademyContext';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './pages/HomePage';
import { CourseListingPage } from './pages/CourseListingPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { LessonPlayerPage } from './pages/LessonPlayerPage';
import { PracticeLabPage } from './pages/PracticeLabPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';

const AppRouter: React.FC = () => {
  const { route } = useAcademy();

  return (
    <>
      {route === 'home' && <HomePage />}
      {route === 'courses' && <CourseListingPage />}
      {route === 'course-detail' && <CourseDetailPage />}
      {route === 'lesson-player' && <LessonPlayerPage />}
      {route === 'practice-lab' && <PracticeLabPage />}
      {route === 'dashboard' && <StudentDashboardPage />}
      <AuthModal />
    </>
  );
};

export default function App() {
  return (
    <AcademyProvider>
      <AppRouter />
    </AcademyProvider>
  );
}
