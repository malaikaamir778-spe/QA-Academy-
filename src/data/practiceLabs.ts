import { BugTarget, PracticeLab } from '../types';

export const PRACTICE_LABS: PracticeLab[] = [
  {
    id: 'lab-signup',
    number: 2,
    title: 'Practice Lab 2: E-Commerce Signup Form',
    shortTitle: 'Lab 2: Signup Form',
    stagingDomain: 'staging.shoppk.example',
    stagingUrl: 'https://staging.shoppk.pk/signup',
    appTitle: 'Create your ShopPK account',
    appSubtitle: 'Inspect every field carefully to spot 3 hidden functional and UI defects.',
    bugs: [
      {
        id: 'signup-bug-1',
        code: 'LAB2-01',
        title: 'Invalid email address accepted as valid without "@" or domain',
        expectedSeverity: 'High',
        category: 'Input Validation',
        keywords: ['email', 'invalid', 'ayesha-at-gmail', 'valid email', 'format', '@', 'domain', 'validation'],
        hint: 'Look closely at the Email address field value ("ayesha-at-gmail") and the green validation status below it.',
        canonicalSteps: '1. Open https://staging.shoppk.pk/signup\n2. Enter "ayesha-at-gmail" in the Email address field\n3. Observe validation feedback below the input',
        canonicalExpected: 'Validation error should appear requiring a valid email format with "@" and a domain.',
        canonicalActual: 'Field shows a green border and "Valid email address" confirmation.',
      },
      {
        id: 'signup-bug-2',
        code: 'LAB2-02',
        title: 'Password field displays characters in plain text instead of masked dots',
        expectedSeverity: 'High',
        category: 'Security / Input Type',
        keywords: ['password', 'plain text', 'plaintext', 'mask', 'masked', 'dots', 'asterisks', 'visible', 'unmasked', 'type=text', 'lahore@2026'],
        hint: 'Inspect the Password field — notice whether the characters in "Lahore@2026" are hidden or readable.',
        canonicalSteps: '1. Open https://staging.shoppk.pk/signup\n2. Type a password into the Password field\n3. Observe how characters render',
        canonicalExpected: 'Password characters should be masked as dots or asterisks (type="password").',
        canonicalActual: 'Password is displayed in plain text ("Lahore@2026") on screen.',
      },
      {
        id: 'signup-bug-3',
        code: 'LAB2-03',
        title: 'Submit button text is misspelled ("Crate Acount") and overflows right container edge',
        expectedSeverity: 'Low',
        category: 'UI / Copy & Alignment',
        keywords: ['crate', 'acount', 'typo', 'misspelled', 'spelling', 'button', 'alignment', 'overflow', 'margin', 'submit', 'create account'],
        hint: 'Inspect the primary submit button at the bottom-right of the signup card.',
        canonicalSteps: '1. Open https://staging.shoppk.pk/signup\n2. Scroll to the bottom of the signup form\n3. Inspect the primary CTA button label and alignment',
        canonicalExpected: 'Button should read "Create Account" and align cleanly inside the form padding.',
        canonicalActual: 'Button reads "Crate Acount" and overflows past the right edge of the form.',
      },
    ],
  },
  {
    id: 'lab-checkout',
    number: 1,
    title: 'Practice Lab 1: Checkout Promo & Total',
    shortTitle: 'Lab 1: Checkout Promo',
    stagingDomain: 'staging.shoppk.example',
    stagingUrl: 'https://staging.shoppk.pk/checkout',
    appTitle: 'Order Summary & Checkout',
    appSubtitle: 'Test the promo code input and quantity controls to uncover 3 checkout defects.',
    bugs: [
      {
        id: 'checkout-bug-1',
        code: 'LAB1-01',
        title: 'Coupon code "QA10" applies 100% discount (PKR 0) instead of 10%',
        expectedSeverity: 'Critical',
        category: 'Business Logic',
        keywords: ['qa10', 'coupon', 'promo', '100%', '10%', 'discount', '0', 'pkr 0', 'zero', 'total'],
        hint: 'Enter promo code QA10 and click Apply — compare the expected 10% discount against the resulting total.',
        canonicalSteps: '1. Open checkout with Manual QA for Beginners (PKR 4,500)\n2. Enter "QA10" in Promo code\n3. Click Apply',
        canonicalExpected: 'Total should drop by 10% to PKR 4,050.',
        canonicalActual: 'Total becomes PKR 0 (100% discount applied).',
      },
      {
        id: 'checkout-bug-2',
        code: 'LAB1-02',
        title: 'Quantity selector allows negative quantity (-1), creating negative subtotal',
        expectedSeverity: 'High',
        category: 'Boundary Validation',
        keywords: ['quantity', 'negative', '-1', 'minus', 'decrement', 'less than 1', 'boundary'],
        hint: 'Click the minus (-) button on item quantity past 1 and watch what happens to the item count and price.',
        canonicalSteps: '1. Open checkout summary\n2. Click the "-" quantity button below 1\n3. Observe quantity and line total',
        canonicalExpected: 'Quantity should stop at 1 (minimum boundary) and disable the "-" button.',
        canonicalActual: 'Quantity decrements to 0 and negative values (-1), subtracting from total.',
      },
      {
        id: 'checkout-bug-3',
        code: 'LAB1-03',
        title: 'Phone number field accepts alphabetic letters instead of numeric digits',
        expectedSeverity: 'Medium',
        category: 'Input Validation',
        keywords: ['phone', 'mobile', 'letters', 'alphabetic', 'text', 'digits', 'number', 'contact'],
        hint: 'Try typing letters like "abc" into the Delivery Phone Number field.',
        canonicalSteps: '1. Open checkout contact section\n2. Enter alphabetic text in Phone number\n3. Click Place Order',
        canonicalExpected: 'Phone field should only accept valid numeric phone digits.',
        canonicalActual: 'Alphabetic characters are accepted with no validation warning.',
      },
    ],
  },
];

export function evaluateBugReport(
  lab: PracticeLab,
  input: { title: string; steps: string; expected: string; actual: string; severity: string },
  alreadyFoundIds: string[]
): {
  matchedBug: BugTarget | null;
  alreadyFound: boolean;
  qualityScore: number;
  feedback: string;
} {
  const combined = `${input.title} ${input.steps} ${input.expected} ${input.actual}`.toLowerCase();

  let bestBug: BugTarget | null = null;
  let bestHits = 0;

  for (const bug of lab.bugs) {
    let hits = 0;
    for (const kw of bug.keywords) {
      if (combined.includes(kw.toLowerCase())) {
        hits += 1;
      }
    }
    if (hits > bestHits) {
      bestHits = hits;
      bestBug = bug;
    }
  }

  // Fallback: if user wrote something substantial (>= 20 chars) and hasn't found any bug yet,
  // still match the closest unfound bug only if at least 1 keyword matched.
  if (bestHits === 0) {
    return {
      matchedBug: null,
      alreadyFound: false,
      qualityScore: 45,
      feedback:
        'Report saved to log, but it did not clearly reference one of the 3 seeded defects in this staging screen. Inspect the form fields and try describing the exact failing field.',
    };
  }

  const alreadyFound = alreadyFoundIds.includes(bestBug!.id);
  const selectedSev = input.severity.split(' ')[0];
  const severityMatches = selectedSev === bestBug!.expectedSeverity;
  const hasSteps = input.steps.trim().length >= 25;
  const hasExpectedActual = input.expected.trim().length >= 12 && input.actual.trim().length >= 12;

  let score = 70;
  if (severityMatches) score += 15;
  if (hasSteps) score += 10;
  if (hasExpectedActual) score += 5;

  const feedbackParts: string[] = [];
  if (alreadyFound) {
    feedbackParts.push(`Matched ${bestBug!.code} (already discovered).`);
  } else {
    feedbackParts.push(`Bug report logged! Matched defect ${bestBug!.code}: ${bestBug!.category}.`);
  }

  if (severityMatches) {
    feedbackParts.push(`Severity (${selectedSev}) matches QA triage guidelines.`);
  } else {
    feedbackParts.push(`Tip: QA triage recommends "${bestBug!.expectedSeverity}" severity for this ${bestBug!.category.toLowerCase()} issue.`);
  }

  return {
    matchedBug: bestBug,
    alreadyFound,
    qualityScore: score,
    feedback: feedbackParts.join(' '),
  };
}
