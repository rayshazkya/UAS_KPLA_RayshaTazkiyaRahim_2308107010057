const express = require('express');
const app = express();
app.use(express.json());

let books = [];
let idCounter = 1;

// POST - Tambah buku
app.post('/books', (req, res) => {
  const { title, author, year } = req.body;
  const book = { id: idCounter++, title, author, year };
  books.push(book);
  res.status(201).json({ message: 'Buku berhasil ditambahkan', data: book });
});

// GET - Ambil semua buku
app.get('/books', (req, res) => {
  res.status(200).json({ message: 'Berhasil mengambil data', data: books });
});

// GET - Ambil buku by ID
app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: 'Buku tidak ditemukan' });
  res.status(200).json({ message: 'Berhasil', data: book });
});

// PUT - Update buku
app.put('/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Buku tidak ditemukan' });
  books[index] = { ...books[index], ...req.body };
  res.status(200).json({ message: 'Buku berhasil diupdate', data: books[index] });
});

// DELETE - Hapus buku
app.delete('/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Buku tidak ditemukan' });
  const deleted = books.splice(index, 1);
  res.status(200).json({ message: 'Buku berhasil dihapus', data: deleted[0] });
});

app.listen(3000, () => console.log('Server jalan di http://localhost:3000'));
