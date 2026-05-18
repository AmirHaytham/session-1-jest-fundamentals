// ─────────────────────────────────────────────────────────────
// calculator.js — four arithmetic operations.
// We add a thrown error for divide-by-zero so we can practice
// testing exceptions next.
// ─────────────────────────────────────────────────────────────

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}

module.exports = { add, subtract, multiply, divide };
