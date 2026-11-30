import { describe, it, expect } from "vitest";
import { getSafeEnvSummary } from "./../env";
import { checkRateLimit } from "./rate-limiter";

describe("Environment & Security Helpers", () => {
  it("getSafeEnvSummary does not expose raw keys or secrets", () => {
    const summary = getSafeEnvSummary();
    expect(summary).toHaveProperty("firebaseReady");
    expect(summary).toHaveProperty("geminiReady");
    expect(summary).toHaveProperty("appUrl");
    expect(summary).toHaveProperty("mode");

    // Must NOT contain secret keys
    const str = JSON.stringify(summary);
    expect(str).not.toContain("FIREBASE_PRIVATE_KEY");
    expect(str).not.toContain("GEMINI_API_KEY");
  });

  it("rate limiter enforces limits and calculates remaining requests", () => {
    const testId = "test_user_" + Date.now();
    const firstCheck = checkRateLimit(testId, 3);
    expect(firstCheck.allowed).toBe(true);
    expect(firstCheck.remaining).toBe(2);

    checkRateLimit(testId, 3);
    const thirdCheck = checkRateLimit(testId, 3);
    expect(thirdCheck.allowed).toBe(true);
    expect(thirdCheck.remaining).toBe(0);

    const fourthCheck = checkRateLimit(testId, 3);
    expect(fourthCheck.allowed).toBe(false);
    expect(fourthCheck.remaining).toBe(0);
    expect(fourthCheck.resetMs).toBeGreaterThan(0);
  });
});
