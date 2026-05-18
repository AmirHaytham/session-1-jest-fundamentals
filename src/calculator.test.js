// ─────────────────────────────────────────────────────────────
// calculator.test.js — common matchers and testing exceptions.
//
//   .toBe(x)        => === (primitives)
//   .toEqual(x)     => deep equality (objects / arrays)
//   .toBeCloseTo(x) => floating-point friendly comparison
//   .toThrow(msg)   => assert that the function throws
//
// Tip: when testing a throw, wrap the call inside an arrow:
//        expect(() => calc.divide(5, 0)).toThrow(...)
// Otherwise the error escapes before Jest can catch it.
// ─────────────────────────────────────────────────────────────

const calc = require('./calculator');

describe('Calculator', () => {
  test('add(2, 3) is 5', () => {
    expect(calc.add(2, 3)).toBe(5);
  });

  test('subtract(10, 4) is 6', () => {
    expect(calc.subtract(10, 4)).toBe(6);
  });

  test('multiply(3, 4) is 12', () => {
    expect(calc.multiply(3, 4)).toBe(12);
  });

  test('divide(10, 2) is 5', () => {
    expect(calc.divide(10, 2)).toBe(5);
  });

  // Floating-point math is fuzzy — use toBeCloseTo, not toBe.
  test('0.1 + 0.2 is close to 0.3', () => {
    expect(calc.add(0.1, 0.2)).toBeCloseTo(0.3);
  });

  test('dividing by zero throws a clear error', () => {
    expect(() => calc.divide(5, 0)).toThrow('Cannot divide by zero');
  });
});
