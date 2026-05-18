// ─────────────────────────────────────────────────────────────
// booksApi.test.js — integration tests with Supertest.
//
// What is Supertest?
//   A tiny library that drives an Express app like an HTTP
//   client — but without opening a real port. You write:
//
//     await request(app).get('/books').expect(200);
//
//   and it returns a normal "response" object you can assert on.
//
// Structure of each test:
//   1) Arrange — seed or reset the in-memory store.
//   2) Act     — fire a request with Supertest.
//   3) Assert  — check status, headers, and body shape.
//
// beforeEach() wipes the books store before every test so they
// don't interfere with each other. Good test hygiene!
// ─────────────────────────────────────────────────────────────

const request = require('supertest');
const { app, resetBooks, seedBooks } = require('./booksApi');

beforeEach(() => {
  resetBooks();
});

describe('GET /books', () => {
  test('returns an empty list when no books exist', async () => {
    const res = await request(app).get('/books');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ success: true, count: 0, data: [] });
  });

  test('returns every seeded book', async () => {
    seedBooks([
      { title: 'Clean Code', author: 'Robert C. Martin' },
      { title: 'The Pragmatic Programmer', author: 'Andy Hunt' },
    ]);

    const res = await request(app).get('/books');

    expect(res.status).toBe(200);
    expect(res.body.count).toBe(2);
    expect(res.body.data).toHaveLength(2);
    expect(res.body.data[0]).toHaveProperty('title', 'Clean Code');
  });
});

describe('GET /books/:id', () => {
  test('returns 200 and the book when it exists', async () => {
    seedBooks([{ title: 'Refactoring', author: 'Martin Fowler' }]);

    const res = await request(app).get('/books/1');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toMatchObject({
      id: 1,
      title: 'Refactoring',
      author: 'Martin Fowler',
    });
  });

  test('returns 404 when the book does not exist', async () => {
    const res = await request(app).get('/books/999');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ success: false, message: 'Book not found' });
  });
});

describe('POST /books', () => {
  test('creates a new book and returns 201', async () => {
    const payload = { title: 'Domain-Driven Design', author: 'Eric Evans', year: 2003 };

    const res = await request(app).post('/books').send(payload);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toMatchObject(payload);
    expect(res.body.data.id).toBeDefined();

    // Sanity check — it actually persisted in the store.
    const list = await request(app).get('/books');
    expect(list.body.count).toBe(1);
  });

  test('returns 400 when required fields are missing', async () => {
    const res = await request(app).post('/books').send({ title: 'No Author' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/required/i);
  });
});

describe('DELETE /books/:id', () => {
  test('removes an existing book and returns 200', async () => {
    seedBooks([{ title: 'TDD by Example', author: 'Kent Beck' }]);

    const res = await request(app).delete('/books/1');

    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({ title: 'TDD by Example' });

    // After deletion, the list should be empty.
    const list = await request(app).get('/books');
    expect(list.body.count).toBe(0);
  });

  test('returns 404 when trying to delete a non-existent book', async () => {
    const res = await request(app).delete('/books/42');

    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });
});
