import { Utils } from '../../utils/Utils.js';

// Book represents the abstract concept of a book (metadata)
// Physical copies are managed by BookCopy entities
export class Book {
  constructor(title, author, isbn, category = 'GENERAL', publisher = 'Unknown') {
    this.bookId = Utils.generateId('BOOK');
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.category = category;
    this.publisher = publisher;
    this.createdAt = new Date();
  }

  getDetails() {
    return {
      bookId: this.bookId,
      title: this.title,
      author: this.author,
      isbn: this.isbn,
      category: this.category,
      publisher: this.publisher
    };
  }
}
