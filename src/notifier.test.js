// ─────────────────────────────────────────────────────────────
// notifier.test.js — introducing Jest mocks (jest.fn).
//
// A mock function:
//   - Does nothing by default (returns undefined).
//   - Records every call:  mockFn.mock.calls / .mock.results
//   - Can be told what to return:  mockFn.mockReturnValue(...)
//
// Useful matchers for mocks:
//   .toHaveBeenCalled()
//   .toHaveBeenCalledTimes(n)
//   .toHaveBeenCalledWith(args...)
//
// We also see beforeEach() — runs before every test in the
// describe block. Perfect for resetting shared state.
// ─────────────────────────────────────────────────────────────

const { notifyOnSignup } = require('./notifier');

describe('notifyOnSignup()', () => {
  let emailClient;

  beforeEach(() => {
    // Fresh fake before every test — no leftover state.
    emailClient = { send: jest.fn() };
  });

  test('calls emailClient.send exactly once', () => {
    notifyOnSignup({ name: 'Sara', email: 's@giu.dev' }, emailClient);
    expect(emailClient.send).toHaveBeenCalledTimes(1);
  });

  test('sends the email to the user\'s address', () => {
    notifyOnSignup({ name: 'Sara', email: 's@giu.dev' }, emailClient);

    expect(emailClient.send).toHaveBeenCalledWith({
      to: 's@giu.dev',
      subject: 'Welcome!',
      body: 'Hi Sara, thanks for joining.',
    });
  });

  test('throws if the user has no email', () => {
    expect(() => notifyOnSignup({ name: 'Sara' }, emailClient)).toThrow();
    // And, crucially, the email service was NOT contacted:
    expect(emailClient.send).not.toHaveBeenCalled();
  });
});
