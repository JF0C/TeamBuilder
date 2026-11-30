/**
 * Fair turn sequence for n players, see
 * https://math.stackexchange.com/questions/2078609/whats-the-fairest-turn-sequence-for-n-players/2081226#2081226
 *
 * Every turn t adds the polynomial (1 - x)^t to the player taking it. The next turn
 * goes to the player whose polynomial is lexicographically smallest (compared coefficient
 * by coefficient, lowest degree first). Ties are resolved in favor of the lower index,
 * so the first n turns are always the players in their initial order.
 */
export const generateTurnSequence = (playerCount: number, turnCount: number): number[] => {
  if (playerCount <= 0 || turnCount <= 0) {
    return [];
  }

  const coefficients: bigint[][] = Array.from({ length: playerCount }, () =>
    new Array<bigint>(turnCount).fill(0n)
  );
  const sequence: number[] = [];

  // binomial row for the current turn: C(turn, k)
  let binomials: bigint[] = [1n];

  for (let turn = 0; turn < turnCount; turn++) {
    let next = 0;
    for (let player = 1; player < playerCount; player++) {
      if (isSmaller(coefficients[player], coefficients[next])) {
        next = player;
      }
    }
    sequence.push(next);

    for (let k = 0; k < binomials.length; k++) {
      coefficients[next][k] += k % 2 === 0 ? binomials[k] : -binomials[k];
    }
    binomials = [1n, ...binomials.slice(1).map((b, i) => b + binomials[i]), 1n];
  }

  return sequence;
};

const isSmaller = (a: bigint[], b: bigint[]): boolean => {
  for (let k = 0; k < a.length; k++) {
    if (a[k] !== b[k]) {
      return a[k] < b[k];
    }
  }
  return false;
};

/** Splits the sequence into rounds of `playerCount` picks each. */
export const generateDraftRounds = (playerCount: number, rounds: number): number[][] => {
  const sequence = generateTurnSequence(playerCount, playerCount * rounds);
  return Array.from({ length: rounds }, (_, r) =>
    sequence.slice(r * playerCount, (r + 1) * playerCount)
  );
};
