// ─────────────────────────────────────────────────────────────
// booksApi.js — a tiny Express "BookStore" API.
//
// It uses an in-memory array so we don't need MongoDB here —
// the whole point is to practice integration testing with
// Supertest, not database work.
//
// Endpoints:
//   GET    /books         → list all
//   GET    /books/:id     → one book (404 if not found)
//   POST   /books         → create (400 if title/author missing)
//   DELETE /books/:id     → remove (404 if not found)
//
// We expose a `resetBooks()` helper so tests can wipe state
// between runs. We export the express `app` (not a server)
// so Supertest can drive it without binding to a port.
// ─────────────────────────────────────────────────────────────

const express = require('express');

const app = express();
app.use(express.json());

// In-memory "database"
let books = [];
let nextId = 1;

// Test helper — reset state between tests
function resetBooks() {
  books = [];
  nextId = 1;
}

// Seed helper — handy for tests that need pre-existing data
function seedBooks(items) {
  resetBooks();
  for (const b of items) {
    books.push({ id: nextId++, ...b });
  }
}

// ── GET /books ──
app.get('/books', (req, res) => {
  res.status(200).json({ success: true, count: books.length, data: books });
});

// ── GET /books/:id ──
app.get('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ success: false, message: 'Book not found' });
  }
  res.status(200).json({ success: true, data: book });
});

// ── POST /books ──
app.post('/books', (req, res) => {
  const { title, author, year } = req.body || {};
  if (!title || !author) {
    return res
      .status(400)
      .json({ success: false, message: 'title and author are required' });
  }
  const book = { id: nextId++, title, author, year: year || null };
  books.push(book);
  res.status(201).json({ success: true, data: book });
});

// ── DELETE /books/:id ──
app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Book not found' });
  }
  const [removed] = books.splice(index, 1);
  res.status(200).json({ success: true, data: removed });
});

module.exports = { app, resetBooks, seedBooks };
