class BookRepository {
  constructor() {
    this.books = new Map();
  }

  add(book) {
    this.books.set(book.id, book);
    return book;
  }

  getById(bookId) {
    return this.books.get(bookId) || null;
  }

  getAll() {
    return Array.from(this.books.values());
  }
}

module.exports = BookRepository;
