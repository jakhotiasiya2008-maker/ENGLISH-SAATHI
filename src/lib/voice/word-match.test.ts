import { describe, it, expect } from "vitest";
import { calculateWordMatch } from "./voice-provider";

describe("Voice Word Match Calculation", () => {
  it("detects exact spoken matches accurately", () => {
    const expected = "Good morning Sir";
    const spoken = "Good morning Sir";

    const result = calculateWordMatch(expected, spoken);
    expect(result.matchedWords).toEqual(["good", "morning", "sir"]);
    expect(result.missingWords).toHaveLength(0);
    expect(result.matchScoreText).toBe("3/3 words spoken clearly");
  });

  it("handles case insensitivity and punctuation gracefully", () => {
    const expected = "Please give me water, please!";
    const spoken = "please give me water please";

    const result = calculateWordMatch(expected, spoken);
    expect(result.missingWords).toHaveLength(0);
  });

  it("identifies missing words accurately without faking percentage scores", () => {
    const expected = "I have a severe headache";
    const spoken = "I have a headache";

    const result = calculateWordMatch(expected, spoken);
    expect(result.matchedWords).toContain("have");
    expect(result.matchedWords).toContain("headache");
    expect(result.missingWords).toContain("severe");
    expect(result.matchScoreText).toBe("4/5 words spoken clearly");
  });
});
