// ─────────────────────────────────────────────────────────────
// asyncUtils.js — promises and async functions to learn how
// Jest handles asynchronous code.
// ─────────────────────────────────────────────────────────────

// Resolves after `ms` milliseconds.
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Pretend we're fetching a user from a database.
async function fetchUser(id) {
  await delay(10); // simulate I/O
  if (!id) {
    throw new Error('id is required');
  }
  return { id, name: 'Sara' };
}

module.exports = { delay, fetchUser };
