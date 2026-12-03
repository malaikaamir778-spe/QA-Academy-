import React, { useState } from 'react';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';

export const PublicHeader: React.FC = () => {
  const { route, navigate, openAuthModal, state } = useAcademy();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (fn: () => void) => {
    setMobileMenuOpen(false);
    fn();
  };

  return (
    <header className="bg-surface-card border-b border-outline sticky top-0 z-30">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav(() => navigate('home'))}
          className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-primary rounded whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="w-8 h-8 md:w-9 md:h-9 rounded bg-primary text-on-primary flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-title font-bold text-base md:text-lg tracking-tight text-on-surface whitespace-nowrap">
            QA Academy
          </span>
        </button>

        {/* Zone 2: Concise single-line desktop nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          <button
            type="button"
            onClick={() => navigate('courses')}
            className={`font-label text-sm font-semibold py-2 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              route === 'courses' || route === 'course-detail'
                ? 'text-primary border-primary'
                : 'text-on-surface-muted border-transparent hover:text-primary'
            }`}
          >
            Courses
          </button>
          <button
            type="button"
            onClick={() => navigate('practice-lab')}
            className={`font-label text-sm font-semibold py-2 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              route === 'practice-lab'
                ? 'text-primary border-primary'
                : 'text-on-surface-muted border-transparent hover:text-primary'
            }`}
          >
            Practice Lab
          </button>
          <button
            type="button"
            onClick={() => navigate('home', { scrollToId: 'instructor' })}
            className="font-label text-sm font-semibold py-2 border-b-2 border-transparent text-on-surface-muted hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Instructor
          </button>
          <button
            type="button"
            onClick={() => navigate('home', { scrollToId: 'about' })}
            className="font-label text-sm font-semibold py-2 border-b-2 border-transparent text-on-surface-muted hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            About
          </button>
        </nav>

        {/* Zone 3: Single primary action (plus mobile menu button) */}
        <div className="flex items-center gap-3 shrink-0">
          {state.isLoggedIn ? (
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Student Portal
            </button>
          ) : (
            <button
              type="button"
              onClick={() => openAuthModal('signup')}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign up
            </button>
          )}

          {/* Mobile compact action + menu */}
          <button
            type="button"
            onClick={() => (state.isLoggedIn ? navigate('dashboard') : openAuthModal('login'))}
            className="md:hidden font-label text-xs font-semibold text-primary px-2.5 py-1.5 rounded hover:bg-primary-soft whitespace-nowrap shrink-0 cursor-pointer"
          >
            {state.isLoggedIn ? 'Portal' : 'Log in'}
          </button>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden w-10 h-10 rounded border border-outline flex items-center justify-center text-on-surface hover:bg-surface-subtle cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface-card border-t border-outline px-4 py-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => handleNav(() => navigate('courses'))}
            className="text-left px-3 py-2.5 rounded text-sm font-semibold text-on-surface hover:bg-surface-subtle"
          >
            Courses
          </button>
          <button
            type="button"
            onClick={() => handleNav(() => navigate('practice-lab'))}
            className="text-left px-3 py-2.5 rounded text-sm font-semibold text-on-surface hover:bg-surface-subtle"
          >
            Practice Lab
          </button>
          <button
            type="button"
            onClick={() => handleNav(() => navigate('home', { scrollToId: 'instructor' }))}
            className="text-left px-3 py-2.5 rounded text-sm font-semibold text-on-surface hover:bg-surface-subtle"
          >
            Instructor
          </button>
          <button
            type="button"
            onClick={() => handleNav(() => navigate('home', { scrollToId: 'about' }))}
            className="text-left px-3 py-2.5 rounded text-sm font-semibold text-on-surface hover:bg-surface-subtle"
          >
            About
          </button>
          <div className="pt-2 border-t border-outline flex flex-col gap-2">
            <button
              type="button"
              onClick={() =>
                handleNav(() => (state.isLoggedIn ? navigate('dashboard') : openAuthModal('signup')))
              }
              className="w-full py-2.5 px-4 rounded bg-primary text-on-primary text-sm font-semibold text-center"
            >
              {state.isLoggedIn ? 'Open Student Portal' : 'Sign up free'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
