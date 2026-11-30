// ========================================================
// ENGLISH SAATHI: Spaced Repetition System (SuperMemo SM-2)
// Calculates optimal review intervals based on user recall quality.
// ========================================================

export interface SrsItem {
  id: string;
  item_id: string;
  item_type: "vocab" | "pattern" | "sentence";
  repetition_number: number;
  interval_days: number;
  ease_factor: number;
  due_date: string; // YYYY-MM-DD
  last_reviewed_at?: string;
}

export type ReviewRating = 1 | 2 | 3; // 1: Hard/Forgot, 2: Good, 3: Easy

/**
 * Calculates updated SM-2 parameters after a review.
 * @param item Current review item state
 * @param rating User feedback: 1 (Hard/Forgot), 2 (Good/Remembered), 3 (Easy/Instant)
 * @param currentDate Optional reference date (default today)
 */
export function calculateNextReview(
  item: {
    repetition_number: number;
    interval_days: number;
    ease_factor: number;
  },
  rating: ReviewRating,
  currentDate: Date = new Date()
): {
  repetition_number: number;
  interval_days: number;
  ease_factor: number;
  due_date: string;
} {
  let { repetition_number, interval_days, ease_factor } = item;

  // Ensure minimum ease factor bounds
  if (!ease_factor || ease_factor < 1.3) ease_factor = 2.5;

  if (rating === 1) {
    // Failed or hard: reset repetition count and review tomorrow
    repetition_number = 0;
    interval_days = 1;
  } else {
    // Successful recall
    if (repetition_number === 0) {
      interval_days = 1;
    } else if (repetition_number === 1) {
      interval_days = 6;
    } else {
      interval_days = Math.round(interval_days * ease_factor);
    }
    repetition_number += 1;
  }

  // Update ease factor: EF' = EF + (0.1 - (3 - q) * (0.08 + (3 - q) * 0.02))
  const q = rating; // 1 to 3 mapped
  const delta = 0.1 - (3 - q) * (0.08 + (3 - q) * 0.02);
  ease_factor = Math.max(1.3, Number((ease_factor + delta).toFixed(2)));

  // Calculate new due date
  const nextDate = new Date(currentDate);
  nextDate.setDate(nextDate.getDate() + interval_days);
  const dueDateStr = nextDate.toISOString().split("T")[0];

  return {
    repetition_number,
    interval_days,
    ease_factor,
    due_date: dueDateStr,
  };
}

/**
 * Checks if a given item is due for review on or before today.
 */
export function isItemDue(dueDateStr: string, todayStr: string = new Date().toISOString().split("T")[0]): boolean {
  return dueDateStr <= todayStr;
}
