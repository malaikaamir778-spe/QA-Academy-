import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';

export const AuthModal: React.FC = () => {
  const { authModalMode, openAuthModal, loginAsDemo } = useAcademy();
  const [name, setName] = useState('Hamza Siddiqui');
  const [city, setCity] = useState('Karachi');
  const [email, setEmail] = useState('hamza.siddiqui@qaacademy.pk');

  if (!authModalMode) return null;

  const isSignup = authModalMode === 'signup';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsDemo(name, city, email);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-md bg-surface-card border border-outline rounded-xl shadow-lg p-6 md:p-8 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="auth-modal-title" className="font-headline text-xl font-bold text-on-surface">
                {isSignup ? 'Create your QA Academy account' : 'Log in to QA Academy'}
              </h2>
              <p className="text-xs text-on-surface-muted">
                Access courses, track lesson progress, and save bug reports.
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={() => openAuthModal(null)}
            className="w-8 h-8 rounded flex items-center justify-center text-on-surface-muted hover:bg-surface-subtle cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSignup && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-on-surface">Full name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-on-surface">City</span>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-primary"
                >
                  <option value="Karachi">Karachi</option>
                  <option value="Lahore">Lahore</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                  <option value="Faisalabad">Faisalabad</option>
                  <option value="Remote">Remote</option>
                </select>
              </label>
            </div>
          )}

          <label className="flex flex-col gap-1">
            <span className="font-label text-xs font-semibold text-on-surface">Email address</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-primary"
            />
          </label>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-sm font-semibold transition-colors duration-150 cursor-pointer"
          >
            {isSignup ? 'Continue to Student Dashboard' : 'Enter Student Dashboard'}
          </button>
        </form>

        <div className="pt-3 border-t border-outline flex items-center justify-between text-xs text-on-surface-muted">
          <span>{isSignup ? 'Already enrolled in a cohort?' : 'New to QA Academy?'}</span>
          <button
            type="button"
            onClick={() => openAuthModal(isSignup ? 'login' : 'signup')}
            className="font-semibold text-primary hover:underline cursor-pointer"
          >
            {isSignup ? 'Log in instead' : 'Sign up free'}
          </button>
        </div>
      </div>
    </div>
  );
};
