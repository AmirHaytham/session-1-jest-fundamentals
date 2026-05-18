// ─────────────────────────────────────────────────────────────
// stringUtils.js — small helpers we'll use to learn matchers
// for strings, arrays, and objects.
// ─────────────────────────────────────────────────────────────

function capitalize(str) {
  if (!str) return '';
  return str[0].toUpperCase() + str.slice(1).toLowerCase();
}

function words(sentence) {
  if (!sentence) return [];
  return sentence.trim().split(/\s+/);
}

function makeUser(name, age) {
  return { name, age, createdAt: 'today' };
}

module.exports = { capitalize, words, makeUser };
