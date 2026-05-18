# Session 1 — Jest Fundamentals & API Testing

Welcome! This is the code companion to **Testing Session 1** of CSEN 406. The goal here is dead simple: get you comfortable writing tests with [Jest](https://jestjs.io), and then take that comfort all the way up to **API integration testing with [Supertest](https://github.com/ladjs/supertest)**.

We start with a two-line `sum()` function and end with a real Express BookStore API. No theory dumps — every file demonstrates exactly one idea, with comments explaining *why* the test looks the way it does.

## Quick start

```bash
cd testing-tutorial/session-1-jest-fundamentals
npm install
npm test
```

You should see **48 passing tests across 8 suites** in under 2 seconds.

Other handy scripts:

```bash
npm run test:watch       # re-runs tests as you save files
npm run test:coverage    # prints a coverage report
npm start                # boots the BookStore API on http://localhost:3000
```

## Project structure

```
session-1-jest-fundamentals/
├─ package.json
└─ src/
   ├─ sum.js               + sum.test.js          ← your very first test
   ├─ max.js               + max.test.js          ← describe blocks & test.each
   ├─ calculator.js        + calculator.test.js   ← matchers, floats, throw
   ├─ stringUtils.js       + stringUtils.test.js  ← toEqual, toMatch, toContain…
   ├─ asyncUtils.js        + asyncUtils.test.js   ← async/await, .resolves/.rejects
   ├─ notifier.js          + notifier.test.js     ← mocking with jest.fn()
   ├─ isbn.js              + isbn.test.js         ← table-driven testing
   └─ api/
      ├─ booksApi.js                              ← Express app (in-memory)
      ├─ server.js                                ← `npm start` entry point
      └─ booksApi.test.js                         ← integration tests w/ Supertest
```

## The learning path

The files are numbered conceptually — read them roughly in this order:

1. **`sum`** — `test()`, `expect()`, `toBe()`. The bare minimum.
2. **`max`** — group related tests in a `describe()` block, and avoid copy-paste using `test.each()` tables.
3. **`calculator`** — matchers you'll actually use day-to-day (`toBeCloseTo` for floats, `toThrow` for exceptions, and the arrow-wrap trick).
4. **`stringUtils`** — object/array assertions: `toEqual` vs `toBe`, `toMatch` regex, `toContain`, `toHaveProperty`, `toHaveLength`.
5. **`asyncUtils`** — three ways to test promises: `async/await`, `.resolves`, and `.rejects`. Don't forget the `await`!
6. **`notifier`** — your first **mock**. `jest.fn()` lets you assert that a dependency was called with the right arguments, without actually sending email.
7. **`isbn`** — a BookStore-flavoured validator that doubles as a `test.each` workout.
8. **`api/booksApi`** — Express + Supertest. We don't open a real port; Supertest drives the `app` object directly, which keeps the tests fast and isolated.

Every test file leans on Arrange–Act–Assert (AAA) comments where it helps. Once the pattern feels natural, you can drop the labels.

## Why each file is tiny

Tutorials get stuck when the *thing under test* is more complicated than the *test itself*. Here, every module fits on one screen. That way the syntax of Jest is the only thing you're learning — not someone else's domain logic.

## Coverage

```bash
npm run test:coverage
```

`src/api/server.js` is intentionally excluded from coverage (it only calls `app.listen`, which we don't run in tests). Everything else should sit at or near 100 %.

## Troubleshooting

- **`Cannot find module 'jest'`** — you forgot `npm install`.
- **Tests hang forever** — usually a missing `await` in front of a promise. Jest is very polite about waiting.
- **Port 3000 in use when running `npm start`** — set `PORT=4000 npm start`, or stop whatever is hogging the port.

## What's next

Once these all feel comfortable:

- Wire mocks into Mongoose models from `backend-tutorial/session-1-bookstore-basic`.
- Add tests against the full auth flow in `backend-tutorial/session-2-bookstore-auth`.
- Apply the same Supertest patterns to the capstone monorepo in `bookstore_fullstack/`.

— Built for CSEN 406 at the German International University.
