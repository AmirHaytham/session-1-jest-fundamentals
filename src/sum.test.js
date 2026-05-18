// ─────────────────────────────────────────────────────────────
// sum.test.js — your first Jest test, explained line by line.
//
//   test(name, fn)     => Jest registers one test case.
//   expect(value)      => returns a "matcher" wrapper.
//   .toBe(expected)    => strict equality (===). Great for primitives.
//
// Run it with:   npm test
// ─────────────────────────────────────────────────────────────

const sum = require('./sum');

test('1 + 2 equals 3', () => {
  // Arrange — set up inputs
  const a = 1;
  const b = 2;

  // Act — call the thing under test
  const result = sum(a, b);

  // Assert — check we got what we wanted
  expect(result).toBe(3);
});

test('adding zero leaves the number unchanged', () => {
  expect(sum(5, 0)).toBe(5);
});

test('negative numbers also work', () => {
  expect(sum(-4, -6)).toBe(-10);
});
