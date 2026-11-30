import { describe, it, expect } from "vitest";
import { calculateNextReview, isItemDue } from "./srs";

describe("Spaced Repetition (SM-2) Logic", () => {
  const baseDate = new Date("2026-01-01T00:00:00Z");

  it("calculates first successful review correctly (interval: 1 day)", () => {
    const item = {
      repetition_number: 0,
      interval_days: 0,
      ease_factor: 2.5,
    };

    const next = calculateNextReview(item, 2, baseDate);
    expect(next.repetition_number).toBe(1);
    expect(next.interval_days).toBe(1);
    expect(next.due_date).toBe("2026-01-02");
  });

  it("calculates second successful review correctly (interval: 6 days)", () => {
    const item = {
      repetition_number: 1,
      interval_days: 1,
      ease_factor: 2.5,
    };

    const next = calculateNextReview(item, 3, baseDate);
    expect(next.repetition_number).toBe(2);
    expect(next.interval_days).toBe(6);
    expect(next.due_date).toBe("2026-01-07");
    expect(next.ease_factor).toBeGreaterThan(2.5); // increased ease
  });

  it("resets repetition and interval on hard/failed recall (rating 1)", () => {
    const item = {
      repetition_number: 4,
      interval_days: 20,
      ease_factor: 2.6,
    };

    const next = calculateNextReview(item, 1, baseDate);
    expect(next.repetition_number).toBe(0);
    expect(next.interval_days).toBe(1);
    expect(next.due_date).toBe("2026-01-02");
    expect(next.ease_factor).toBeLessThan(2.6); // reduced ease
  });

  it("enforces minimum ease factor floor of 1.3", () => {
    const item = {
      repetition_number: 0,
      interval_days: 1,
      ease_factor: 1.3,
    };

    const next = calculateNextReview(item, 1, baseDate);
    expect(next.ease_factor).toBeGreaterThanOrEqual(1.3);
  });

  it("correctly identifies due and non-due items", () => {
    expect(isItemDue("2026-01-01", "2026-01-01")).toBe(true);
    expect(isItemDue("2025-12-31", "2026-01-01")).toBe(true);
    expect(isItemDue("2026-01-05", "2026-01-01")).toBe(false);
  });
});
