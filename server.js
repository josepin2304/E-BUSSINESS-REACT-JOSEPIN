const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let books = [
  { id: 1, title: "Laskar Pelangi", author: "Andrea Hirata" },
  { id: 2, title: "Bumi Manusia", author: "Pramoedya Ananta Toer" }
];

// GET semua buku
app.get("/books", (req, res) => {
  res.json(books);
});

// GET buku berdasarkan ID
app.get("/books/:id", (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  book ? res.json(book) : res.status(404).json({ message: "Buku tidak ditemukan" });
});

// POST tambah buku
app.post("/books", (req, res) => {
  const newBook = { id: books.length + 1, ...req.body };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT update buku
app.put("/books/:id", (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (book) {
    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;
    res.json(book);
  } else {
    res.status(404).json({ message: "Buku tidak ditemukan" });
  }
});

// DELETE hapus buku
app.delete("/books/:id", (req, res) => {
  books = books.filter(b => b.id !== parseInt(req.params.id));
  res.json({ message: "Buku dihapus" });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
