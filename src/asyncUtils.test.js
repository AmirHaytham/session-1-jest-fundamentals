// ─────────────────────────────────────────────────────────────
// asyncUtils.test.js — three flavors of async tests.
//
//   1) async/await        — the modern, easy-to-read style
//   2) .resolves / .rejects — chain a matcher onto the promise
//   3) returning a Promise — older style, still valid
//
// Important: forget the `await` (or the `return`) and Jest will
// finish the test before your assertion runs. Tests will appear
// to pass even when the code is broken. Always await async calls.
// ─────────────────────────────────────────────────────────────

const { fetchUser } = require('./asyncUtils');

describe('fetchUser()', () => {
  test('returns the user when called with a valid id (async/await)', async () => {
    const user = await fetchUser(7);
    expect(user).toEqual({ id: 7, name: 'Sara' });
  });

  test('resolves with the right user (using .resolves)', async () => {
    await expect(fetchUser(42)).resolves.toHaveProperty('id', 42);
  });

  test('rejects with an error when id is missing', async () => {
    await expect(fetchUser()).rejects.toThrow('id is required');
  });
});
