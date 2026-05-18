// ─────────────────────────────────────────────────────────────
// notifier.js — a tiny service that depends on an "emailClient".
//
// In tests we don't want to send REAL emails. We'll replace the
// dependency with a Jest mock function — a fake that records
// every call so we can assert on it.
// ─────────────────────────────────────────────────────────────

function notifyOnSignup(user, emailClient) {
  if (!user || !user.email) {
    throw new Error('user.email is required');
  }
  emailClient.send({
    to: user.email,
    subject: 'Welcome!',
    body: `Hi ${user.name}, thanks for joining.`,
  });
  return true;
}

module.exports = { notifyOnSignup };
