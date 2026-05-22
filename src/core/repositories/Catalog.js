import { BookFactory } from '../factories/Factory.js';

export class Catalog {
  constructor() {
    this.books = new Map();
  }

  addBook(title, author, isbn, category = 'GENERAL', publisher = 'Unknown') {
    const book = BookFactory.create({ title, author, isbn, category, publisher });
    this.books.set(book.bookId, book);
    return book;
  }

  getBook(bookId) {
    return this.books.get(bookId) || null;
  }

  removeBook(bookId) {
    return this.books.delete(bookId);
  }

  searchByTitle(query) {
    return Array.from(this.books.values()).filter(book =>
      book.title.toLowerCase().includes(query.toLowerCase())
    );
  }

  searchByAuthor(query) {
    return Array.from(this.books.values()).filter(book =>
      book.author.toLowerCase().includes(query.toLowerCase())
    );
  }

  searchByCategory(category) {
    return Array.from(this.books.values()).filter(book => book.category === category);
  }

  getAllBooks() {
    return Array.from(this.books.values());
  }
}
