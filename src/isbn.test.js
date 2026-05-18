// ─────────────────────────────────────────────────────────────
// isbn.test.js — practice everything we've learned so far.
// ─────────────────────────────────────────────────────────────

const { isValidIsbn } = require('./isbn');

describe('isValidIsbn()', () => {
  // ── Valid ISBNs ──
  test.each([
    ['0306406152'],          // 10 digits, plain
    ['978-3-16-148410-0'],   // 13 digits, with dashes
    ['9783161484100'],       // 13 digits, plain
    ['0 306 40615 2'],       // 10 digits, with spaces
  ])('accepts a valid ISBN: %s', (input) => {
    expect(isValidIsbn(input)).toBe(true);
  });

  // ── Invalid ISBNs ──
  test.each([
    ['123'],                // too short
    ['12345678901'],        // 11 digits — not a valid length
    ['abcdefghij'],         // letters
    [''],                   // empty
    [null],                 // wrong type
    [undefined],            // wrong type
    [9783161484100],        // number, not string
  ])('rejects an invalid ISBN: %p', (input) => {
    expect(isValidIsbn(input)).toBe(false);
  });
});
