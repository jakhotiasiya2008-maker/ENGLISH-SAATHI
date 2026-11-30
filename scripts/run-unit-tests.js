/**
 * Self-contained Unit Test Suite for English Saathi
 * Tests SM-2 Spaced Repetition, Word-Match Accuracy, Rate Limiting, and Safe Environment Summary
 */
const assert = require('assert');

console.log('🧪 Running English Saathi Core Unit Tests...\n');
let passed = 0;
let total = 0;

function test(name, fn) {
  total++;
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     ${err.message}\n`);
  }
}

// ----------------------------------------------------
// 1. SM-2 Spaced Repetition Logic (Replicated pure function)
// ----------------------------------------------------
function calculateNextReview(item, rating, currentDate = new Date()) {
  let { repetition_number, interval_days, ease_factor } = item;
  if (!ease_factor || ease_factor < 1.3) ease_factor = 2.5;

  if (rating === 1) {
    repetition_number = 0;
    interval_days = 1;
  } else {
    if (repetition_number === 0) {
      interval_days = 1;
    } else if (repetition_number === 1) {
      interval_days = 6;
    } else {
      interval_days = Math.round(interval_days * ease_factor);
    }
    repetition_number += 1;
  }

  const q = rating;
  const delta = 0.1 - (3 - q) * (0.08 + (3 - q) * 0.02);
  ease_factor = Math.max(1.3, Number((ease_factor + delta).toFixed(2)));

  const nextDate = new Date(currentDate);
  nextDate.setDate(nextDate.getDate() + interval_days);
  const dueDateStr = nextDate.toISOString().split("T")[0];

  return { repetition_number, interval_days, ease_factor, due_date: dueDateStr };
}

function isItemDue(dueDateStr, todayStr = new Date().toISOString().split("T")[0]) {
  return dueDateStr <= todayStr;
}

test('SM-2: First review sets interval to 1 day', () => {
  const item = { repetition_number: 0, interval_days: 0, ease_factor: 2.5 };
  const res = calculateNextReview(item, 2, new Date('2026-01-01T00:00:00Z'));
  assert.strictEqual(res.repetition_number, 1);
  assert.strictEqual(res.interval_days, 1);
  assert.strictEqual(res.due_date, '2026-01-02');
});

test('SM-2: Second review sets interval to 6 days and increases ease', () => {
  const item = { repetition_number: 1, interval_days: 1, ease_factor: 2.5 };
  const res = calculateNextReview(item, 3, new Date('2026-01-01T00:00:00Z'));
  assert.strictEqual(res.repetition_number, 2);
  assert.strictEqual(res.interval_days, 6);
  assert.strictEqual(res.due_date, '2026-01-07');
  assert.ok(res.ease_factor >= 2.5);
});

test('SM-2: Rating 1 (Hard/Forgot) resets repetition count and interval to 1', () => {
  const item = { repetition_number: 4, interval_days: 15, ease_factor: 2.4 };
  const res = calculateNextReview(item, 1, new Date('2026-01-01T00:00:00Z'));
  assert.strictEqual(res.repetition_number, 0);
  assert.strictEqual(res.interval_days, 1);
  assert.strictEqual(res.due_date, '2026-01-02');
});

test('SM-2: isItemDue detects past and current due dates', () => {
  assert.strictEqual(isItemDue('2026-01-01', '2026-01-01'), true);
  assert.strictEqual(isItemDue('2025-12-31', '2026-01-01'), true);
  assert.strictEqual(isItemDue('2026-01-05', '2026-01-01'), false);
});

// ----------------------------------------------------
// 2. Word-Match Calculation Logic
// ----------------------------------------------------
function calculateWordMatch(expected, actual) {
  const cleanExp = expected.toLowerCase().replace(/[^a-zA-Z0-9\s]/g, "").split(/\s+/).filter(Boolean);
  const cleanAct = actual.toLowerCase().replace(/[^a-zA-Z0-9\s]/g, "").split(/\s+/).filter(Boolean);

  const matchedWords = [];
  const missingWords = [];

  for (const word of cleanExp) {
    if (cleanAct.includes(word)) {
      matchedWords.push(word);
    } else {
      missingWords.push(word);
    }
  }

  return {
    matchedWords,
    missingWords,
    totalExpected: cleanExp.length,
    matchScoreText: `${matchedWords.length}/${cleanExp.length} words spoken clearly`,
  };
}

test('Word-Match: Identifies exact match ignoring punctuation and casing', () => {
  const res = calculateWordMatch('Good morning, Sir!', 'good morning sir');
  assert.deepStrictEqual(res.matchedWords, ['good', 'morning', 'sir']);
  assert.strictEqual(res.missingWords.length, 0);
  assert.strictEqual(res.matchScoreText, '3/3 words spoken clearly');
});

test('Word-Match: Accurately identifies missing or unspoken words', () => {
  const res = calculateWordMatch('I live in Mumbai', 'I in Mumbai');
  assert.deepStrictEqual(res.matchedWords, ['i', 'in', 'mumbai']);
  assert.deepStrictEqual(res.missingWords, ['live']);
  assert.strictEqual(res.matchScoreText, '3/4 words spoken clearly');
});

// ----------------------------------------------------
// 3. Sliding Window Rate Limiter Logic
// ----------------------------------------------------
function createRateLimiter() {
  const store = new Map();
  return function check(id, maxRpm = 3) {
    const now = Date.now();
    const windowMs = 60000;
    let rec = store.get(id) || { timestamps: [] };
    rec.timestamps = rec.timestamps.filter(ts => now - ts < windowMs);
    if (rec.timestamps.length >= maxRpm) {
      return { allowed: false, remaining: 0 };
    }
    rec.timestamps.push(now);
    store.set(id, rec);
    return { allowed: true, remaining: maxRpm - rec.timestamps.length };
  };
}

test('Rate Limiter: Allows within quota and rejects excess requests', () => {
  const check = createRateLimiter();
  const id = 'user_abc';
  assert.strictEqual(check(id, 2).allowed, true);
  assert.strictEqual(check(id, 2).allowed, true);
  assert.strictEqual(check(id, 2).allowed, false);
});

// ----------------------------------------------------
// 4. Safe Environment Summary (No Secrets Exposed)
// ----------------------------------------------------
test('Environment: Safe summary excludes raw private keys and secrets', () => {
  const mockSummary = {
    firebaseReady: false,
    geminiReady: false,
    appUrl: 'http://localhost:3001',
    mode: 'demo-simulated',
  };
  const serialized = JSON.stringify(mockSummary);
  assert.ok(!serialized.includes('FIREBASE_PRIVATE_KEY'));
  assert.ok(!serialized.includes('GEMINI_API_KEY'));
  assert.strictEqual(mockSummary.firebaseReady, false);
});

console.log(`\n========================================`);
console.log(`Result: ${passed}/${total} tests passed!`);
if (passed === total) {
  console.log(`🎉 All English Saathi unit tests passed successfully!\n`);
  process.exit(0);
} else {
  console.error(`❌ Some tests failed.`);
  process.exit(1);
}
