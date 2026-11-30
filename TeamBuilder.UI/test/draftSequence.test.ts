import { describe, expect, it } from "vitest";
import { generateDraftRounds, generateTurnSequence } from "../src/mapping/draftSequence";

describe("generateTurnSequence", () => {
  it("generates the Thue-Morse sequence for two players", () => {
    expect(generateTurnSequence(2, 16)).toEqual([0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0]);
  });

  it("matches the reference sequence for three players", () => {
    expect(generateTurnSequence(3, 27)).toEqual([
      0, 1, 2, 2, 1, 0, 2, 1, 0, 0, 1, 2, 1, 2, 0, 0, 2, 1, 0, 2, 1, 1, 2, 0, 2, 1, 0,
    ]);
  });

  it("matches the reference sequence for four players", () => {
    expect(generateTurnSequence(4, 28)).toEqual([
      0, 1, 2, 3, 3, 2, 1, 0, 3, 2, 1, 0, 0, 1, 2, 3, 2, 1, 3, 0, 0, 3, 1, 2, 0, 3, 1, 2,
    ]);
  });
});

describe("generateDraftRounds", () => {
  it("starts with the initial order and gives each player one pick per round", () => {
    const rounds = generateDraftRounds(5, 4);
    expect(rounds).toHaveLength(4);
    expect(rounds[0]).toEqual([0, 1, 2, 3, 4]);
    for (const round of rounds) {
      expect([...round].sort()).toEqual([0, 1, 2, 3, 4]);
    }
  });
});
