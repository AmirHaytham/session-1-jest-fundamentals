// ─────────────────────────────────────────────────────────────
// isbn.js — BookStore-themed validator.
//
// We're easing into the BookStore vibe before testing a real API.
// Real ISBN validation is involved; this is a SIMPLIFIED version
// to keep the focus on testing.
//
// Rules used here:
//   - Strip dashes and spaces.
//   - Must be exactly 10 or 13 digits.
//   - Must be only digits after cleaning.
// ─────────────────────────────────────────────────────────────

function isValidIsbn(raw) {
  if (typeof raw !== 'string') return false;
  const cleaned = raw.replace(/[-\s]/g, '');
  if (!/^\d+$/.test(cleaned)) return false;
  return cleaned.length === 10 || cleaned.length === 13;
}

module.exports = { isValidIsbn };
