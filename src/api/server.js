// ─────────────────────────────────────────────────────────────
// server.js — entry point when you run `npm start`.
//
// We split "the app" (booksApi.js) from "the server" so tests can
// use the app object directly via Supertest, without ever
// opening a real port. That keeps tests fast and parallel-safe.
//
// The `require.main === module` guard means: only call listen()
// when this file is run directly (node src/api/server.js).
// When it's `require`d, we skip the listen — important for tests.
// ─────────────────────────────────────────────────────────────

const { app } = require('./booksApi');

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`BookStore API listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
