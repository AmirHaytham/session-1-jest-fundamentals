// ─────────────────────────────────────────────────────────────
// stringUtils.test.js — matchers cheat-sheet in test form.
//
// Why toEqual instead of toBe for objects/arrays?
//   - toBe uses ===, so two different objects with the same
//     contents would FAIL.
//   - toEqual walks the structure and compares values.
//
// Other handy matchers shown here:
//   .toMatch(regex)         — string content
//   .toContain(item)        — array / string contains
//   .toHaveLength(n)        — length property
//   .toBeTruthy/.toBeFalsy  — truthiness
//   .toHaveProperty(path)   — object has a given key
// ─────────────────────────────────────────────────────────────

const { capitalize, words, makeUser } = require('./stringUtils');

describe('capitalize()', () => {
  test('uppercases the first letter and lowercases the rest', () => {
    expect(capitalize('hELLO')).toBe('Hello');
  });

  test('returns an empty string when input is empty', () => {
    expect(capitalize('')).toBe('');
    expect(capitalize(undefined)).toBe('');
  });

  test('the result still starts with an uppercase letter', () => {
    expect(capitalize('react')).toMatch(/^R/);
  });
});

describe('words()', () => {
  test('splits a sentence into individual words', () => {
    // toEqual does a deep comparison — arrays must match item by item.
    expect(words('hello jest world')).toEqual(['hello', 'jest', 'world']);
  });

  test('handles multiple spaces gracefully', () => {
    const result = words('  too   many   spaces  ');
    expect(result).toHaveLength(3);
    expect(result).toContain('many');
  });

  test('returns an empty array when input is empty', () => {
    expect(words('')).toEqual([]);
    expect(words(null)).toBeTruthy(); // still an array, just empty
  });
});

describe('makeUser()', () => {
  test('builds a user object with the right shape', () => {
    const user = makeUser('Sara', 21);

    // Whole-object check
    expect(user).toEqual({ name: 'Sara', age: 21, createdAt: 'today' });

    // Property-level checks — useful when you only care about one field
    expect(user).toHaveProperty('name', 'Sara');
    expect(user.age).toBeGreaterThanOrEqual(18);
  });
});
