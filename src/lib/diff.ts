// Word-level diff for prior/amended statutory text.
// Returns an array of segments tagged equal | del | add.
//
// Algorithm: classic LCS over tokens (words + punctuation kept attached).
// Trades some sophistication for predictability — readers benefit from a
// stable, conservative diff over a clever-but-noisy one.

export type DiffSegment = { type: "equal" | "del" | "add"; text: string };

function tokenize(input: string): string[] {
  if (!input) return [];
  // Keep whitespace as its own token so re-joins look natural.
  return input.match(/\s+|[^\s]+/g) ?? [];
}

function lcs(a: string[], b: string[]): number[][] {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array(n + 1).fill(0),
  );
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  return dp;
}

export function diffWords(prior: string, amended: string): DiffSegment[] {
  const a = tokenize(prior);
  const b = tokenize(amended);
  const dp = lcs(a, b);

  const out: DiffSegment[] = [];
  let i = a.length;
  let j = b.length;

  while (i > 0 && j > 0) {
    if (a[i - 1] === b[j - 1]) {
      out.push({ type: "equal", text: a[i - 1] });
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      out.push({ type: "del", text: a[i - 1] });
      i--;
    } else {
      out.push({ type: "add", text: b[j - 1] });
      j--;
    }
  }
  while (i > 0) {
    out.push({ type: "del", text: a[i - 1] });
    i--;
  }
  while (j > 0) {
    out.push({ type: "add", text: b[j - 1] });
    j--;
  }

  out.reverse();

  // Coalesce adjacent same-type segments.
  const coalesced: DiffSegment[] = [];
  for (const seg of out) {
    const last = coalesced[coalesced.length - 1];
    if (last && last.type === seg.type) {
      last.text += seg.text;
    } else {
      coalesced.push({ ...seg });
    }
  }
  return coalesced;
}
