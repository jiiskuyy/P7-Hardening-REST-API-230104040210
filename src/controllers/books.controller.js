const books = require('../data/books.data');

// GET All Books
exports.getAllBooks = (req, res) => {
    res.json({ 
        status: "success", 
        data: books 
    });
};

// GET Book by ID
exports.getBookById = (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    if (!book) return res.status(404).json({ status: "fail", message: "Buku tidak ditemukan" });
    res.json({ status: "success", data: book });
};

// POST Create Book (Wajib validasi field)
exports.createBook = (req, res) => {
    const { title, author, year } = req.body;
    
    // Validasi input sesuai gambar
    if (!title || !author || !year) {
        return res.status(400).json({ 
            status: "fail", 
            message: "Field title, author, dan year wajib diisi" 
        });
    }

    const newId = books.length > 0 ? books[books.length - 1].id + 1 : 1;
    const newBook = { id: newId, title, author, year };
    books.push(newBook);
    
    res.status(201).json({ status: "success", data: newBook });
};

// PUT Update Book
exports.updateBook = (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    if (!book) return res.status(404).json({ status: "fail", message: "Buku tidak ditemukan" });
    
    const { title, author, year } = req.body;
    if (title) book.title = title;
    if (author) book.author = author;
    if (year) book.year = year;
    
    res.json({ status: "success", data: book, message: "Data berhasil diperbarui" });
};

// DELETE Book
exports.deleteBook = (req, res) => {
    const id = parseInt(req.params.id);
    const index = books.findIndex(b => b.id === id);
    if (index === -1) return res.status(404).json({ status: "fail", message: "Buku tidak ditemukan" });
    
    books.splice(index, 1);
    res.status(200).json({ status: "success", message: "Buku berhasil dihapus" });
};