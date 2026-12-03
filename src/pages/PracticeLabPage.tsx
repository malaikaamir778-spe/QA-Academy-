import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bug,
  CheckCircle2,
  Eye,
  Lightbulb,
  RotateCcw,
  Timer,
  Upload,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { PRACTICE_LABS } from '../data/practiceLabs';
import { SubmittedBugReport } from '../types';

export const PracticeLabPage: React.FC = () => {
  const { activeLabId, state, navigate, submitLabBugReport, resetLabProgress } = useAcademy();
  const lab = PRACTICE_LABS.find((l) => l.id === activeLabId) || PRACTICE_LABS[0];

  // Timer (starts at 08:42 = 522s or resets cleanly when user switches/resets)
  const [elapsedSeconds, setElapsedSeconds] = useState(522);
  useEffect(() => {
    const id = window.setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const timerText = `${String(Math.floor(elapsedSeconds / 60)).padStart(2, '0')}:${String(
    elapsedSeconds % 60
  ).padStart(2, '0')}`;

  // Interactive Staging Sandbox states
  // Lab 2 (Signup Form)
  const [signupName, setSignupName] = useState('Ayesha Khan');
  const [signupEmail, setSignupEmail] = useState('ayesha-at-gmail');
  const [signupPassword, setSignupPassword] = useState('Lahore@2026');
  const [signupAgreed, setSignupAgreed] = useState(true);
  const [signupTestMessage, setSignupTestMessage] = useState<string | null>(null);

  // Lab 1 (Checkout)
  const [promoCode, setPromoCode] = useState('QA10');
  const [promoApplied, setPromoApplied] = useState(true);
  const [checkoutQty, setCheckoutQty] = useState(1);
  const [checkoutPhone, setCheckoutPhone] = useState('0300abc1234');
  const [checkoutOrderMsg, setCheckoutOrderMsg] = useState<string | null>(null);

  // Bug Report Submission Form
  const [bugTitle, setBugTitle] = useState('');
  const [steps, setSteps] = useState('');
  const [expected, setExpected] = useState('');
  const [actual, setActual] = useState('');
  const [severity, setSeverity] = useState('High — Security / Core Flow');
  const [screenshotName, setScreenshotName] = useState<string | undefined>(undefined);
  const [lastSubmission, setLastSubmission] = useState<SubmittedBugReport | null>(null);
  const [showHints, setShowHints] = useState(false);

  const foundIds = state.foundBugsByLab[lab.id] || [];
  const remainingBugs = Math.max(0, lab.bugs.length - foundIds.length);
  const labReports = state.submittedBugs.filter((r) => r.labId === lab.id);

  const handleLabSwitch = (nextLabId: string) => {
    setLastSubmission(null);
    setShowHints(false);
    setSignupTestMessage(null);
    setCheckoutOrderMsg(null);
    navigate('practice-lab', { labId: nextLabId });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const report = submitLabBugReport(lab.id, {
      title: bugTitle,
      steps,
      expected,
      actual,
      severity,
      screenshotName,
    });
    setLastSubmission(report);
    if (report.matchedBugId) {
      setBugTitle('');
      setSteps('');
      setExpected('');
      setActual('');
      setScreenshotName(undefined);
    }
  };

  const prefillHintReport = (bugIndex: number) => {
    const target = lab.bugs[bugIndex];
    if (!target) return;
    setBugTitle(target.title);
    setSteps(target.canonicalSteps);
    setExpected(target.canonicalExpected);
    setActual(target.canonicalActual);
    setSeverity(
      target.expectedSeverity === 'Critical'
        ? 'Critical — Blocker'
        : target.expectedSeverity === 'High'
        ? 'High — Security / Core Flow'
        : target.expectedSeverity === 'Medium'
        ? 'Medium — Functional Issue'
        : 'Low — Visual / Typo'
    );
  };

  const computedTotal = promoApplied ? 0 : Math.max(-9000, checkoutQty * 4500);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Lab Top Bar */}
      <header className="bg-surface-card border-b border-outline sticky top-0 z-30">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() =>
                navigate('lesson-player', {
                  courseId: 'manual-qa-for-beginners',
                  lessonId: 'mqa-7',
                })
              }
              className="inline-flex items-center gap-1.5 text-xs md:text-sm font-medium text-on-surface-muted hover:text-primary px-2 py-1.5 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Lesson</span>
            </button>
            <span className="text-outline hidden sm:inline">|</span>
            <h1 className="font-title font-bold text-sm md:text-base text-on-surface truncate">
              {lab.title}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 md:gap-4 shrink-0">
            <div className="hidden md:flex items-center gap-1 p-1 bg-surface-subtle rounded-lg border border-outline">
              {PRACTICE_LABS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => handleLabSwitch(l.id)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                    l.id === lab.id
                      ? 'bg-surface-card text-primary shadow-sm'
                      : 'text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  {l.shortTitle}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface border border-outline">
              <Timer className="w-4 h-4 text-on-surface-muted" aria-hidden="true" />
              <span className="font-mono text-xs md:text-sm text-on-surface tabular-nums">
                {timerText}
              </span>
            </div>

            <span
              role="status"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 ${
                remainingBugs === 0
                  ? 'bg-accent-container text-on-accent-container'
                  : 'bg-primary-container text-on-primary-container'
              }`}
            >
              <Bug className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {remainingBugs === 0
                  ? 'All 3 bugs found!'
                  : `${remainingBugs} ${remainingBugs === 1 ? 'bug' : 'bugs'} hidden`}
              </span>
            </span>
          </div>
        </div>
      </header>

      {/* Two-Column Practice Workspace */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 md:px-8 py-6 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Buggy App Under Test */}
        <section className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-sm font-semibold text-on-surface">
              Application under test (Staging v1.4)
            </span>
            <span className="font-mono text-xs text-on-surface-muted">{lab.stagingDomain}</span>
          </div>

          {/* Mobile Lab Switcher */}
          <div className="md:hidden flex items-center gap-2">
            {PRACTICE_LABS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => handleLabSwitch(l.id)}
                className={`flex-1 py-2 px-3 rounded border text-xs font-semibold ${
                  l.id === lab.id
                    ? 'border-primary bg-primary-soft text-primary'
                    : 'border-outline bg-surface-card text-on-surface-muted'
                }`}
              >
                {l.shortTitle}
              </button>
            ))}
          </div>

          {/* Simulated Browser Frame */}
          <div className="bg-surface-card border border-outline rounded-xl shadow-sm overflow-hidden">
            <div className="bg-surface-subtle border-b border-outline px-4 py-2.5 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-outline-strong" />
              <span className="w-2.5 h-2.5 rounded-full bg-outline-strong" />
              <span className="w-2.5 h-2.5 rounded-full bg-outline-strong" />
              <span className="ml-2 px-3 py-1 rounded bg-surface-card border border-outline font-mono text-xs text-on-surface-muted flex-1 truncate">
                {lab.stagingUrl}
              </span>
            </div>

            {lab.id === 'lab-signup' ? (
              /* LAB 2: Buggy Signup Form */
              <div className="p-6 md:p-8 flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline font-bold text-xl text-on-surface">
                    {lab.appTitle}
                  </h2>
                  <p className="font-body text-xs md:text-sm text-on-surface-muted">
                    {lab.appSubtitle}
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-xs font-semibold text-on-surface">
                      Full name
                    </label>
                    <input
                      type="text"
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      className="w-full rounded border border-outline bg-surface px-3.5 py-2 text-sm text-on-surface"
                    />
                  </div>

                  {/* BUG 1: Invalid email accepted as valid */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-xs font-semibold text-on-surface">
                      Email address
                    </label>
                    <input
                      type="text"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      className="w-full rounded border border-success bg-surface px-3.5 py-2 text-sm text-on-surface"
                    />
                    <span className="inline-flex items-center gap-1 font-body text-xs text-accent-text">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Valid email address</span>
                    </span>
                  </div>

                  {/* BUG 2: Password rendered in plain text */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-xs font-semibold text-on-surface">
                      Password
                    </label>
                    <div className="relative flex items-center">
                      <input
                        type="text"
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        className="w-full rounded border border-outline bg-surface px-3.5 py-2 text-sm text-on-surface font-mono"
                      />
                      <Eye
                        className="w-4 h-4 text-on-surface-muted absolute right-3 pointer-events-none"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="font-body text-xs text-on-surface-muted">
                      Must be at least 8 characters
                    </span>
                  </div>

                  <label className="flex items-center gap-2 text-xs md:text-sm text-on-surface cursor-pointer">
                    <input
                      type="checkbox"
                      checked={signupAgreed}
                      onChange={(e) => setSignupAgreed(e.target.checked)}
                      className="rounded border-outline-strong text-primary"
                    />
                    <span>I agree to the Terms &amp; Conditions</span>
                  </label>

                  {signupTestMessage && (
                    <div className="p-3 rounded bg-warning-container text-on-warning-container text-xs border border-outline">
                      {signupTestMessage}
                    </div>
                  )}

                  {/* BUG 3: Misspelled label & overflowing alignment */}
                  <div className="pt-2 flex justify-end overflow-visible">
                    <button
                      type="button"
                      onClick={() =>
                        setSignupTestMessage(
                          `Staging response: Submitted "${signupEmail}" with unmasked password. Notice the typo and overflow on the button.`
                        )
                      }
                      className="px-6 py-2.5 rounded bg-primary text-on-primary font-label text-sm font-semibold -mr-4 md:-mr-6 cursor-pointer"
                    >
                      Crate Acount
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* LAB 1: Buggy Checkout Flow */
              <div className="p-6 md:p-8 flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline font-bold text-xl text-on-surface">
                    {lab.appTitle}
                  </h2>
                  <p className="font-body text-xs md:text-sm text-on-surface-muted">
                    {lab.appSubtitle}
                  </p>
                </div>

                {/* Line item + buggy quantity */}
                <div className="p-4 rounded-lg bg-surface border border-outline flex items-center justify-between gap-4">
                  <div>
                    <p className="font-title font-bold text-sm text-on-surface">
                      Manual QA for Beginners
                    </p>
                    <p className="text-xs text-on-surface-muted tabular-nums">PKR 4,500 each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setCheckoutQty((q) => q - 1)}
                      className="w-8 h-8 rounded border border-outline bg-surface-card font-bold text-sm cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-mono text-sm tabular-nums">
                      {checkoutQty}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setCheckoutQty((q) => q + 1)}
                      className="w-8 h-8 rounded border border-outline bg-surface-card font-bold text-sm cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Buggy Promo Code */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-label text-xs font-semibold text-on-surface">
                    Promo code
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 rounded border border-outline bg-surface px-3.5 py-2 text-sm font-mono text-on-surface"
                    />
                    <button
                      type="button"
                      onClick={() => setPromoApplied(promoCode.trim().toUpperCase() === 'QA10')}
                      className="px-4 py-2 rounded border border-outline bg-surface-subtle text-sm font-semibold cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {promoApplied && (
                    <span className="text-xs text-accent-text">
                      Coupon QA10 applied (100% off applied)
                    </span>
                  )}
                </div>

                {/* Buggy Phone Field */}
                <div className="flex flex-col gap-1">
                  <label className="font-label text-xs font-semibold text-on-surface">
                    Delivery phone number
                  </label>
                  <input
                    type="text"
                    value={checkoutPhone}
                    onChange={(e) => setCheckoutPhone(e.target.value)}
                    className="w-full rounded border border-success bg-surface px-3.5 py-2 text-sm text-on-surface"
                  />
                  <span className="inline-flex items-center gap-1 text-xs text-accent-text">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Valid phone number</span>
                  </span>
                </div>

                <div className="pt-3 border-t border-outline flex items-center justify-between">
                  <span className="font-label text-sm font-semibold text-on-surface">
                    Total Payable
                  </span>
                  <span className="font-headline font-bold text-xl text-on-surface tabular-nums">
                    PKR {computedTotal.toLocaleString()}
                  </span>
                </div>

                {checkoutOrderMsg && (
                  <div className="p-3 rounded bg-warning-container text-on-warning-container text-xs border border-outline">
                    {checkoutOrderMsg}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setCheckoutOrderMsg(
                      `Order processed at PKR ${computedTotal.toLocaleString()} for phone "${checkoutPhone}".`
                    )
                  }
                  className="w-full py-2.5 rounded bg-primary text-on-primary font-label text-sm font-semibold cursor-pointer"
                >
                  Place Order
                </button>
              </div>
            )}
          </div>

          {/* Interactive Hints & Reset Bar */}
          <div className="bg-surface-card border border-outline rounded-xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setShowHints((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline cursor-pointer"
              >
                <Lightbulb className="w-4 h-4" aria-hidden="true" />
                <span>{showHints ? 'Hide QA Mentor Hints' : 'Need a hint? View QA Checklist'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  resetLabProgress(lab.id);
                  setElapsedSeconds(0);
                  setLastSubmission(null);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-on-surface-muted hover:text-error cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset lab</span>
              </button>
            </div>

            {showHints && (
              <div className="pt-2 border-t border-outline flex flex-col gap-2">
                {lab.bugs.map((bug, idx) => {
                  const found = foundIds.includes(bug.id);
                  return (
                    <div
                      key={bug.id}
                      className="flex items-start justify-between gap-3 text-xs p-2.5 rounded bg-surface border border-outline"
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="font-semibold text-on-surface">
                          {found ? `Found: ${bug.code} (${bug.category})` : `Clue ${idx + 1}: ${bug.category}`}
                        </span>
                        <span className="text-on-surface-muted">{bug.hint}</span>
                      </div>
                      {!found && (
                        <button
                          type="button"
                          onClick={() => prefillHintReport(idx)}
                          className="text-primary font-semibold hover:underline shrink-0 cursor-pointer"
                        >
                          Draft ticket
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Right Side: Bug Report Submission Form */}
        <section className="lg:col-span-6 flex flex-col gap-6">
          <div className="bg-surface-card border border-outline rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-5">
            <div className="flex flex-col gap-1 pb-4 border-b border-outline">
              <h2 className="font-headline font-bold text-xl text-on-surface">File a Bug Report</h2>
              <p className="font-body text-xs md:text-sm text-on-surface-muted">
                Document one defect you found in the staging screen on the left.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-on-surface">Bug title</span>
                <input
                  type="text"
                  required
                  value={bugTitle}
                  onChange={(e) => setBugTitle(e.target.value)}
                  placeholder="e.g., Password field displays characters in plain text instead of masked dots"
                  className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-on-surface">
                  Steps to reproduce
                </span>
                <textarea
                  rows={3}
                  required
                  value={steps}
                  onChange={(e) => setSteps(e.target.value)}
                  placeholder={'1. Open staging signup page\n2. Click Password field\n3. Type "Lahore@2026"'}
                  className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-on-surface">
                    Expected result
                  </span>
                  <textarea
                    rows={2}
                    required
                    value={expected}
                    onChange={(e) => setExpected(e.target.value)}
                    placeholder="Characters should be masked as dots."
                    className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-on-surface">
                    Actual result
                  </span>
                  <textarea
                    rows={2}
                    required
                    value={actual}
                    onChange={(e) => setActual(e.target.value)}
                    placeholder="Password is visible in plain text."
                    className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-on-surface">Severity</span>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value)}
                    className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                  >
                    <option>High — Security / Core Flow</option>
                    <option>Critical — Blocker</option>
                    <option>Medium — Functional Issue</option>
                    <option>Low — Visual / Typo</option>
                  </select>
                </label>

                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-on-surface">
                    Screenshot
                  </span>
                  <label className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded border border-dashed border-outline-strong bg-surface hover:bg-surface-subtle cursor-pointer text-xs text-on-surface-muted truncate">
                    <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {screenshotName || 'Upload PNG or JPG'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setScreenshotName(e.target.files?.[0]?.name)}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {lastSubmission && (
                <div
                  role="status"
                  className={`p-4 rounded-lg text-xs md:text-sm border ${
                    lastSubmission.matchedBugId
                      ? 'bg-accent-container text-on-accent-container border-accent'
                      : 'bg-warning-container text-on-warning-container border-warning/30'
                  }`}
                >
                  <div className="font-semibold mb-1">
                    {lastSubmission.matchedBugId
                      ? `${lastSubmission.id} Logged · Rubric Score: ${lastSubmission.qualityScore}/100`
                      : `${lastSubmission.id} Saved · Needs clearer defect reference`}
                  </div>
                  <p>{lastSubmission.feedback}</p>
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-sm font-semibold transition-colors duration-150 mt-1 cursor-pointer"
              >
                Submit Bug Report
              </button>
            </form>
          </div>

          {/* Logged Bug Reports History */}
          {labReports.length > 0 && (
            <div className="bg-surface-card border border-outline rounded-xl p-6 shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between pb-2 border-b border-outline">
                <h3 className="font-title font-bold text-base text-on-surface">
                  Submitted Reports ({labReports.length})
                </h3>
                <span className="text-xs text-on-surface-muted tabular-nums">
                  {foundIds.length} / {lab.bugs.length} defects verified
                </span>
              </div>
              <div className="flex flex-col gap-2.5">
                {labReports.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-3.5 rounded-lg bg-surface border border-outline flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-medium text-primary">{rep.id}</span>
                      <span className="text-on-surface-muted tabular-nums">
                        {rep.severity.split(' ')[0]} · {rep.submittedAt}
                      </span>
                    </div>
                    <p className="font-title font-semibold text-sm text-on-surface">{rep.title}</p>
                    <p className="text-xs text-on-surface-muted">{rep.feedback}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
