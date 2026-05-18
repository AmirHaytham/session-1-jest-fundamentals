// ─────────────────────────────────────────────────────────────
// max.test.js — grouping related tests with describe().
//
//   describe(name, fn) => groups tests under a shared heading
//                         (shows up nicely in the test output).
//
// We also see test.each — a clean way to run the same test
// against a table of inputs.
// ─────────────────────────────────────────────────────────────

const max = require('./max');

describe('max(a, b)', () => {
  test('returns the larger of two positive numbers', () => {
    expect(max(3, 7)).toBe(7);
  });

  test('works when the first argument is larger', () => {
    expect(max(10, 2)).toBe(10);
  });

  test('handles negative numbers', () => {
    expect(max(-5, -1)).toBe(-1);
  });

  // ── Parameterized test ──
  // Same logic, many inputs. Each row becomes its own test.
  test.each([
    [1, 2, 2],
    [9, 4, 9],
    [0, 0, 0],
    [-3, 3, 3],
  ])('max(%i, %i) should be %i', (a, b, expected) => {
    expect(max(a, b)).toBe(expected);
  });
});
