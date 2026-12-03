import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';

export const PublicFooter: React.FC = () => {
  const { navigate } = useAcademy();

  return (
    <footer className="bg-surface-card border-t border-outline">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-outline">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-title font-bold text-base text-on-surface">QA Academy</span>
            </div>
            <p className="font-body text-xs leading-relaxed text-on-surface-muted">
              Practical Manual Software Testing education for beginners across Pakistan.
            </p>
          </div>

          <div className="flex flex-col gap-2 items-start">
            <span className="font-label text-sm font-semibold text-on-surface">Courses</span>
            <button
              type="button"
              onClick={() => navigate('course-detail', { courseId: 'manual-qa-for-beginners' })}
              className="font-body text-xs text-on-surface-muted hover:text-primary cursor-pointer"
            >
              Manual QA for Beginners
            </button>
            <button
              type="button"
              onClick={() => navigate('course-detail', { courseId: 'writing-effective-bug-reports' })}
              className="font-body text-xs text-on-surface-muted hover:text-primary cursor-pointer"
            >
              Writing Effective Bug Reports
            </button>
            <button
              type="button"
              onClick={() => navigate('course-detail', { courseId: 'api-postman-basics' })}
              className="font-body text-xs text-on-surface-muted hover:text-primary cursor-pointer"
            >
              API &amp; Postman Basics
            </button>
          </div>

          <div className="flex flex-col gap-2 items-start">
            <span className="font-label text-sm font-semibold text-on-surface">Platform</span>
            <button
              type="button"
              onClick={() => navigate('practice-lab', { labId: 'lab-signup' })}
              className="font-body text-xs text-on-surface-muted hover:text-primary cursor-pointer"
            >
              Bug Report Practice Lab
            </button>
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="font-body text-xs text-on-surface-muted hover:text-primary cursor-pointer"
            >
              Student Dashboard
            </button>
            <button
              type="button"
              onClick={() =>
                navigate('lesson-player', {
                  courseId: 'manual-qa-for-beginners',
                  lessonId: 'mqa-1',
                })
              }
              className="font-body text-xs text-on-surface-muted hover:text-primary cursor-pointer"
            >
              Free Preview Lesson
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label text-sm font-semibold text-on-surface">Support</span>
            <span className="font-body text-xs text-on-surface-muted">hello@qaacademy.pk</span>
            <span className="font-body text-xs text-on-surface-muted">Lahore · Karachi · Islamabad</span>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-on-surface-muted">
          <span>© 2026 QA Academy. All rights reserved.</span>
          <span>English UI · Pakistan</span>
        </div>
      </div>
    </footer>
  );
};
